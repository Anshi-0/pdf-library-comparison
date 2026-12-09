# Fact-Check Log: PDF Library Comparison

## 1. Purpose

This log verifies AI-generated claims about PDFKit, pdfmake, and Puppeteer for a Node.js invoicing application. Evidence is collected from official documentation, GitHub repositories, and practical testing.

## 2. Fact-check table

| AI claim | Verification method | Verdict | Evidence source |
|---|---|---|---|
| PDFKit uses the MIT licence | Checked the official GitHub repository's LICENSE file | Verified | https://github.com/foliojs/pdfkit |
| pdfmake uses the GPL-3.0 licence | Checked the official GitHub repository's LICENSE file; it identifies MIT | False | https://github.com/bpampuch/pdfmake |
| Puppeteer uses the Apache-2.0 licence | Checked the official GitHub repository's LICENSE file | Verified | https://github.com/puppeteer/puppeteer |
| PDFKit has been unmaintained since 2019 | Checked official GitHub releases; found v0.21.0, published approximately three weeks before checking | False | https://github.com/foliojs/pdfkit/releases |
| pdfmake is actively maintained | Checked official GitHub releases; found v0.3.16, published approximately four days before checking | Verified | https://github.com/bpampuch/pdfmake/releases |
| Puppeteer is actively maintained | Checked official GitHub releases; found recent releases, including v26.0.0 | Verified | https://github.com/puppeteer/puppeteer/releases |
| pdfmake is built on PDFKit | Checked the official pdfmake README, which describes it as based on PDFKit | Verified | https://github.com/bpampuch/pdfmake |
| Puppeteer does not download a browser during installation | Checked official installation documentation; standard Puppeteer automatically downloads a compatible Chrome browser | False | https://pptr.dev/guides/installation |
| PDFKit supports custom fonts for Gujarati and Hindi | Checked documentation; PDFKit supports TTF, OTF and other font formats. Correct Indic shaping is not yet established | Partially true | https://pdfkit.org/docs/getting_started.html |
| pdfmake supports custom TTF fonts | Checked official font documentation and font-family configuration | Verified | https://pdfmake.github.io/docs/0.1/fonts-and-styles/ |
| Puppeteer generates PDFs using browser rendering | Checked official Page.pdf() API documentation | Verified | https://pptr.dev/api/puppeteer.page.pdf |
| All three libraries render Gujarati and Hindi correctly by default | Requires generating and visually inspecting sample PDFs with Gujarati and Hindi text | Pending | Practical PDF tests required |
| All three libraries can handle 300 invoices within 10 minutes | Requires comparable performance benchmarks measuring time, memory and errors | Pending | Practical benchmark required |
| PDFKit has low memory usage | Requires measuring peak memory during invoice generation | Pending | Practical benchmark required |
| pdfmake has low memory usage | Requires measuring peak memory during invoice generation | Pending | Practical benchmark required |
| Puppeteer uses approximately 30 MB per page | Requires measuring actual browser and process memory during testing | Pending | Practical benchmark required |

## 3. Verdict definitions

- **Verified:** Reliable evidence supports the claim.
- **False:** Reliable evidence contradicts the claim.
- **Partially true:** The claim is supported only under certain conditions or needs qualification.
- **Unverified:** Available evidence is insufficient.
- **Pending:** Practical testing or further research is still required.

## 4. Key findings

1. The AI incorrectly identified pdfmake's licence as GPL-3.0. The official repository identifies MIT.
2. The claim that PDFKit has been unmaintained since 2019 is contradicted by its recent release history.
3. pdfmake is based on PDFKit, so the two libraries share an underlying PDF-generation dependency.
4. Standard Puppeteer downloads a compatible Chrome browser during installation. This has implications for installation size and system resources.
5. PDFKit and pdfmake support custom fonts, but custom font support alone does not prove correct Gujarati and Hindi text shaping.
6. Puppeteer uses browser rendering to generate PDFs through its Page.pdf() API.

## 5. Remaining verification work

The following tasks must be completed before making a final library recommendation:

- Generate equivalent sample invoices using all three libraries.
- Test Gujarati and Hindi text, including conjuncts and vowel marks.
- Verify table, logo and QR code rendering.
- Measure execution time and peak memory.
- Test the target workload of 300 invoices within 10 minutes.
- Compare output file sizes and generation errors.
- Inspect the generated PDFs visually.

## 6. Research limitations

Release dates and versions are recorded as observed during the research session and should be checked again before final submission. Documentation-based findings do not replace practical performance and rendering tests.

The final recommendation will be based on verified evidence and reproducible tests, not solely on AI-generated claims.

## Practical Test 1: PDFKit

- PDF generated successfully: Yes
- Gujarati company name: Readable
- Gujarati amount label: Spacing issue observed
- Hindi company name: Readable
- Hindi amount label: Vowel-mark positioning issue observed
- Table: Rendered
- Logo: Rendered
- QR code: Rendered
- Performance benchmark: Not yet conducted

## Practical Test 2: pdfmake

- PDF generated successfully: Yes
- Gujarati company name: Readable
- Gujarati amount label: Visually readable
- Hindi company name: Readable
- Hindi amount label: Visually readable
- Table: Rendered
- Logo: Rendered (text-based logo)
- QR code: Rendered
- Performance benchmark: Not yet conducted
- Notes: Visual inspection showed readable Indic text. Further testing with more complex conjuncts and larger invoice batches is required.

