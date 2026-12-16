# Research brief: PDFKit vs pdfmake vs Puppeteer for a Surat invoicing app

**Initial evidence checked:** 10 December 2026 · **Supplemental test/maintenance design:** 16 December 2026 · **Original target:** Node.js 20 (proposed runtime change pending founder approval), 1 GiB RAM, 300 invoices in 10 minutes  
**Application:** Closed-source invoicing software for Surat businesses; Gujarati/Hindi, A4 invoices, item tables, logo, QR code and INR currency display.

## Evidence pack\n\nThe [submission evidence index](DELIVERABLES.md) provides direct links to the three source scripts, generated PDFs, screenshots, Noto font files, benchmark records, fact-check log and AI-use log. The source scripts have since been expanded to a shared 16-sample Indic corpus while retaining three invoice data rows. New outputs are not yet verified; inspect the CI artifacts before treating this expanded test as run evidence.\n\n## Scope and claim provenance

The assignment identifies the starting comparison as Gemini-generated, but the original Gemini prompt/table was not preserved in the accessible project files. The seven AI claims below are therefore reconstructed from the required comparison dimensions—not quoted or attributed verbatim to Gemini. Verdicts apply to the claim as written. Each check is dated 10 December 2026.

## Five pass/fail acceptance criteria

These criteria convert the founder's requirements into testable gates. **They were formalised after initial exploration, not before it**; the project does not claim preregistration.

| # | Pass condition | Evidence and status |
|---|---|---|
| 1. Runtime | All libraries install and run on the approved supported Node.js LTS version; original Node 20 target is explicitly resolved with the founder. | **Not demonstrated on the original Node 20 target.** Historical Docker tests used Node 22.23.5. Current lock uses Puppeteer 26.0.0 (Node >=22.12.0). Proposed app runtime is Node >=24; CI for Node 24/26 is configured but has not yet supplied a successful run. |
| 2. Indic text | Gujarati and Devanagari strings, including conjuncts/matras, render correctly with embedded Noto fonts. | **Partial.** Historical four-string visual check only. An expanded 16-sample corpus has been authored; its generated outputs and native-speaker review remain pending. |
| 3. Invoice fidelity | A4, three-row table, actual logo, QR code and INR formatting are correct in each PDF. | **Partial.** Brief scripts verify A4 and three rows; they do not prove production logo/QR/INR acceptance. |
| 4. Throughput | 300 PDFs complete within 600 seconds with zero errors. | **Pass in one sequential Docker run:** PDFKit 21.89 s; pdfmake 23.70 s; Puppeteer 32.07 s; 300/300 each. |
| 5. Memory | Whole application and child processes stay below 1 GiB; a sub-600 MiB target is measured reliably. | **Not conclusively verified.** 1 GiB containers completed, but PDFKit/pdfmake cgroup readings were lower than Node RSS. Puppeteer cgroup peak was 599.38 MiB in one run only. |

## Seven-claim fact-check table

