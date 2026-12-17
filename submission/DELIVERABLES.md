# Submission evidence index

**Purpose:** One reviewer-facing entry point for the research brief, runnable tests, generated outputs, screenshots and verification records.  
**Evidence status:** Existing repository artefacts are linked below. A link means the file is present in this repository; it does not mean every production acceptance test has passed.

## 1. Main submission documents

- [Research brief — seven-row fact-check, five criteria and recommendation](research-brief-submission.md)
- [Recommendation memo — decision against the five criteria](recommendation-memo-submission.md)
- [L3/L5/L7 verification addendum](verification-addendum-L3-L5-L7.md)
- [Dated maintenance audit — releases, commits and open issue counts (16 Dec 2026)](maintenance-audit-2026-12-16.md)
- [Automated sample-PDF execution record — Node 24 and 26](sample-pdf-ci-evidence-2026-12-16.md)
- [Dated fact-check log](../fact-check-log.md)
- [AI-use log and model limitations](../ai-use-log.md)
- [Benchmark methodology, architecture matrix and concurrency plan](../docs/benchmark-methodology.md)
- [Cross-platform architecture validation — 17 Dec 2026](architecture-validation-2026-12-17.md)

## 2. Three brief-test scripts (source code)

These are the three minimal generators for the assignment's four Indic sample strings and three-row invoice table:

- [PDFKit — scripts/brief-test-pdfkit.js](../scripts/brief-test-pdfkit.js)
- [pdfmake — scripts/brief-test-pdfmake.js](../scripts/brief-test-pdfmake.js)
- [Puppeteer — scripts/brief-test-puppeteer.js](../scripts/brief-test-puppeteer.js)

Related 300-invoice benchmark scripts:
- [PDFKit benchmark](../scripts/benchmark-pdfkit.js)
- [pdfmake benchmark](../scripts/benchmark-pdfmake.js)
- [Puppeteer benchmark](../scripts/benchmark-puppeteer.js)
- [Output audit utility](../scripts/audit-benchmark-outputs.js)
- [Docker benchmark runner](../scripts/run-docker-benchmarks.sh)
- [Concurrent multi-process benchmark harness](../scripts/run-concurrency-benchmarks.js)

## 3. Latest generated PDFs and screenshots (CI artifacts)\n\nThe expanded corpus was generated successfully on Node 24 and Node 26. Download the actual six-file bundles (three PDFs and three first-page PNGs each): [Node 24 artifact](https://github.com/Anshi-0/pdf-library-comparison/actions/runs/49799034578/artifacts/17000605324) · [Node 26 artifact](https://github.com/Anshi-0/pdf-library-comparison/actions/runs/49799034578/artifacts/17001075415). The CI run and limits are documented in [sample-PDF CI evidence](sample-pdf-ci-evidence-2026-12-16.md).\n\n## 4. Previously committed generated PDFs

- [PDFKit sample PDF](../outputs/brief-test-pdfkit.pdf)
- [pdfmake sample PDF](../outputs/brief-test-pdfmake.pdf)
- [Puppeteer sample PDF](../outputs/brief-test-puppeteer.pdf)

Each brief-test script is documented as generating a one-page A4 PDF with three data rows. The test strings are Gujarati **ક્ષમતા**, **જ્ઞાન**, and Hindi **क्षत्रिय**, **प्रार्थना**. These four strings are a limited spot-check, not a comprehensive Indic shaping corpus.

## 5. Screenshots of rendered output and AI assistance

**Brief-test PDF screenshots (captured from the generated PDFs):**
- [PDFKit brief-test screenshot](../screenshots/brief-pdfkit.png)
- [pdfmake brief-test screenshot](../screenshots/brief-pdfmake.png)
- [Puppeteer brief-test screenshot](../screenshots/brief-puppeteer.png)

**Additional Indic/invoice screenshots already in the repository:**
- [PDFKit Indic screenshot](../screenshots/indic-pdfkit.png)
- [pdfmake Indic screenshot](../screenshots/indic-pdfmake.png)
- [Puppeteer Indic screenshot](../screenshots/indic-puppeteer.png)
- [PDFKit invoice screenshot](../screenshots/pdfkit-invoice.png)
- [pdfmake invoice screenshot](../screenshots/pdfmake-invoice.png)
- [Puppeteer invoice screenshot](../screenshots/puppeteer-invoice.png)

**Copilot Chat evidence:**
- [Copilot prompt screenshot](../screenshots/copilot-prompt.png)
- [Copilot response screenshot](../screenshots/copilot-response.png)

See [screenshots README](../screenshots/README.md) for the evidence description and limitations. Do not infer that these screenshots prove native-speaker approval or exhaustive conjunct correctness.

## 6. Fonts and font licences

- [Noto Sans Gujarati TTF](../fonts/NotoSansGujarati.ttf) · [OFL notice](../fonts/NotoSansGujarati-OFL.txt)
- [Noto Sans Devanagari TTF](../fonts/NotoSansDevanagari.ttf) · [OFL notice](../fonts/NotoSansDevanagari-OFL.txt)

