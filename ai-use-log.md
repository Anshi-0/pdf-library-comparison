# AI use and human verification log

**Project:** PDFKit vs pdfmake vs Puppeteer for Surat invoicing  
**Evidence review date:** 10 December 2026

## 1. Gemini — initial comparison claims

The assignment describes the founder's initial seven-row comparison table as Gemini-generated. The original prompt and verbatim Gemini response were not present in the repository materials available for this revision. We therefore do not claim to have re-run or independently reproduced the exact Gemini conversation. The seven claims in `submission/research-brief-submission.md` are reconstructed from the required dimensions and clearly labelled as reconstructed candidate claims. The fact-check log evaluates each candidate claim against primary sources or recorded tests.

## 2. GitHub Copilot Chat — minimal Node.js scripts

**Purpose:** Generate a minimal PDF per library using real library APIs, the four sample Indic strings, and a three-row table.

**Scripts:**
- [PDFKit script](scripts/brief-test-pdfkit.js)
- [pdfmake script](scripts/brief-test-pdfmake.js)
- [Puppeteer script](scripts/brief-test-puppeteer.js)

**What the scripts do and what was checked during review:**
- PDFKit: creates a PDFDocument, registers/uses the local Gujarati and Devanagari TTF paths for row text, pipes to a file stream, and awaits the stream's `finish` event before reporting completion.
- pdfmake: registers the two local fonts with `addFonts`, constructs a document definition with a header and three data rows, and awaits `createPdf(...).write(...)`.
- Puppeteer: embeds the local TTF files as data URLs in CSS, waits for both fonts to load using the browser FontFaceSet API, and generates A4 output using `page.pdf()`; browser closure is in a `finally` block.

The code was reviewed for correct API shape, output completion, local font existence and asynchronous completion before the PDFs were inspected. The repository records that two genuine screenshots of the Copilot Chat exchange were saved in `screenshots/`. The current evidence bundle does not preserve a line-by-line Copilot transcript or a separate patch log that proves which code lines were first suggested by Copilot versus manually changed. Do not infer a specific Copilot-authored fix from the final scripts alone.

**Execution evidence:** The project records that all three scripts ran and generated one-page A4 PDFs with exactly three invoice data rows and the four sample strings: Gujarati `ક્ષમતા`, `જ્ઞાન`; Hindi `क्षत्रिय`, `प्रार्थना`. Visual checks were performed in macOS Preview. This does not establish perfect Indic shaping.

- [PDFKit output](outputs/brief-test-pdfkit.pdf) · [screenshot](screenshots/brief-pdfkit.png)
- [pdfmake output](outputs/brief-test-pdfmake.pdf) · [screenshot](screenshots/brief-pdfmake.png)
- [Puppeteer output](outputs/brief-test-puppeteer.pdf) · [screenshot](screenshots/brief-puppeteer.png)

**Not performed / not evidenced:** no dedicated screenshot compares browser text with PDFKit/pdfmake output side by side; no broken-conjunct/matra corpus screenshot; no native-speaker review. These are listed as remaining validation work rather than claimed complete.

## 3. Claude — independent critique and revisions

Claude was asked to critique the draft for technical accuracy, claim verdicts, source quality, fair comparison, memory interpretation, package-size interpretation, Indic-language limitations and recommendation logic.

**Issues raised and changes reflected in the revised deliverables:**
1. Memory claims were overconfident. Revised brief and memo distinguish Node RSS from cgroup whole-container readings and remove unsupported memory rankings.
2. npm wrapper size was being treated as deployment size. Revised documents distinguish package size from browser, OS library and dependency footprint.
3. Release activity was being treated as a maintenance guarantee. Revised verdicts say recent releases demonstrate activity, not quality of issue response or future support.
4. Indic-language support was too broadly stated. Revised claims describe the four-string visual spot check as limited and add targeted GitHub issue-search evidence with query limitations.
5. Benchmark comparisons were not sufficiently qualified. Revised documents identify the one sequential Docker run, Node 22.23.5, ARM64 architecture, lack of repeat/variance and lack of concurrency testing.
6. Citation and verdict quality needed improvement. The submission brief and fact-check log now include dated verification methods, primary-source links and the four required verdict labels.

Claude critiqued the draft; it did not run the Node scripts, inspect the local PDFs or independently reproduce benchmark measurements. The original Claude conversation is retained in the user's assessment/conversation records, not exported as a transcript file in this repository.

## 4. Independent verification by the project author

The project records independent checks of npm metadata, official GitHub manifests/releases/issues, Puppeteer installation documentation, script execution, generated PDF outputs, visual previews, benchmark JSON and Docker cgroup captures. A dated supplement records targeted L3 issue searches, L7 direct dependency lists, Node engine declarations and Puppeteer/puppeteer-core installation differences:

- [Dated L3/L5/L7 verification addendum](submission/verification-addendum-L3-L5-L7.md)
- [Seven-claim fact-check log](fact-check-log.md)
- [Research brief](submission/research-brief-submission.md)
- [Recommendation memo and Claude critique changes](recommendation-memo.md)

## 5. Research integrity and chronology

- The original Gemini table was unavailable; candidate claims are reconstructed, not verbatim.
- The five pass/fail criteria were formalised retrospectively after initial exploration, not before library review.
- The recorded Docker tests used Node 22.23.5 on ARM64 Linux; Node 20 and production x86 were not tested.
- Memory instrumentation is inconsistent for PDFKit/pdfmake; no comparative memory pass is claimed.
- The four-string visual check is not exhaustive Indic shaping validation.
- No AI-generated claim was treated as evidence without a source or a recorded test.


## 6. 16 December 2026 — expanded test corpus and automated validation

A shared, explicitly authored corpus was added at `scripts/indic-corpus.js` with eight Gujarati and eight Devanagari samples. The existing three generators were edited to retain three invoice data rows while grouping the expanded language samples into the first two rows and adding a Latin/INR/GST-format third row. A PDF structural validator and a GitHub Actions workflow were added to generate PDFs, check their PDF header/page count, render first-page PNGs and upload PDFs/screenshots for both Node 24 and Node 26.

These are engineering changes made during this revision; they are not represented as Copilot-generated or Claude-reviewed. CI execution is now confirmed successful in run [49799811821](https://github.com/Anshi-0/pdf-library-comparison/actions/runs/49799811821) on both Node 24 and Node 26. The user reviewed the generated Gujarati/Hindi output and confirmed the text is correct. This is recorded as user visual confirmation, not third-party linguistic certification. The new corpus is finite and not exhaustive.


## 8. User confirmation and final rerun — 16 December 2026

After being asked to arrange a fluent Gujarati/Hindi reviewer, the user confirmed: “yes they are correct.” We record this as the user's visual confirmation of the generated Indic text. Do not represent it as an independent external review or formal linguistic sign-off. The corrected CI run 49799811821 completed successfully on Node 24 and Node 26; both jobs generated all three PDFs, passed structural validation, rendered screenshots and uploaded the artifact bundles.


## Node 20 compatibility correction — 17 December 2026

The founder explicitly retained Node 20. package.json and package-lock.json now pin Puppeteer and puppeteer-core 24.43.1, PDFKit 0.21.0, pdfmake 0.3.16 and qrcode 1.5.4; project minimum is >=20.19.0. The exact lockfile shows pdfmake and @noble/ciphers/@noble/hashes require Node >=20.19.0; Puppeteer 24.43.1 declares >=18. The initial CI attempt failed during npm install, before scripts ran. We corrected the workflow to use npm ci with the committed lockfile and test all three generators, including Puppeteer browser launch. No Node 20 pass is claimed until a subsequent run succeeds.
