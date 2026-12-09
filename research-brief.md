# Independent Research Brief: PDF Library Selection for a Surat Invoicing Tool

**Research date:** 9 December 2026  
**Project:** Node.js invoicing application for a business in Surat, Gujarat  
**Claim provenance:** The original Gemini comparison table was unavailable. The AI claims below are reconstructed candidate claims for evaluation, not quotations or representations of Gemini's original wording.

## Executive summary

PDFKit, pdfmake and Puppeteer each generated 300 test PDFs without errors in the reported Docker benchmark. PDFKit completed the run in 21.89 seconds, pdfmake in 23.70 seconds and Puppeteer in 32.07 seconds. The small PDFKit/pdfmake difference is not conclusive because only one run was measured. Puppeteer also requires a browser installation, adding deployment complexity.

**Provisional recommendation: pdfmake.** Its documented declarative layout supports tables, images and QR codes, which align closely with the invoicing requirements. Its performance was close to PDFKit in this test. This is not a final production approval: logo/QR acceptance, Node.js 20 compatibility and broader Indic-script validation remain outstanding.

## Evidence and claim verification

| Dimension | Reconstructed AI claim (not original Gemini wording) | Verification method and evidence | Verdict |
|---|---|---|---|
| Licence | All three packages use permissive licences suitable for consideration in closed-source commercial software. | Checked npm metadata: PDFKit 0.21.0 and pdfmake 0.3.16 declare MIT; Puppeteer 26.0.0 declares Apache-2.0. This checks package declarations only, not every transitive dependency, browser binary, font or bundled asset. [PDFKit](https://www.npmjs.com/package/pdfkit) · [pdfmake](https://www.npmjs.com/package/pdfmake) · [Puppeteer](https://www.npmjs.com/package/puppeteer). Checked 9 Dec 2026. | **Correct** |
| Maintenance | All three projects show recent maintenance activity. | npm reported PDFKit 0.21.0, pdfmake 0.3.16 and Puppeteer 26.1.0 as current package versions. The project's installed Puppeteer version was 26.0.0. Recent publication is a maintenance signal, not proof of issue-response quality. [PDFKit](https://www.npmjs.com/package/pdfkit) · [pdfmake](https://www.npmjs.com/package/pdfmake) · [Puppeteer releases](https://github.com/puppeteer/puppeteer/releases). Checked 9 Dec 2026. | **Correct** |
| Bundle size | npm package sizes can be compared directly to determine complete deployment footprint. | npm unpacked sizes were PDFKit 4.83 MB, pdfmake 12.11 MB and Puppeteer 43 KB. These are package archive contents, not complete installed footprints. Puppeteer normally downloads a browser; therefore its small wrapper size is misleading as a deployment comparison. [Puppeteer installation guide](https://pptr.dev/guides/installation). Metadata checked 9 Dec 2026. | **Wrong** |
| Server cost | Puppeteer has no significant additional installation requirement compared with PDFKit or pdfmake. | Official Puppeteer installation guidance explains that installing `puppeteer` downloads Chrome for Testing; Linux browser download is approximately 282 MB. `puppeteer-core` does not download a browser and requires browser management separately. The Docker test image included Chrome and OS dependencies. Actual comparative image costs were not measured. [Installation guide](https://pptr.dev/guides/installation). Checked 9 Dec 2026. | **Wrong** |
| Indic text support | All three reliably support Gujarati and Hindi in every document context. | Generated PDFs using Noto Sans Gujarati and Noto Sans Devanagari with ક્ષમતા, જ્ઞાન, क्षत्रिय and प्रार्थना. All three outputs were visually inspected in macOS Preview; no defect was observed in these four strings. GitHub issue searches found one open Devanagari issue for PDFKit (#1140), and no results for the queried Gujarati/Devanagari terms in pdfmake or Puppeteer. This is not comprehensive script validation. [PDFKit issue #1140](https://github.com/foliojs/pdfkit/issues/1140). Search date: 9 Dec 2026. | **Partly correct** |
| PDF generation speed | Puppeteer is as fast as or faster than dedicated PDF libraries. | One Docker run generated 300 PDFs per library with zero errors: PDFKit 21.89 s (0.073 s average), pdfmake 23.70 s (0.079 s average), Puppeteer 32.07 s (0.107 s average). PDFKit and pdfmake were not distinguishable in this single run; repeated runs and variance were not measured. [Benchmark repository](https://github.com/Anshi-0/pdf-library-comparison). Run date: 9 Dec 2026. | **Wrong** |
| API complexity | HTML/CSS-based Puppeteer is necessarily the simplest API. | Reviewed and ran minimal generation scripts. PDFKit uses an imperative drawing API; pdfmake uses declarative document definitions; Puppeteer requires browser launch, page setup and HTML/CSS before PDF export. Simplicity is subjective and was not measured with equivalent feature-complete invoices. [PDFKit](https://pdfkit.org/docs/getting_started.html) · [pdfmake](https://pdfmake.github.io/docs/) · [Puppeteer PDF API](https://pptr.dev/api/puppeteer.page.pdf). Reviewed 9 Dec 2026. | **Partly correct** |

## Benchmark and limitations

The benchmark generated 300 sequential invoices per library in Docker. All three completed 300/300 with zero errors. The reported Puppeteer container peak was 599.38 MiB. The PDFKit and pdfmake cgroup readings did not reconcile with process RSS measurements, so comparable memory conclusions cannot be drawn. The 600 MiB figure is a comparison target, not a demonstrated container memory limit.

The brief-specific Indic tests used four strings and visual inspection in one PDF viewer. Text extraction, copy/paste, alternate renderers, additional conjuncts and broader language coverage were not tested. The project targets Node.js 20, but the recorded test environment used Node.js 22; Node.js 20 compatibility remains unverified. Logo and QR-code acceptance were not demonstrated by the brief-specific tests.

The five acceptance criteria were formalized retrospectively after initial exploration, rather than before library inspection. The results should therefore be treated as exploratory evidence, not a preregistered benchmark. The 300-invoice run was a single sequential test, not a concurrency or production-load test.

## Recommendation

Choose **pdfmake provisionally** for the next implementation stage because its documented features include tables, images, QR codes and declarative styling. Its measured runtime was close to PDFKit and comfortably within the stated ten-minute workload target in this test. pdfmake is based on PDFKit, so the two are not wholly independent rendering stacks.

Before production selection, run equivalent invoices containing the actual company logo, QR code, currency formatting and multi-page table cases; repeat performance tests; resolve reliable memory measurement; validate Node.js 20; and expand Indic rendering and text-extraction tests. PDFKit should remain the performance-focused alternative. Puppeteer is most appropriate if matching browser HTML/CSS output is a primary requirement and its browser deployment cost is acceptable.

## Reproducibility

Supporting scripts, generated outputs, screenshots and audit tooling are maintained in the [project GitHub repository](https://github.com/Anshi-0/pdf-library-comparison). Installed benchmark versions were PDFKit 0.21.0, pdfmake 0.3.16 and Puppeteer 26.0.0. npm reported Puppeteer 26.1.0 as current on the research date; the benchmark results refer to the installed 26.0.0 version.