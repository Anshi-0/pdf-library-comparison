# Fact-check log — PDFKit, pdfmake and Puppeteer

**Initial verification date:** 10 December 2026  
**Supplemental repository and maintenance checks:** 16 December 2026  
**Scope:** Seven reconstructed candidate claims corresponding to the assignment's seven comparison rows. The original Gemini table was not retained, so these are not verbatim Gemini quotations.

## Verdict definitions

- **Verified / Correct:** evidence supports the claim as worded.
- **False / Wrong:** evidence contradicts the claim as worded.
- **Partly correct:** evidence supports only a narrower or qualified version.
- **Not verifiable:** available evidence or a reproducible test is insufficient.

## Claim-by-claim audit

| # | Candidate AI claim (reconstructed) | Verification method and date | Verdict | Evidence |
|---|---|---|---|---|
| 1 — L1 Licence | All three libraries have permissive package licences. | Read npm metadata and official licence files on 10 Dec 2026. PDFKit 0.21.0 and pdfmake 0.3.16: MIT; Puppeteer 26.0.0: Apache-2.0. Does not clear every transitive package, browser, font or asset. | **Correct** | [PDFKit licence](https://github.com/foliojs/pdfkit/blob/master/LICENSE) · [pdfmake licence](https://github.com/bpampuch/pdfmake/blob/master/LICENSE) · [Puppeteer licence](https://github.com/puppeteer/puppeteer/blob/main/LICENSE) |
| 2 — L2 Maintenance | One or more projects are abandoned. | Checked official release pages and package manifests on 10 Dec 2026. PDFKit 0.21.0, pdfmake 0.3.16 and Puppeteer 26.1.0 have recent releases. Release activity is not a guarantee of response quality or future support. | **Wrong** | [PDFKit releases](https://github.com/foliojs/pdfkit/releases) · [pdfmake releases](https://github.com/bpampuch/pdfmake/releases) · [Puppeteer releases](https://github.com/puppeteer/puppeteer/releases) |
| 3 — L3 Package size / language issue signals | The npm wrapper size represents deployment size; Puppeteer is tiny. | npm unpacked package metadata checked 10 Dec 2026: PDFKit ~4.83 MB; pdfmake ~12.11 MB; Puppeteer wrapper ~43 KB; puppeteer-core ~6.61 MB. Browser/OS libraries and full dependency tree excluded. Separately, targeted GitHub searches for Gujarati and Hindi/Devanagari returned PDFKit 0/2, pdfmake 1/5 and Puppeteer 1/3 query matches. Counts are query-dependent, not defect rates. | **Wrong** (size assertion). Language issue evidence is a caution, not a support verdict. | [PDFKit npm](https://www.npmjs.com/package/pdfkit) · [pdfmake npm](https://www.npmjs.com/package/pdfmake) · [Puppeteer npm](https://www.npmjs.com/package/puppeteer) · [PDFKit #1140](https://github.com/foliojs/pdfkit/issues/1140) · [pdfmake #643](https://github.com/bpampuch/pdfmake/issues/643), [#2804](https://github.com/bpampuch/pdfmake/issues/2804) · [Puppeteer #3668](https://github.com/puppeteer/puppeteer/issues/3668) |
| 4 — L5 Server cost | Puppeteer and puppeteer-core both install a browser, with no material install cost. | Read official installation/configuration docs on 10 Dec 2026. `puppeteer` downloads Chrome for Testing (~282 MB Linux); `puppeteer-core` does not download/manage a browser. No cloud bill or production image measurement was performed. | **Wrong** | [Installation guide](https://pptr.dev/guides/installation) · [Configuration](https://pptr.dev/guides/configuration) |
| 5 — Indic text | All three libraries reliably render every Gujarati/Hindi conjunct by default. | Ran three scripts with Noto Sans Gujarati/Devanagari for ક્ષમતા, જ્ઞાન, क्षत्रिय, प्रार्थना; PDFs visually checked in Preview. No defect observed in four strings. No native-speaker, exhaustive shaping, extraction or cross-viewer test. | **Partly correct** | [Test scripts](https://github.com/Anshi-0/pdf-library-comparison/tree/main/scripts) · [PDF screenshots](https://github.com/Anshi-0/pdf-library-comparison/tree/main/screenshots) · [PDFKit #1140](https://github.com/foliojs/pdfkit/issues/1140) |
| 6 — Speed | Puppeteer is as fast as or faster than dedicated PDF libraries for this workload. | One Docker run: 300 sequential PDFs, zero errors each; PDFKit 21.89 s, pdfmake 23.70 s, Puppeteer 32.07 s. No repeated runs or concurrency. | **Wrong** | [Benchmark scripts](https://github.com/Anshi-0/pdf-library-comparison/tree/main/scripts) · [Benchmark reports](https://github.com/Anshi-0/pdf-library-comparison/tree/main/outputs/benchmarks) |
| 7 — L7 API/dependencies | Puppeteer is necessarily simplest and dependency risk is negligible. | Compared API docs and official package manifests on 10 Dec 2026. Direct runtime dependencies: PDFKit 6, pdfmake 5 (including PDFKit), Puppeteer 6. Direct counts do not equal a full dependency/security audit; no developer-time study. | **Not verifiable** | [PDFKit package.json](https://github.com/foliojs/pdfkit/blob/master/package.json) · [pdfmake package.json](https://github.com/bpampuch/pdfmake/blob/master/package.json) · [Puppeteer package.json](https://github.com/puppeteer/puppeteer/blob/main/packages/puppeteer/package.json) |

## Practical evidence and limitations

- The three brief-specific scripts use real APIs and local Noto fonts: [PDFKit](../scripts/brief-test-pdfkit.js), [pdfmake](../scripts/brief-test-pdfmake.js), [Puppeteer](../scripts/brief-test-puppeteer.js).
- Outputs are one-page A4 PDFs with three data rows and four sample strings. Visual checks are limited; they do not prove complex conjunct correctness.
- Docker benchmark: Node 22.23.5 on ARM64 Linux, 1 GiB memory limit, 300 sequential invoices. This is not the required Node 20 or production x86/concurrent workload.
- Node peak RSS: 104.64 MB / 107.45 MB / 118.68 MB (PDFKit/pdfmake/Puppeteer). Recorded cgroup peaks: 75.83 MiB / 71.97 MiB / 599.38 MiB. PDFKit/pdfmake cgroup readings are lower than Node RSS and therefore inconsistent. Do not use them for a memory ranking.
- The exact 176.81 vs 176.89 MiB discrepancy belongs to an older run and is not used in the current brief's 21.89/23.70/32.07-second run. The current raw cgroup values above are separately qualified.

## AI-use and chronology

The assignment says the initial table was Gemini-generated, but the original prompt/output is unavailable. The seven claims are therefore explicitly reconstructed. Copilot Chat assisted with the scripts; the code was reviewed and run. Claude critiqued a draft and identified weaknesses in memory interpretation, package-size comparisons, maintenance, Indic claims, benchmark interpretation and citations. Those limitations were retained or clarified in the revised brief; Claude did not execute tests. The five acceptance criteria were formalised retrospectively, not before initial research.

For the dated Indic issue search and direct dependency manifest detail, see [verification addendum](verification-addendum-L3-L5-L7.md).


## 16 December 2026 supplemental verification — expanded test design

The shared corpus in `scripts/indic-corpus.js` now contains eight Gujarati samples and eight Devanagari samples. The three generators place the samples in three invoice data rows (Gujarati corpus row, Devanagari corpus row, and a Latin/INR/GST-format row), preserving the founder's original three-row table requirement. This is an expanded test **design** only until CI or a local run produces new PDFs and the actual output is visually inspected.

The expanded corpus includes conjunct samples such as Gujarati ક્ષ, જ્ઞ, ત્ર, શ્ર, પ્ર, ક્ર, સ્ત્ર and Devanagari क्ष, ज्ञ, त्र, श्र, प्र, स्त्र, क्त/ष्ट, along with vowel-sign sequences. It is not exhaustive and does not establish language correctness without an independent reader.

The current package metadata proposes Node >=24 and CI is configured for Node 24 and 26. This is a proposed change from the original Node 20 brief; founder approval is required before treating the runtime requirement as amended. Node 20 is end-of-life, and the locked Puppeteer 26 dependency requires Node >=22.12.0. No CI pass is claimed until a workflow run completes successfully.


## 16 December 2026 — user visual confirmation of expanded Indic output

The user reviewed the generated Gujarati and Hindi PDF text and confirmed in chat: “yes they are correct.” This is recorded as user-provided visual confirmation of the expanded sample outputs, not as a separately commissioned native-speaker certification. The corpus is finite and does not establish correctness for every Gujarati/Hindi conjunct, font, PDF viewer or production invoice. The corrected PDFKit rupee-font change was also regenerated successfully in CI.

**Reproduction evidence:** [CI run 49799811821](https://github.com/Anshi-0/pdf-library-comparison/actions/runs/49799811821) completed successfully on Node 24 and Node 26. Both matrix jobs ran `npm ci`, generated the three PDFs, passed the PDF validator, rendered first-page screenshots and uploaded artifacts. [Node 24 artifact](https://github.com/Anshi-0/pdf-library-comparison/actions/runs/49799811821/artifacts/17000061394) · [Node 26 artifact](https://github.com/Anshi-0/pdf-library-comparison/actions/runs/49799811821/artifacts/16998972819).


## Node 20 pin correction — 17 December 2026

The package manifest and lockfile now pin Puppeteer 24.43.1 and puppeteer-core 24.43.1 (both declare Node >=18), pdfmake 0.3.16 (declares Node >=20.19.0), PDFKit 0.21.0, and qrcode 1.5.4. The locked @noble/ciphers 2.5.0 and @noble/hashes 2.5.0 also declare Node >=20.19.0. The project minimum is Node >=20.19.0. This is based on the actual committed lockfile package metadata. It does not establish runtime success: the previous workflow run failed at dependency installation before test execution. The newly revised Node 20 workflow uses npm ci against the committed lockfile, then checks direct package engine declarations and runs the three PDF generators including a real browser launch. Verdict: **Not yet verifiable at application level; awaiting successful CI.**
