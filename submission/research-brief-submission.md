# Research brief: Fact-checking the Gemini comparison of PDFKit, pdfmake and Puppeteer

**Project:** PDF generation for a closed-source invoicing application in Surat, India  
**Research/evidence review date:** 10 December 2026  
**Runtime requirement:** Node.js 20; 1 GiB deployment memory ceiling  
**Workload:** 300 invoices within 10 minutes  
**Invoice requirements:** Gujarati and Hindi text, A4 layout, item tables, company logo, QR code and Indian currency formatting

## Scope and provenance

The founder's assignment identifies the starting comparison as a Gemini-generated table. The original Gemini prompt and verbatim table are not preserved in the repository available for this audit. Accordingly, the seven claims below are **reconstructed candidate claims** based on the seven required comparison dimensions; they must not be mistaken for verbatim Gemini quotations. The project AI-use log records Copilot-assisted script work and a Claude critique. It does not establish that Gemini was used to write or run the test scripts.

## Five acceptance criteria

These criteria translate the founder's requirements into measurable gates. **Important chronology limitation:** the repository records that these criteria were formalised after initial exploration, not preregistered before the first library inspection. They are stated here as the decision framework for the comparison, but the project cannot honestly claim a blinded or preregistered evaluation.

| # | Requirement | Pass condition | Current result |
|---|---|---|---|
| 1 | Node.js 20 compatibility | All three candidate implementations install and run on Node 20 using the locked versions, without engine warnings or runtime failure. | **Not met / not demonstrated.** The recorded Docker run used Node 22.23.5. The locked Puppeteer 26.0.0 package declares Node >=22.12.0. Node 20 was not tested. |
| 2 | Gujarati and Hindi rendering | Representative Gujarati and Devanagari invoice strings render legibly with embedded Noto fonts in each PDF; visual review plus text/linguistic review finds no material defects. | **Partial.** Four strings were rendered and visually inspected; no defect was observed in those samples. No native-speaker review, exhaustive conjunct test or cross-viewer test was recorded. |
| 3 | Invoice layout/features | Each library produces an A4 invoice with a three-row item table and the intended logo, QR code, business details and INR formatting, verified in the output PDF. | **Partial.** Brief-specific PDFs verify A4 and three data rows. These scripts do not establish acceptance of the production logo, QR code or full INR formatting. |
| 4 | Throughput | Generate 300 invoices sequentially in <=600 seconds with zero errors. | **Pass for the recorded run.** PDFKit 21.89 s, pdfmake 23.70 s and Puppeteer 32.07 s; each reported 300/300 and zero errors. One run is not a variance or concurrency study. |
| 5 | Memory | Complete application plus child processes stay below the 1 GiB container limit; record trustworthy whole-container peak memory and investigate any target below 600 MiB. | **Not conclusively verified.** Each Docker run used a 1 GiB limit and completed. PDFKit/pdfmake cgroup peaks were lower than their Node RSS values, indicating an accounting/instrumentation inconsistency. Puppeteer recorded 599.38 MiB once. Do not rank memory or claim a validated <600 MiB pass. |

## Seven-claim fact-check

