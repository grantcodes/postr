import { createRemoteJWKSet, customFetch, jwtVerify } from 'jose'
import { PostrError } from '../errors.ts'
import type { Logger } from '../options.ts'
import { discoverRel } from '../services/webmention.ts'

export interface TokenInfo {
  me: string
  scope: string[]
  clientId?: string
}

/**
 * Tokens are checked by the first that applies: `verify`, token introspection, a JWT signed
 * with the issuer's keys, then `tokenEndpoint`.
 */
export interface AuthOptions {
  /** Legacy IndieAuth token endpoint, asked with `GET` and the token as `Authorization: Bearer`. */
  tokenEndpoint?: string
  /** Token introspection endpoint (RFC 7662), e.g. `https://indiekey.id/introspect`. */
  introspectionEndpoint?: string
  /**
   * Credential sent as `Authorization: Bearer` to the introspection endpoint. With `issuer` or
   * `discover` and no `introspectionEndpoint`, the server metadata's `introspection_endpoint` is used.
   */
  introspectionToken?: string
  /**
   * Authorization server issuer, e.g. `https://indiekey.id/s/SITE_ID/`. Its metadata
   * (`/.well-known/oauth-authorization-server`) supplies the `jwks_uri` used to verify JWT access
   * tokens locally (`iss`, `aud` = `endpointUrl` or `siteUrl`, `exp`).
   */
  issuer?: string
  /** Read the issuer from the `rel="indieauth-metadata"` link on `siteUrl` instead of `issuer`. */
  discover?: boolean
  /** Custom verification. Return `null` for an invalid token. */
  verify?: (token: string) => Promise<TokenInfo | null>
  /** A fixed token accepted with every scope. Development and tests only. */
  dangerousToken?: string
  /** Accept every request, with or without a token. Development only. */
  dangerousAllowAll?: boolean
}

interface ServerMetadata {
  issuer: string
  introspection_endpoint?: string
  jwks_uri?: string
}

const allScopes = ['create', 'update', 'delete', 'undelete', 'media']
const metadataMaxAge = 60 * 60 * 1000

function sameSite(a: string, b: string) {
  const normalize = (url: string) => URL.parse(url)?.href.replace(/\/$/, '')
  const site = normalize(b)
  return site !== undefined && normalize(a) === site
}

function tokenInfo(data: Record<string, unknown>, me = data.me): TokenInfo | null {
  if (typeof me !== 'string' || typeof data.scope !== 'string') return null
  return {
    me,
    scope: data.scope.split(/\s+/).filter(Boolean),
    clientId: typeof data.client_id === 'string' ? data.client_id : undefined,
  }
}

async function verifyWithTokenEndpoint(
  endpoint: string,
  token: string,
  fetchFn: typeof fetch
): Promise<TokenInfo | null> {
  const response = await fetchFn(endpoint, {
    headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' },
  })
  if (!response.ok) return null
  const text = await response.text()
  let data: Record<string, unknown>
  try {
    data = (response.headers.get('content-type') ?? '').includes('json')
      ? JSON.parse(text)
      : Object.fromEntries(new URLSearchParams(text))
  } catch {
    return null
  }
  return tokenInfo(data)
}

async function introspect(
  endpoint: string,
  token: string,
  credential: string | undefined,
  fetchFn: typeof fetch
): Promise<TokenInfo | null> {
  const response = await fetchFn(endpoint, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      ...(credential ? { Authorization: `Bearer ${credential}` } : {}),
    },
    body: new URLSearchParams({ token }),
  })
  if (!response.ok) {
    await response.body?.cancel()
    throw new Error(`introspection endpoint answered ${response.status}`)
  }
  const data = (await response.json()) as Record<string, unknown>
  if (data.active !== true) return null
  if (typeof data.exp === 'number' && data.exp * 1000 <= Date.now()) return null
  return tokenInfo(data)
}

async function fetchMetadata(url: string, fetchFn: typeof fetch): Promise<ServerMetadata> {
  const response = await fetchFn(url, { headers: { Accept: 'application/json' } })
  if (!response.ok) {
    await response.body?.cancel()
    throw new Error(`${url} answered ${response.status}`)
  }
  const data = (await response.json()) as Partial<ServerMetadata>
  if (typeof data.issuer !== 'string') throw new Error(`${url} has no issuer`)
  return data as ServerMetadata
}

