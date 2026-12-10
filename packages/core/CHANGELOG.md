# Changelog

## [2.0.0-alpha.11](https://github.com/grantcodes/postr/compare/core-v2.0.0-alpha.10...core-v2.0.0-alpha.11) (2026-12-10)


### Features

* **core:** verify IndieAuth tokens by introspection ([a6c49db](https://github.com/grantcodes/postr/commit/a6c49dbb7dcab9f117c0d1c8f5ff62af00407784))
* **core:** verify IndieAuth tokens by introspection ([a5c9715](https://github.com/grantcodes/postr/commit/a5c9715aaebf0f51a1901645891ddc57aa83d067))

## [2.0.0-alpha.10](https://github.com/grantcodes/postr/compare/core-v2.0.0-alpha.9...core-v2.0.0-alpha.10) (2026-12-07)


### Bug Fixes

* **deps:** update hono to 4.13.23 and @hono/node-server to 2.1.11 ([4a1832f](https://github.com/grantcodes/postr/commit/4a1832f0475ab03f3b2704c8bf911533365f18fc))

## [2.0.0-alpha.9](https://github.com/grantcodes/postr/compare/core-v2.0.0-alpha.8...core-v2.0.0-alpha.9) (2026-12-01)


### ⚠ BREAKING CHANGES

* **deps:** all packages now require Node.js 26 or later.

### Miscellaneous Chores

* **deps:** require Node.js 26 LTS ([4403c0e](https://github.com/grantcodes/postr/commit/4403c0e59c375c1dd68d8c3aaf1f1cb870986815))

## [2.0.0-alpha.8](https://github.com/grantcodes/postr/compare/core-v2.0.0-alpha.7...core-v2.0.0-alpha.8) (2026-11-21)


### Features

* **astro:** paging totals and published-date filter for the live loader ([e37d703](https://github.com/grantcodes/postr/commit/e37d703f1cb2f3aed6bd2ee7db0f394e800d7839))
* **core:** published range, status/visibility filters and posts.count() ([bbc5309](https://github.com/grantcodes/postr/commit/bbc5309093d80832d991879bc6eee39cfddc68f4))

## [2.0.0-alpha.7](https://github.com/grantcodes/postr/compare/core-v2.0.0-alpha.6...core-v2.0.0-alpha.7) (2026-11-19)


### Bug Fixes

* **core:** only collect hashtags that stand alone ([41e828a](https://github.com/grantcodes/postr/commit/41e828a82cd4890e56c0108756fbebbe9041415e))
* **core:** only collect hashtags that stand alone ([4b3eb06](https://github.com/grantcodes/postr/commit/4b3eb06b5a72dc5cbdddd17dfd636bc683b9056c))

## [2.0.0-alpha.6](https://github.com/grantcodes/postr/compare/core-v2.0.0-alpha.5...core-v2.0.0-alpha.6) (2026-11-19)


### Bug Fixes

* **core:** import 1.x collection children from their ids ([a4e1593](https://github.com/grantcodes/postr/commit/a4e15932c01c11ea9f6c4afaf06c9a412849c022))
* **core:** import 1.x collection children from their ids ([c79888c](https://github.com/grantcodes/postr/commit/c79888ce97f20c46f4141e66c0c371d6dd8699d1))

## [2.0.0-alpha.5](https://github.com/grantcodes/postr/compare/core-v2.0.0-alpha.4...core-v2.0.0-alpha.5) (2026-11-19)


### Bug Fixes

* **core:** look up legacy ids that parse as URLs ([48bba31](https://github.com/grantcodes/postr/commit/48bba3160337bf8194e294073d72f87485eda4a6))
* **core:** look up legacy ids that parse as URLs ([2c310bd](https://github.com/grantcodes/postr/commit/2c310bd42867102fd6933e77800cf0149234aa28))

## [2.0.0-alpha.4](https://github.com/grantcodes/postr/compare/core-v2.0.0-alpha.3...core-v2.0.0-alpha.4) (2026-11-13)


### Features

* **core:** discover oEmbed for fetched references ([e5f66c1](https://github.com/grantcodes/postr/commit/e5f66c15b6b92597cd8b9e8769465f9484741989))
* **core:** discover oEmbed for fetched references ([888087e](https://github.com/grantcodes/postr/commit/888087ef389f1aa92d6ecc3d57a5af2b1c239cc1))
* **core:** record image dimensions and resized copies ([126223d](https://github.com/grantcodes/postr/commit/126223dc2e025ec007e1dc75180572ef453be4fd))
* record image dimensions and resized copies ([d4388bb](https://github.com/grantcodes/postr/commit/d4388bbbff2da9a80b9bb3dcd74ba7eca1285950))

## [2.0.0-alpha.3](https://github.com/grantcodes/postr/compare/core-v2.0.0-alpha.2...core-v2.0.0-alpha.3) (2026-11-10)


### Bug Fixes

* **core:** skip deleted legacy duplicates of deleted posts ([430fbb5](https://github.com/grantcodes/postr/commit/430fbb5f6292c485f3c6ed6d68daa4a07b0c3540))
* **core:** skip deleted legacy duplicates of deleted posts ([63f451b](https://github.com/grantcodes/postr/commit/63f451bdf940cee167669bd1c96c8d8481053970))

## [2.0.0-alpha.2](https://github.com/grantcodes/postr/compare/core-v2.0.0-alpha.1...core-v2.0.0-alpha.2) (2026-11-10)


### Features

* import 1.x references, keep collection children and filter feeds by post type ([d5d0a5f](https://github.com/grantcodes/postr/commit/d5d0a5fc51bfbceecfcaead7c3d4b427e4a30576))
* import 1.x references, list several post types and keep collection children ([1a42569](https://github.com/grantcodes/postr/commit/1a42569d285b4c1764051ff3a9a92e9eee09a1e8))

## [2.0.0-alpha.1](https://github.com/grantcodes/postr/compare/core-v2.0.0-alpha.0...core-v2.0.0-alpha.1) (2026-11-10)


### Bug Fixes

* **core:** keep 1.x permalinks and clean 1.x data in the legacy importer ([7a40fe6](https://github.com/grantcodes/postr/commit/7a40fe6062379057a30fb47378b84ede4a40d697))
* **core:** keep 1.x permalinks and clean 1.x data in the legacy importer ([27868c9](https://github.com/grantcodes/postr/commit/27868c97963efc438708a3c0431771d30827aa33))

## [2.0.0-alpha.0](https://github.com/grantcodes/postr/compare/core-v1.10.3...core-v2.0.0-alpha.0) (2026-11-10)


### Features

* **astro:** add content loaders for Astro collections ([cc22eef](https://github.com/grantcodes/postr/commit/cc22eefa8cf0ecae0e5c78c8d52fab077fac5a83))
* **core:** add a readOnly option and expose siteUrl and post type discovery ([cb02744](https://github.com/grantcodes/postr/commit/cb027447429f08506d01be3f8d472adf7092e48d))
* **core:** full-text search with SQLite FTS5 ([506b696](https://github.com/grantcodes/postr/commit/506b69681669c68b638c5837e220633b14181c20))


### Bug Fixes

* add repository fields so provenance publishes are accepted ([84e857a](https://github.com/grantcodes/postr/commit/84e857aa7877e921f4519a4b6b422421dc6e5a2c))
* **core:** pass the micropub.rocks and webmention.rocks test suites ([90b2083](https://github.com/grantcodes/postr/commit/90b2083c9092833be284a8bd7530c0c970dc3a34))
* **core:** syndicate drafts when published and skip re-saving stored media ([2902421](https://github.com/grantcodes/postr/commit/29024210c613ee72d58d0b9c73de257446180db3))
* hide drafts and private posts and validate Micropub input ([e92963b](https://github.com/grantcodes/postr/commit/e92963ba54d0f280f6850804f8af1d035ac4fa5d))


### Documentation

* **core:** add a package README ([2652af3](https://github.com/grantcodes/postr/commit/2652af3545b7c5fe5992a9b67ad5d53cbe535456))