| Dimension | AI claim (reconstructed; not verbatim Gemini text) | Verification method | Verdict | Evidence source link/citation |
|---|---|---|---|---|
| Licence (L1) | All three libraries use permissive licences suitable for consideration in closed-source commercial software. | Checked npm package licence metadata and official project licence/repository information on 10 Dec 2026: PDFKit 0.21.0 and pdfmake 0.3.16 declare MIT; Puppeteer 26.0.0 declares Apache-2.0. This is a package-level check only, not a complete clearance of transitive dependencies, browser binaries, fonts or assets. | **Correct** | [PDFKit npm](https://www.npmjs.com/package/pdfkit) · [pdfmake npm](https://www.npmjs.com/package/pdfmake) · [Puppeteer npm](https://www.npmjs.com/package/puppeteer) · [PDFKit licence](https://github.com/foliojs/pdfkit/blob/master/LICENSE) · [pdfmake licence](https://github.com/bpampuch/pdfmake/blob/master/LICENSE) · [Puppeteer licence](https://github.com/puppeteer/puppeteer/blob/main/LICENSE) |
| Maintenance (L2) | One or more projects are abandoned or inactive. | Checked npm version/publication metadata and official GitHub releases on 10 Dec 2026. Recorded versions: PDFKit 0.21.0, pdfmake 0.3.16 and Puppeteer 26.1.0 (the benchmark lockfile uses Puppeteer 26.0.0). Recent releases demonstrate activity, not issue-response quality or guaranteed future support. | **Wrong** | [PDFKit releases](https://github.com/foliojs/pdfkit/releases) · [pdfmake releases](https://github.com/bpampuch/pdfmake/releases) · [Puppeteer releases](https://github.com/puppeteer/puppeteer/releases) |
| Bundle size (L3) | npm unpacked package size represents the full deployment footprint; Puppeteer is tiny because its wrapper package is small. | Compared npm package metadata on 10 Dec 2026: PDFKit ~4.83 MB, pdfmake ~12.11 MB, Puppeteer wrapper ~43 KB; puppeteer-core ~6.61 MB. These are package archive/unpacked figures, not the complete installed tree or deployed image. | **Wrong** | [PDFKit npm](https://www.npmjs.com/package/pdfkit) · [pdfmake npm](https://www.npmjs.com/package/pdfmake) · [Puppeteer npm](https://www.npmjs.com/package/puppeteer) |
| Server cost / installation (L5) | Puppeteer has no significant browser-install cost, or puppeteer and puppeteer-core behave the same during installation. | Read Puppeteer's official installation guide on 10 Dec 2026. The standard puppeteer package downloads a compatible Chrome for Testing browser (about 282 MB on Linux). puppeteer-core does not download/manage a browser and requires the operator to supply a compatible browser. No cloud bill or final production image-size comparison was measured. | **Wrong** | [Puppeteer installation guide](https://pptr.dev/guides/installation) · [Puppeteer configuration](https://pptr.dev/guides/configuration) |
| Indic text support | All three libraries reliably render all Gujarati and Hindi text, including complex conjuncts and vowel marks, by default. | Ran the brief-specific scripts with Noto Sans Gujarati and Noto Sans Devanagari. Samples: Gujarati “ક્ષમતા”, “જ્ઞાન”; Hindi “क्षत्रिय”, “प्रार्थना”. Generated one-page A4 PDFs were visually inspected in macOS Preview. No defect was observed in those four samples; this is not exhaustive shaping or native-speaker validation. PDFKit issue #1140 asks about Hindi support. | **Partly correct** | [PDFKit issue #1140](https://github.com/foliojs/pdfkit/issues/1140) · [PDFKit text and fonts](https://pdfkit.org/docs/text.html) · [Test scripts](https://github.com/Anshi-0/pdf-library-comparison/tree/main/scripts) · [Rendered-PDF screenshots](https://github.com/Anshi-0/pdf-library-comparison/tree/main/screenshots) |
| PDF generation speed | Puppeteer is as fast as or faster than dedicated PDF libraries for this invoice workload. | Compared one recorded Docker run: 300 sequential PDFs, zero reported errors per library. PDFKit 21.89 s (0.073 s/invoice), pdfmake 23.70 s (0.079 s/invoice), Puppeteer 32.07 s (0.107 s/invoice). All beat 600 s. Single-run results; no repeated-run variance or concurrency test. | **Wrong** | [Benchmark scripts](https://github.com/Anshi-0/pdf-library-comparison/tree/main/scripts) · [Benchmark output directory](https://github.com/Anshi-0/pdf-library-comparison/tree/main/outputs/benchmarks) |
| API complexity (L7) | HTML/CSS-based Puppeteer is necessarily the simplest API for invoice generation. | Compared official API documentation and the minimal project generators. PDFKit is imperative drawing; pdfmake uses declarative document definitions and tables; Puppeteer requires browser/page lifecycle plus HTML/CSS and Page.pdf(). No controlled developer-time or feature-equivalent usability study was run. | **Not verifiable** | [PDFKit getting started](https://pdfkit.org/docs/getting_started.html) · [pdfmake documentation](https://pdfmake.github.io/docs/0.1/) · [Puppeteer Page.pdf API](https://pptr.dev/api/puppeteer.page.pdf) |

## Practical implementation and test evidence

Three Node.js scripts use the libraries' actual APIs and local Noto font files:

- [PDFKit test script](https://github.com/Anshi-0/pdf-library-comparison/blob/main/scripts/brief-test-pdfkit.js) → [PDF output](https://github.com/Anshi-0/pdf-library-comparison/blob/main/outputs/brief-test-pdfkit.pdf) → [screenshot](https://github.com/Anshi-0/pdf-library-comparison/blob/main/screenshots/brief-pdfkit.png)
- [pdfmake test script](https://github.com/Anshi-0/pdf-library-comparison/blob/main/scripts/brief-test-pdfmake.js) → [PDF output](https://github.com/Anshi-0/pdf-library-comparison/blob/main/outputs/brief-test-pdfmake.pdf) → [screenshot](https://github.com/Anshi-0/pdf-library-comparison/blob/main/screenshots/brief-pdfmake.png)
- [Puppeteer test script](https://github.com/Anshi-0/pdf-library-comparison/blob/main/scripts/brief-test-puppeteer.js) → [PDF output](https://github.com/Anshi-0/pdf-library-comparison/blob/main/outputs/brief-test-puppeteer.pdf) → [screenshot](https://github.com/Anshi-0/pdf-library-comparison/blob/main/screenshots/brief-puppeteer.png)

The scripts check that both font files exist. The Puppeteer script also checks that the browser reports both local fonts loaded before generating the PDF. The three sample outputs were reported as one-page A4 documents with three data rows. The Copilot-assisted scripts were reviewed and run; two screenshots of Copilot Chat are recorded in the screenshots directory. The project README documents the Docker commands and benchmark scripts. Raw benchmark JSON and cgroup captures are located in the [benchmark output directory](https://github.com/Anshi-0/pdf-library-comparison/tree/main/outputs/benchmarks).

**Memory interpretation:** Node RSS excludes separate Chrome process memory. In the recorded run, Node peak RSS was 104.64 MB (PDFKit), 107.45 MB (pdfmake) and 118.68 MB (Puppeteer). Recorded cgroup peaks were 75.83 MiB, 71.97 MiB and 599.38 MiB respectively. The first two cgroup values being lower than their Node RSS values is inconsistent. The 1 GiB container completed, but these numbers do not support a reliable cross-library memory ranking. Puppeteer's cgroup result is a single measurement and needs repetition.

## Recommendation and decision

For a next-stage implementation spike, pdfmake is a **provisional functional fit** because its declarative document definition supports structured tables, images, fonts and QR codes. Its measured time (23.70 s) was close to PDFKit (21.89 s). PDFKit is a strong alternative where imperative layout control and the fastest observed run matter; Puppeteer is justified when the invoice already exists as HTML/CSS and the team accepts browser installation and process overhead. pdfmake is based on PDFKit, so the first two are not wholly independent rendering stacks.

This is **not production approval**. Before selection, rerun on Node 20 or revise the runtime requirement, verify real logo/QR/INR invoice content, repeat benchmarks, repair and validate memory instrumentation, test representative Indic conjuncts with a Gujarati/Hindi reviewer, and audit all shipped dependency/browser/font licences.

## AI-use disclosure and audit trail

- **Gemini:** The assignment describes the starting comparison table as Gemini-generated. The original prompt and verbatim output are not retained in the accessible project materials. Therefore, this brief reconstructs the seven candidate claims from the required dimensions and does not attribute the wording to Gemini.
- **GitHub Copilot Chat:** Assisted with the three brief-specific Node scripts. The code was reviewed, executed, and the generated PDFs were visually inspected. Genuine Copilot conversation screenshots are recorded in the repository screenshots folder. The scripts and output files are linked above.
- **Claude:** Critiqued a draft brief for unsupported claims and weaknesses in memory interpretation, package-size comparisons, maintenance evidence, Indic rendering, benchmark interpretation and citations. The critique was used to qualify claims and identify remaining gaps; it did not run the tests.
- **Independent human/project checks:** npm metadata, official documentation and release pages were consulted; scripts were run; PDFs were opened in Preview; benchmark JSON and cgroup records were examined. AI output was not treated as evidence by itself.
- **Chronology limitation:** The five acceptance criteria were formalised retrospectively after initial exploration. The project therefore does not claim that they were fixed before any library review.

## Source and evidence index

- [Public project repository](https://github.com/Anshi-0/pdf-library-comparison)
- [README and reproducible commands](https://github.com/Anshi-0/pdf-library-comparison/blob/main/README.md)
- [Research scripts](https://github.com/Anshi-0/pdf-library-comparison/tree/main/scripts)
- [Benchmark reports and memory captures](https://github.com/Anshi-0/pdf-library-comparison/tree/main/outputs/benchmarks)
- [PDFs and screenshots](https://github.com/Anshi-0/pdf-library-comparison/tree/main/outputs) · [screenshots](https://github.com/Anshi-0/pdf-library-comparison/tree/main/screenshots)

**Evidence status:** This brief distinguishes verified results, limited visual observations and unverified requirements. It does not claim Node 20 compatibility, exhaustive Indic support, validated <600 MiB memory, or production logo/QR acceptance.