## Practical Test 3: Puppeteer

- PDF generated successfully: Yes
- Gujarati company name: Readable
- Gujarati amount label: Readable
- Hindi company name: Readable
- Hindi amount label: Visually readable
- Table: Rendered
- Logo: Rendered
- QR code: Rendered
- Chrome browser: Required separate installation after initial launch failure
- Performance benchmark: Not yet conducted
- Notes: Chrome was installed using the Puppeteer browser installation command. Visual inspection showed readable Gujarati and Hindi text.

## Performance Benchmark 1: PDFKit

- Invoices requested: 300
- Invoices generated: 300
- Errors: 0
- Total generation time: 15.32 seconds
- Average time per invoice: 0.0511 seconds
- Total PDF output size: 2.88 MB
- Baseline Node.js RSS: 57.95 MB
- Peak Node.js RSS: 199.98 MB
- Target completion time: 600 seconds
- Target achieved: Yes
- Result: Passed

## Performance Benchmark — pdfmake

- Invoices requested: 300
- Invoices generated: 300
- Errors: 0
- Total generation time: 17.59 seconds
- Average generation time: 0.0586 seconds per invoice
- Total PDF output size: 3.87 MB
- Baseline Node RSS: 59.81 MB
- Peak Node RSS: 212.69 MB
- Target: 300 invoices within 600 seconds
- Result: Passed
- Benchmark report: outputs/benchmarks/pdfmake/benchmark-report.json

Notes:
- pdfmake generated all 300 invoices successfully.
- URL access policy and local access policy warnings appeared.
- These warnings did not prevent successful PDF generation.
- Memory figures measure Node process RSS, not total system or application memory.

## Performance Benchmark — Puppeteer

- Invoices requested: 300
- Invoices generated: 300
- Errors: 0
- Total generation time: 36.90 seconds
- Average generation time: 0.123 seconds per invoice
- Total PDF output size: 26.58 MB
- Baseline Node RSS: 83.55 MB
- Peak Node RSS: 117.75 MB
- Target: 300 invoices within 600 seconds
- Result: Passed
- Benchmark report: outputs/benchmarks/puppeteer/benchmark-report.json

Notes:
- Puppeteer generated all 300 invoices successfully.
- Puppeteer uses a separate Chrome process.
- RSS measurements cover the Node process only and do not include Chrome's memory.
- Total application memory usage must be measured separately before making a production memory-limit decision.

## Visual PDF Quality Evaluation

All three libraries were visually checked using their generated sample invoices.

| Quality check | PDFKit | pdfmake | Puppeteer |
|---|---|---|---|
| Gujarati text readability | Pass | Pass | Pass |
| Hindi text readability | Pass | Pass | Pass |
| Table alignment | Pass | Pass | Pass |
| Logo visibility and position | Pass | Pass | Pass |
| QR code visibility | Pass | Pass | Pass |

Notes:
- All three generated sample invoices were visually inspected.
- Gujarati and Hindi text appeared readable.
- Tables, logos, and QR codes appeared correctly positioned.
- This is a practical sample test, not exhaustive testing of all Indic conjuncts, glyph combinations, or font edge cases.

## Server Memory Requirement

- Required server memory limit: 1 GB total.
- The limit applies to the complete application and its child processes.
- Node.js RSS alone is not sufficient to verify compliance.
- Puppeteer's Chrome process must be included in memory measurements.
- Current benchmark results do not conclusively prove compliance with the 1 GB limit.
- A full process-tree memory test on a representative server environment is still required.


## Final Docker 1 GB Memory Benchmark

Environment:
- Docker Linux container, ARM64
- Node.js v22.23.5
- Memory limit: 1 GB (1073741824 bytes)
- Memory and swap limit: 1 GB
- 300 invoices generated sequentially per test
- Whole-container peak measured using cgroup v2 memory.peak

| Metric | PDFKit | pdfmake | Puppeteer |
|---|---:|---:|---:|
| Invoices generated | 300 | 300 | 300 |
| Errors | 0 | 0 | 0 |
| Generation time | 22.12 s | 24.08 s | 32.75 s |
| Total PDF size | 2.88 MB | 3.87 MB | 17.63 MB |
| Node.js peak RSS | 107.30 MB | 110.86 MB | 113.60 MB |
| Container peak memory | 67.60 MiB | 176.89 MiB | 743.05 MiB |
| 10-minute target | Pass | Pass | Pass |
| 1 GB container limit | Pass | Pass | Pass |

Conclusion:
All three libraries generated 300 invoices within the 10-minute target and stayed within the 1 GB container limit.

PDFKit was the strongest candidate in this benchmark because it had the shortest generation time, smallest total PDF size, and lowest measured container peak memory.

Puppeteer passed but used substantially more memory because Chrome runs as a separate browser process.

Limitations:
- Tests were performed on ARM64 Linux using Node.js 22.23.5.
- The earlier Mac benchmarks used Node.js 22.17.0.
- Tests used sequential invoice generation, not concurrent production traffic.
- Results do not establish memory usage for a complete production application under real-world load.
- Puppeteer was run with --no-sandbox for this isolated Docker benchmark; this should not be treated as a production security recommendation.
