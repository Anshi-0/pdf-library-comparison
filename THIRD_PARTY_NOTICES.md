# Third-party notices and commercial distribution review

## Direct application packages

| Package | Pinned version | Declared licence |
|---|---:|---|
| PDFKit | 0.21.0 | MIT |
| pdfmake | 0.3.16 | MIT |
| Puppeteer | 24.43.1 | Apache-2.0 |
| qrcode | 1.5.4 | Check exact lockfile metadata before release |

**MIT:** redistribution of copies or substantial portions requires inclusion of the copyright and permission notice in the copies or accompanying materials. Closed-source commercial use is generally compatible, subject to those notice obligations.

**Apache-2.0:** include the licence with redistributed copies; mark modified files with prominent notices; retain relevant copyright, patent, trademark and attribution notices; and reproduce applicable NOTICE attributions. Apache-2.0 grants a contributor patent licence subject to its terms, including termination in specified patent-litigation circumstances. It is not a general patent clearance or warranty.

## Fonts

The bundled Noto Sans Gujarati and Noto Sans Devanagari font files are distributed under SIL Open Font License 1.1 (OFL-1.1), subject to its conditions. Keep the font software under OFL and include the accompanying notices:

- `fonts/NotoSansGujarati-OFL.txt`
- `fonts/NotoSansDevanagari-OFL.txt`
- [Noto Gujarati project](https://github.com/notofonts/gujarati)
- [Noto Devanagari project](https://github.com/notofonts/devanagari)

OFL font embedding does not make the generated invoice PDFs themselves OFL-licensed.

## Puppeteer browser footprint

The `puppeteer` package downloads Chrome for Testing by default during installation; `puppeteer-core` does not download or manage a browser. Chrome binaries and required OS shared libraries have their own distribution/licence and security considerations. Review the exact browser build and Linux packages shipped in the production image; do not treat the Puppeteer npm Apache-2.0 licence as the licence for every bundled browser component.

## Dependency audit status

`npm run audit:licenses` generates `outputs/audits/dependency-licenses.json` from the committed lockfile and reports package licence metadata counts. This is a metadata inventory, not a complete legal review, SBOM, or vulnerability scan. Missing/compound/custom licence expressions require manual review. Before commercial release, generate a formal SBOM, scan advisories, review all resolved transitive dependencies, Chrome and OS libraries, and preserve all required notices.

Primary sources: [Apache-2.0](https://www.apache.org/licenses/LICENSE-2.0.html) · [MIT](https://opensource.org/license/mit) · [OFL](https://openfontlicense.org/). This document is a technical checklist, not legal advice.