/** RFC 8414 §3: the well-known path goes between the host and the issuer's path. */
function metadataUrl(issuer: string) {
  const url = new URL(issuer)
  url.pathname = `/.well-known/oauth-authorization-server${url.pathname.replace(/\/$/, '')}`
  return url.href
}

async function loadMetadata(options: AuthOptions, siteUrl: string, fetchFn: typeof fetch) {
  if (options.issuer) {
    const metadata = await fetchMetadata(metadataUrl(options.issuer), fetchFn)
    if (metadata.issuer !== options.issuer) throw new Error('issuer does not match its metadata')
    return metadata
  }
  const url = await discoverRel(siteUrl, 'indieauth-metadata', fetchFn)
  if (!url) throw new Error(`${siteUrl} has no rel="indieauth-metadata" link`)
  return fetchMetadata(url, fetchFn)
}

interface AuthContext {
  siteUrl: string
  endpointUrl: string
  fetchFn: typeof fetch
  log: Logger
}

export function createAuthenticator(
  options: AuthOptions,
  { siteUrl, endpointUrl, fetchFn, log }: AuthContext
) {
  const audience = [endpointUrl, siteUrl, `${siteUrl}/`]
  let metadata: { value: Promise<ServerMetadata>; expires: number } | undefined
  let jwks: { uri: string; keys: ReturnType<typeof createRemoteJWKSet> } | undefined

  function serverMetadata() {
    if (!metadata || metadata.expires < Date.now()) {
      const entry = {
        value: loadMetadata(options, siteUrl, fetchFn),
        expires: Date.now() + metadataMaxAge,
      }
      metadata = entry
      entry.value.catch(() => {
        if (metadata === entry) metadata = undefined
      })
    }
    return metadata.value
  }

  async function verifyJwt(token: string, server: ServerMetadata & { jwks_uri: string }) {
    if (jwks?.uri !== server.jwks_uri) {
      jwks = {
        uri: server.jwks_uri,
        keys: createRemoteJWKSet(new URL(server.jwks_uri), { [customFetch]: fetchFn }),
      }
    }
    const { payload } = await jwtVerify(token, jwks.keys, {
      issuer: server.issuer,
      audience,
      typ: 'at+jwt',
    })
    return tokenInfo(payload, payload.me ?? payload.sub)
  }

  async function verify(token: string): Promise<TokenInfo | null> {
    if (options.verify) return options.verify(token)
    let introspectionEndpoint = options.introspectionEndpoint
    let server: ServerMetadata | undefined
    if (!introspectionEndpoint && (options.issuer || options.discover)) {
      server = await serverMetadata().catch((err: Error) => {
        log.warn(`[postr] authorization server metadata unavailable: ${err.message}`)
        return undefined
      })
      if (options.introspectionToken) introspectionEndpoint = server?.introspection_endpoint
    }
    if (introspectionEndpoint) {
      return introspect(introspectionEndpoint, token, options.introspectionToken, fetchFn)
    }
    if (server?.jwks_uri && token.split('.').length === 3) {
      return verifyJwt(token, { ...server, jwks_uri: server.jwks_uri })
    }
    if (options.tokenEndpoint) return verifyWithTokenEndpoint(options.tokenEndpoint, token, fetchFn)
    return null
  }

  return async (token: string | undefined): Promise<TokenInfo> => {
    const full = { me: siteUrl, scope: allScopes, clientId: 'dangerous' }
    if (options.dangerousAllowAll) return full
    if (!token) {
      throw new PostrError(
        'unauthorized',
        'Missing "Authorization" header or "access_token" parameter'
      )
    }
    if (options.dangerousToken && token === options.dangerousToken) return full

    const info = await verify(token).catch((err: Error) => {
      log.warn(`[postr] token verification failed: ${err.message}`)
      return null
    })
    if (!info) throw new PostrError('forbidden', 'Invalid access token')
    if (!sameSite(info.me, siteUrl)) {
      throw new PostrError('forbidden', 'The token is not for this site')
    }
    return info
  }
}

/** `create` and the older `post` scope are interchangeable. */
export function requireScope(token: TokenInfo, scope: string) {
  const scopes = new Set(token.scope)
  if (scopes.has('post')) scopes.add('create')
  if (scopes.has('create')) scopes.add('media')
  if (!scopes.has(scope)) {
    throw new PostrError('insufficient_scope', `The token does not have the ${scope} scope`)
  }
}
