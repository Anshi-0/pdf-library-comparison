# Supplementary verification log: Indic issue searches and dependency risk

**Evidence collection date:** 10 December 2026  
**Scope:** L3 (language-related issue signals) and L7 (runtime dependency metadata) for PDFKit, pdfmake and Puppeteer. This is a targeted public-repository search, not a complete audit of every issue or transitive package.

## L3 — Indic-language issue search

Searches were run in each official GitHub repository on 10 December 2026. Queries were title/body keyword searches for Gujarati and for Devanagari/Hindi. Counts below are the results returned by GitHub search for those exact queries; they are **not prevalence rates**, do not prove a defect exists in the current release, and do not establish support when no result is returned.

| Library | Gujarati query result | Devanagari/Hindi query result | Relevant issue examples | Interpretation |
|---|---:|---:|---|---|
| PDFKit | 0 results | 2 results | [#1140 Does pdfkit support Hindi language?](https://github.com/foliojs/pdfkit/issues/1140) (open); [#1120 pdfkit multilingual issue on Python](https://github.com/foliojs/pdfkit/issues/1120) (closed; title/body keyword match) | A directly relevant open Hindi-support question exists. No Gujarati result in this query. |
| pdfmake | 1 result | 5 results | [#643 Google Nato gujarati font](https://github.com/bpampuch/pdfmake/issues/643) (closed); [#2804 Hindi and other indian languages not supporting](https://github.com/bpampuch/pdfmake/issues/2804) (closed); [#2568 How to add other language (Hindi)?](https://github.com/bpampuch/pdfmake/issues/2568) (closed) | Public issue history shows prior questions about Gujarati fonts and Hindi/Indian language support. Closed status does not, by itself, prove the underlying rendering problem is fixed for all fonts and releases. |
| Puppeteer | 1 result | 3 results | [#3668 Headless Chrome Puppeteer generated PDF does not show some Unicode fonts on Acrobat](https://github.com/puppeteer/puppeteer/issues/3668) (closed); [#7401 PDF rendering - OpenType font names were not embedded](https://github.com/puppeteer/puppeteer/issues/7401) (closed); [#11002 Roboto-Regular Font with Non-english not displaying](https://github.com/puppeteer/puppeteer/issues/11002) (closed) | Results concern Unicode/non-English font rendering or PDF embedding generally; they are not proof of a current Gujarati/Devanagari defect in Puppeteer itself. |

**Method limitation:** GitHub search tokenisation and query semantics affect results. Issue searches are signals to investigate, not a test suite or a reliable measure of project quality. The direct generated-PDF spot tests in this repository are separate evidence and only cover four strings.

## L7 — direct dependency metadata

The following dependency lists were read from the official repositories' package manifests on 10 December 2026. They are **direct runtime dependencies**, not a complete transitive dependency tree. Exact resolved versions can differ from semver ranges and must be taken from the project's lockfile for a production software bill of materials (SBOM).

| Library/package version | Direct runtime dependencies declared | Node engine declaration | Operational/dependency note |
|---|---|---|---|
| PDFKit 0.21.0 | `@noble/ciphers`, `@noble/hashes`, `fflate`, `fontkit`, `linebreak`, `png-js` (6) | Repository package manifest uses an `engine` field stating Node >=20.0.0; confirm published npm metadata/lockfile before treating it as a formal engine constraint. | Font shaping/embedding depends on fontkit; image/compression and line-break dependencies form part of the shipped dependency surface. |
| pdfmake 0.3.16 | `@noble/hashes`, `@pdfmake/svg-to-pdfkit`, `linebreak`, `pdfkit`, `xmldoc` (5) | `engines.node >=20.19.0` | pdfmake depends on PDFKit and a maintained SVG-to-PDFKit fork; it is not an entirely independent rendering stack from PDFKit. |
| Puppeteer 26.1.0 | `@puppeteer/browsers`, `chromium-bidi`, `devtools-protocol`, `lilconfig`, `puppeteer-core`, `typed-query-selector` (6) | `engines.node >=22.12.0` | Standard Puppeteer additionally downloads/manages a browser at install time. puppeteer-core has its own direct dependencies and does not download a browser. Browser binary and OS libraries are extra operational dependencies beyond the npm package list. |

### Primary manifest sources

- PDFKit: [official package.json](https://github.com/foliojs/pdfkit/blob/master/package.json) · [npm package](https://www.npmjs.com/package/pdfkit)
- pdfmake: [official package.json](https://github.com/bpampuch/pdfmake/blob/master/package.json) · [npm package](https://www.npmjs.com/package/pdfmake)
- Puppeteer: [puppeteer package.json](https://github.com/puppeteer/puppeteer/blob/main/packages/puppeteer/package.json) · [puppeteer-core package.json](https://github.com/puppeteer/puppeteer/blob/main/packages/puppeteer-core/package.json) · [npm package](https://www.npmjs.com/package/puppeteer)

## L5 — Puppeteer installation and 1 GiB server implications

The official installation guide checked on 10 December 2026 states that installing `puppeteer` automatically downloads Chrome for Testing (about 282 MB on Linux) and a Chrome headless-shell binary. The same guide distinguishes `puppeteer-core`: it does not download Chrome and is intended for teams that manage a browser or connect to a remote browser themselves. If package-manager install scripts are blocked, the browser download may be skipped; the browser must then be installed explicitly or install scripts enabled.

For this 1 GiB server, the browser download is primarily an image/cache/storage and deployment-size concern; the browser process is also a runtime memory concern. The project benchmark's single Puppeteer cgroup peak was 599.38 MiB, but repeated measurements and production concurrency were not tested. A downloaded browser's disk size must not be conflated with RAM use.

Sources: [Puppeteer installation guide](https://pptr.dev/guides/installation) · [Puppeteer configuration guide](https://pptr.dev/guides/configuration) · [Chrome settings](https://pptr.dev/api/puppeteer.chromesettings).

## Decision relevance

- The issue search reinforces that Gujarati/Hindi shaping must be validated in actual PDFs; package-level claims of “font support” are not sufficient.
- Direct dependency counts alone do not establish security or maintenance risk. Before deployment, resolve the lockfile, scan the full dependency graph, review advisories, check licence obligations for all shipped components, and produce an SBOM.
- Puppeteer's Node >=22.12.0 engine requirement in the locked/current release line conflicts with the founder's Node 20 target. This is a material compatibility blocker unless a Node-20-compatible Puppeteer version is selected and retested.
- PDFKit's repository manifest and pdfmake's manifest show Node 20 support declarations, but the tested application still needs a full Node 20 install/run test on the exact locked dependency graph.