## 7. Benchmark records

- [Current Docker benchmark reports and cgroup captures](../outputs/benchmarks/)
- [Historical benchmark records](../outputs/historical-results/)
- [Archived extra runs](../outputs/extra-run-archive/)

The current brief quotes the 21.89 s / 23.70 s / 32.07 s run. Do not mix these with the historical 22.12 s / 24.08 s / 32.75 s run or the older 176.81/176.89 MiB memory note. The older discrepancy is not resolved by selecting one number; see the research brief and fact-check log.

## 8. How to reproduce

From the repository root, with the documented Node/npm and browser dependencies installed:

```bash
npm ci
npm run sample:pdfkit
npm run sample:pdfmake
npm run sample:puppeteer
# Generate and structurally validate all three PDFs
npm run test:samples
```

Run the 300-invoice benchmarks and output audit:

```bash
npm run benchmark:pdfkit
npm run benchmark:pdfmake
npm run benchmark:puppeteer
npm run audit:outputs
```

The existing locked Puppeteer version requires Node >=22.12.0. The founder's target is Node 20; the current benchmark is therefore not evidence that all three libraries meet the target runtime. See the root README before reproducing.

## 9. What remains unproven

- The original Gemini table/prompt was not retained; the seven claims are explicitly reconstructed.
- Five acceptance criteria were formalised retrospectively, not preregistered.
- The expanded 16-sample Indic corpus was generated in CI and visually confirmed by the user. This is not independent third-party language certification or an exhaustive script corpus.
- The brief-test PDFs do not establish production GST invoice compliance, real logo/QR payload correctness or complete INR/tax rounding.
- No production x86_64 or concurrent-load benchmark has been completed. The project proposes Node 24/26 instead of the original EOL Node 20 requirement; founder approval of that change is still needed.
- PDFKit/pdfmake cgroup memory readings conflict with Node RSS; no comparative memory ranking is claimed.
- Direct dependency counts are not a transitive SBOM or security audit.


## 10. Corrected expanded Indic CI artifacts and user confirmation

- [Successful corrected run 49799811821](https://github.com/Anshi-0/pdf-library-comparison/actions/runs/49799811821) — Node 24 and 26 both passed.
- [Node 24 PDFs and screenshots](https://github.com/Anshi-0/pdf-library-comparison/actions/runs/49799811821/artifacts/17000061394)
- [Node 26 PDFs and screenshots](https://github.com/Anshi-0/pdf-library-comparison/actions/runs/49799811821/artifacts/16998972819)
- The user confirmed the Gujarati/Hindi text is correct. This is user visual confirmation and is not described as an independent external linguistic audit.


## 11. Cross-architecture and concurrent-load validation

- [Architecture workflow run — x86_64 and ARM64, Node 24](https://github.com/Anshi-0/pdf-library-comparison/actions/runs/50053734813) — both sample-generation jobs passed.
- [x86_64 sample outputs and runtime metadata](https://github.com/Anshi-0/pdf-library-comparison/actions/runs/50053734813/artifacts/17115509707)
- [ARM64 sample outputs and runtime metadata](https://github.com/Anshi-0/pdf-library-comparison/actions/runs/50053734813/artifacts/17117295214)
- [Concurrent 300-invoice benchmark workflow](https://github.com/Anshi-0/pdf-library-comparison/actions/workflows/concurrent-300-benchmark.yml) — configured for 300 invoices, worker counts 1/4/8 and three repeats per library. Do not treat the workload as passed until all matrix jobs finish and the reports are reviewed.
- [Benchmark methodology and memory caveats](../docs/benchmark-methodology.md)

The architecture run proves only sample-generation compatibility on both hosted architectures under Node 24. It is not an architecture performance comparison. The concurrency matrix uses hosted runners and is not a substitute for 1 GiB fresh-container memory validation.


## 12. Original Node 20 target and compatibility evidence

- [Node 20 compatibility workflow](../.github/workflows/node20-compatibility.yml) — uses Node 20.19.0, clean `npm ci`, engine check, three PDF generators and real Puppeteer browser launch.
- [Node 20 engine checker](../scripts/check-node20-compatibility.js)
- [Dependency licence metadata inventory](../scripts/audit-dependency-licenses.js) — run `npm run audit:licenses` after `npm ci` to create a JSON report under `outputs/audits/`.
- `package.json` and `package-lock.json` pin Puppeteer 24.43.1 / puppeteer-core 24.43.1; project minimum is Node >=20.19.0. pdfmake and the locked @noble packages also require >=20.19.0.
- Previous Node 20 workflow attempt failed during dependency installation; it did not reach PDF generation. The revised workflow is the acceptance test. Node 20 compatibility remains pending until a fresh run succeeds.
- Node 20 is end-of-life. It is retained for the founder's original assessment requirement, not recommended for new long-lived production deployment without explicit security acceptance and migration plan.