| Dimension | AI claim (reconstructed) | Verification method (10 Dec 2026) | Verdict | Evidence |
|---|---|---|---|---|
| Licence | All three packages use permissive licences. | Read npm metadata and official licence files: PDFKit 0.21.0 MIT; pdfmake 0.3.16 MIT; Puppeteer 26.0.0 Apache-2.0. Package-level check only; not full transitive/browser/font clearance. | **Correct** | [PDFKit](https://github.com/foliojs/pdfkit/blob/master/LICENSE) · [pdfmake](https://github.com/bpampuch/pdfmake/blob/master/LICENSE) · [Puppeteer](https://github.com/puppeteer/puppeteer/blob/main/LICENSE) |
| Maintenance | One or more projects are abandoned. | Checked npm versions and official GitHub release pages: PDFKit 0.21.0, pdfmake 0.3.16, Puppeteer 26.1.0 (benchmark lock uses 26.0.0). Releases indicate activity, not support quality. | **Wrong** | [PDFKit releases](https://github.com/foliojs/pdfkit/releases) · [pdfmake releases](https://github.com/bpampuch/pdfmake/releases) · [Puppeteer releases](https://github.com/puppeteer/puppeteer/releases) |
| Package size | npm unpacked size represents full deployment footprint; Puppeteer is tiny. | Compared npm metadata: PDFKit ~4.83 MB, pdfmake ~12.11 MB, Puppeteer wrapper ~43 KB; puppeteer-core ~6.61 MB. Browser, OS libraries and full dependency tree are excluded. | **Wrong** | [PDFKit npm](https://www.npmjs.com/package/pdfkit) · [pdfmake npm](https://www.npmjs.com/package/pdfmake) · [Puppeteer npm](https://www.npmjs.com/package/puppeteer) |
| Server cost / L5 | Puppeteer does not add browser-install cost; puppeteer-core behaves the same. | Official install guide says `puppeteer` downloads Chrome for Testing (~282 MB Linux); `puppeteer-core` does not manage/download a browser. No cloud bill or production image-size test was run. | **Wrong** | [Puppeteer installation](https://pptr.dev/guides/installation) · [Configuration](https://pptr.dev/guides/configuration) |
| Indic support / L3 | All three reliably render all Gujarati/Hindi conjuncts by default. | Noto fonts used for “ક્ષમતા”, “જ્ઞાન”, “क्षत्रिय”, “प्रार्थना”; PDFs opened in Preview. No defects seen in four samples. GitHub issue searches: PDFKit 0 Gujarati/2 Hindi-Devanagari matches; pdfmake 1/5; Puppeteer 1/3. Search counts are not proof of current defects or support. | **Partly correct** | [PDFKit #1140](https://github.com/foliojs/pdfkit/issues/1140) · [pdfmake #643](https://github.com/bpampuch/pdfmake/issues/643), [#2804](https://github.com/bpampuch/pdfmake/issues/2804) · [Puppeteer #3668](https://github.com/puppeteer/puppeteer/issues/3668) |
| Speed | Puppeteer is as fast as or faster than dedicated PDF libraries. | One Docker run, 300 sequential PDFs, zero errors: PDFKit 21.89 s; pdfmake 23.70 s; Puppeteer 32.07 s. No repeats or concurrency test. | **Wrong** | [Benchmark scripts](https://github.com/Anshi-0/pdf-library-comparison/tree/main/scripts) · [Raw reports](https://github.com/Anshi-0/pdf-library-comparison/tree/main/outputs/benchmarks) |
| API complexity / L7 | Puppeteer is necessarily the simplest API. | Compared imperative PDFKit, declarative pdfmake and browser/page-based Puppeteer APIs. No controlled developer-time study. Also read direct dependencies: PDFKit 6, pdfmake 5 (includes PDFKit), Puppeteer 6; this is not a transitive SBOM/security scan. | **Not verifiable** | [PDFKit manifest](https://github.com/foliojs/pdfkit/blob/master/package.json) · [pdfmake manifest](https://github.com/bpampuch/pdfmake/blob/master/package.json) · [Puppeteer manifest](https://github.com/puppeteer/puppeteer/blob/main/packages/puppeteer/package.json) |

## Results, limitations and recommendation

The three [Copilot-assisted Node scripts](https://github.com/Anshi-0/pdf-library-comparison/tree/main/scripts) used the actual APIs and local Noto Gujarati/Devanagari fonts. Each generated a one-page A4 PDF with three data rows; [PDFs and screenshots](https://github.com/Anshi-0/pdf-library-comparison/tree/main/screenshots) are in the repository. These are visual spot checks, not a browser-versus-PDF linguistic comparison or broken-conjunct test. Node RSS excludes Chrome. Cgroup peaks (PDFKit 75.83 MiB; pdfmake 71.97 MiB; Puppeteer 599.38 MiB) are not trustworthy for ranking because two conflict with Node RSS. The benchmark ran on ARM64 Linux/Node 22, not production x86/Node 20; sequential results do not prove concurrent capacity.

**Provisional next-step choice: pdfmake** for declarative tables, images, fonts and documented QR support; its 23.70 s result was close to PDFKit's 21.89 s. PDFKit remains the fastest measured alternative. Puppeteer fits existing HTML/CSS templates but brings browser deployment overhead. No production approval until Node 20, real logo/QR/INR, complex Indic shaping, repeated/concurrent tests and a valid memory measurement pass.

## AI-use disclosure

The original Gemini table was unavailable; candidate claims are reconstructed. GitHub Copilot Chat assisted the three scripts; code was reviewed, run and visually inspected (two genuine Copilot-chat screenshots are in the repository). Claude critiqued the draft for memory, package-size, maintenance, Indic, benchmark and citation weaknesses; the findings were used to qualify claims. Claude did not run tests. See [AI-use log](../ai-use-log.md), [dated L3/L5/L7 addendum](verification-addendum-L3-L5-L7.md), [fact-check log](../fact-check-log.md) and [recommendation memo](../recommendation-memo.md).

**Word count:** approximately 850 words excluding tables' linked source URLs and this note.