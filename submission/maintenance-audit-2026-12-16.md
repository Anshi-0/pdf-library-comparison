# Maintenance signals snapshot — official GitHub evidence

**Snapshot date:** 16 December 2026 (UTC)  
**Purpose:** Test the claim that one or more libraries are abandoned. This is a dated snapshot of release activity, recent commits and open issue counts—not a quality score or support guarantee.

## Release history

| Project | Recent official releases visible on 16 Dec 2026 | What this supports |
|---|---|---|
| PDFKit | [v0.21.0 — 20 Nov 2026](https://github.com/foliojs/pdfkit/releases/tag/v0.21.0); [v0.20.2 — 30 Aug 2026](https://github.com/foliojs/pdfkit/releases/tag/v0.20.2); [v0.20.1 — 23 Aug 2026](https://github.com/foliojs/pdfkit/releases/tag/v0.20.1); [v0.20.0 — 23 Aug 2026](https://github.com/foliojs/pdfkit/releases/tag/v0.20.0); [v0.19.1 — 10 Jun 2026](https://github.com/foliojs/pdfkit/releases/tag/v0.19.1) | Multiple releases across June–November 2026. v0.21.0 notes fontkit/png-js updates, bug fixes and table improvements. |
| pdfmake | [0.3.16 — 4 Dec 2026](https://github.com/bpampuch/pdfmake/releases/tag/0.3.16); [0.3.15 — 20 Nov 2026](https://github.com/bpampuch/pdfmake/releases/tag/0.3.15); [0.3.14 — 8 Nov 2026](https://github.com/bpampuch/pdfmake/releases/tag/0.3.14); [0.3.13 — 25 Oct 2026](https://github.com/bpampuch/pdfmake/releases/tag/0.3.13); [0.3.12 — 17 Oct 2026](https://github.com/bpampuch/pdfmake/releases/tag/0.3.12) | Five consecutive releases visible from 17 Oct to 4 Dec 2026, including URL resource controls, Unicode line-break updates and table/layout fixes. |
| Puppeteer | [26.2.0 — 15 Dec 2026](https://github.com/puppeteer/puppeteer/releases/tag/puppeteer-v26.2.0); [26.1.0 — 9 Dec 2026](https://github.com/puppeteer/puppeteer/releases/tag/puppeteer-v26.1.0) | A current release was published one day before this snapshot; release notes include a Chrome roll and BiDi/API changes. |

## Recent commit signals

GitHub's latest commit endpoints were checked on 16 Dec 2026:

- PDFKit: [c038348a, 16 Dec 2026](https://github.com/foliojs/pdfkit/commit/c038348afc8b76ea2de37959e99a25692a457ad5) — text line-break behavior; preceded by [f7c5384a, 15 Dec](https://github.com/foliojs/pdfkit/commit/f7c5384adb508ba7f09ff55fd98c020641039974) and [11f337da, 14 Dec](https://github.com/foliojs/pdfkit/commit/11f337da98228405beb3232f0b7c96209f546520).
- pdfmake: [2780a50e, 12 Dec 2026](https://github.com/bpampuch/pdfmake/commit/2780a50e8d1388cdfd79b24fcd996ee4e291a590) — SVG measurement using svg-to-pdfkit; preceded by [72c6cb78, 8 Dec](https://github.com/bpampuch/pdfmake/commit/72c6cb780f0a29f397c208725ba75c48325c88e4) and [7b89c9ea, 8 Dec](https://github.com/bpampuch/pdfmake/commit/7b89c9ea5e8b638f141e5c2b39e5d74f137fca96).
- Puppeteer: [5c35776d, 16 Dec 2026](https://github.com/puppeteer/puppeteer/commit/5c35776d21dbd5129d135654792407c9d2b9cce2) — BiDi file chooser fix; preceded by [a5b3e22f, 15 Dec](https://github.com/puppeteer/puppeteer/commit/a5b3e22f646e0fb6ef2199669cb8ecb1bcd53664) and [d3fb11d5, 15 Dec](https://github.com/puppeteer/puppeteer/commit/d3fb11d56c77bbd6ba38c73bde8060bda187cd39).

## Open issue counts (snapshot)

GitHub Search API query: `repo:OWNER/REPO is:open is:issue`, excluding pull requests. Snapshot on 16 Dec 2026:

| Repository | Open issues returned by GitHub Search API |
|---|---:|
| [foliojs/pdfkit](https://github.com/foliojs/pdfkit) | 256 |
| [bpampuch/pdfmake](https://github.com/bpampuch/pdfmake) | 158 |
| [puppeteer/puppeteer](https://github.com/puppeteer/puppeteer) | 164 |

These counts are not directly comparable measures of project health. Repository scope, project age, user base, triage practices and issue duplication differ. A low count can reflect limited use or closed/merged issue handling; a high count can reflect a large active user base. The snapshot does not classify severity, age, reproducibility, maintainer response time or security relevance.

## Verdict and limits

The evidence contradicts the blanket claim that these projects are abandoned: all three have recent release and commit activity. It does **not** prove that every subsystem is maintained equally well, that issues are resolved promptly, or that any project is safe for a production dependency decision. For procurement, track security advisories, unresolved high-severity issues, release cadence over several quarters, maintainer responsiveness and transitive dependency health.

**Version distinction:** The project benchmark lockfile used Puppeteer 26.0.0. The latest release visible on 16 Dec is 26.2.0. Do not substitute current release metadata for the version actually benchmarked.
