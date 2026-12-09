# PDF Generation Library Comparison
## Research and Benchmark Report

**Project:** Node.js invoicing application  
**Research date:** 9 December 2026  
**Runtime:** Node.js 22.23.5 in Docker  
**Container architecture:** Linux ARM64  
**Container memory limit:** 1 GiB  
**Workload target:** Generate 300 invoices within 10 minutes

---

## 1. Executive summary

This project evaluates PDFKit, pdfmake, and Puppeteer as PDF-generation options for a Node.js invoicing application.

The evaluation considers:

- PDF generation speed.
- Memory consumption.
- Output file size.
- Gujarati and Hindi text rendering.
- A4 page layout and tables.
- QR-code and logo integration potential.
- Deployment and operational complexity.

All three libraries generated 300 invoices successfully in the tested Docker environment, with zero reported errors. Each completed the workload in substantially less than the 600-second target.

**Preliminary recommendation: PDFKit.**

PDFKit achieved the shortest generation time and smallest combined PDF output in the measured Docker workload. pdfmake is a strong alternative where declarative document definitions and built-in table and QR-code features are important. Puppeteer is attractive when the invoice is already designed as HTML and CSS, but its browser runtime introduces additional deployment and memory overhead.

This recommendation is specific to the tested workload and environment. It is not a claim that one library is universally superior.

## 2. Evaluation environment

| Item | Configuration |
|---|---|
| Host computer | Apple Silicon Mac |
| Host RAM | 8 GB |
| Host Node.js | v22.17.0 |
| Docker Node.js | v22.23.5 |
| Docker architecture | ARM64 |
| Docker memory limit | 1 GiB |
| Docker memory swap | 1 GiB |
| Required invoice count | 300 |
| Maximum allowed time | 600 seconds |
| PDF page size | A4 |
| Indic fonts | Noto Sans Gujarati and Noto Sans Devanagari |

The project uses locally stored font files rather than external font URLs.

## 3. Libraries evaluated

### 3.1 PDFKit

PDFKit is a JavaScript PDF-generation library for Node.js and browsers. It provides a programmatic, chainable API for creating PDF documents.

**Strengths**
- Direct programmatic control over document layout.
- Suitable for custom invoice layouts.
- Local font registration and embedding.
- Small output files in this benchmark.
- Fastest measured generation time.

**Limitations**
- Layout and table positioning require more manual work than a declarative document-definition approach.
- Complex layouts require additional application code.
- Indic shaping should be validated against the application's actual language content.

Official project: https://github.com/foliojs/pdfkit

License: MIT.

### 3.2 pdfmake

pdfmake is a JavaScript PDF-generation library for server-side and browser applications. It uses declarative document definitions.

**Strengths**
- Declarative document structure.
- Table and column support.
- Automatic line wrapping and page layout.
- Font embedding.
- QR-code support documented by the project.
- Convenient styling and reusable document definitions.

**Limitations**
- Its document-definition model may require learning and adaptation.
- Output files were larger than PDFKit's in this benchmark.
- The project emitted a warning about URL and local file access policies during setup; these policies should be configured deliberately in a production application.

Official project: https://github.com/bpampuch/pdfmake

License: MIT.

### 3.3 Puppeteer

Puppeteer provides a high-level API for controlling Chrome or other supported browsers. It can generate PDFs from HTML pages using browser rendering.

**Strengths**
- HTML and CSS-based invoice design.
- Browser text-rendering and layout capabilities.
- Suitable for teams already maintaining HTML invoice templates.
- Flexible support for logos, CSS styling, and complex visual layouts.

**Limitations**
- Requires a compatible browser installation.
- More deployment dependencies than a direct PDF-generation library.
- Browser process memory must be included in capacity planning.
- Larger PDF output and slower generation in this benchmark.

Official project: https://github.com/puppeteer/puppeteer

License: Apache-2.0.

## 4. Docker benchmark results

The following results are from the latest recorded Docker benchmark run, with a 1 GiB container memory limit.

| Metric | PDFKit | pdfmake | Puppeteer |
|---|---:|---:|---:|
| Invoices requested | 300 | 300 | 300 |
| Invoices generated | 300 | 300 | 300 |
| Errors | 0 | 0 | 0 |
| Elapsed time | 21.89 s | 23.70 s | 32.07 s |
| Average time per invoice | 0.073 s | 0.079 s | 0.107 s |
| Combined PDF output | 2.88 MB | 3.87 MB | 17.63 MB |
| Baseline Node.js RSS | 64.30 MB | 65.19 MB | 95.89 MB |
| Peak Node.js RSS | 104.64 MB | 107.45 MB | 118.68 MB |
| 600-second target | Pass | Pass | Pass |

**Important memory-measurement qualification**

Node.js RSS does not include memory used by separate processes such as Chrome.

The benchmark also recorded cgroup v2 whole-container peak values:

| Library | Recorded cgroup peak |
|---|---:|
| PDFKit | 75.83 MiB |
| pdfmake | 71.97 MiB |
| Puppeteer | 599.38 MiB |

The PDFKit and pdfmake cgroup peak values are lower than their reported Node.js peak RSS values. These measurements are inconsistent and should not be used to rank memory consumption until the recording method is investigated and validated. Puppeteer's cgroup value includes the browser process and is more useful for understanding its additional process overhead, but it should also be revalidated under repeated runs.

The 1 GiB Docker limit was applied to each benchmark run. All three workloads completed successfully.

## 5. Host benchmark results

Earlier host-side measurements on the Apple Silicon Mac were:

| Metric | PDFKit | pdfmake | Puppeteer |
|---|---:|---:|---:|
| Invoices generated | 300 | 300 | 300 |
| Errors | 0 | 0 | 0 |
| Elapsed time | 15.32 s | 17.59 s | 36.90 s |
| Combined PDF output | 2.88 MB | 3.87 MB | 26.58 MB |
| Baseline Node.js RSS | 57.95 MB | 59.81 MB | 83.55 MB |
| Peak Node.js RSS | 199.98 MB | 212.69 MB | 117.75 MB |

The host and Docker results should not be treated as identical environments. In particular, the Puppeteer output sizes differ between the recorded host and container runs.

## 6. Gujarati and Hindi rendering validation

The project generated equivalent one-page A4 invoice PDFs using all three libraries.

The test included these Gujarati strings:

- ક્ષમતા
- જ્ઞાન

And these Hindi strings:

- क्षत्रिय
- प्रार्थना

Each invoice contained exactly three data rows, with description, quantity, and amount columns.

Visual inspection was performed in macOS Preview. This was a visual spot check only; it is not formal linguistic validation and does not establish perfect Indic shaping.

### Brief-specific script run

All three brief-specific scripts ran successfully and generated one-page A4 PDFs, each with exactly three invoice data rows (excluding the header). The PDFs were visually inspected in macOS Preview.

| Script | Generated PDF | File size |
|---|---|---:|
| `scripts/brief-test-pdfkit.js` | `outputs/brief-test-pdfkit.pdf` | 5.9 KB |
| `scripts/brief-test-pdfmake.js` | `outputs/brief-test-pdfmake.pdf` | 8.3 KB |
| `scripts/brief-test-puppeteer.js` | `outputs/brief-test-puppeteer.pdf` | 62 KB |

This visual check does not constitute formal linguistic validation or confirm perfect Gujarati or Devanagari shaping.

### PDF output verification

| Library | Pages | Page dimensions | File size | Result |
|---|---:|---|---:|---|
| PDFKit | 1 | 595.28 × 841.89 pt | 6,044 bytes | Pass |
| pdfmake | 1 | 595.28 × 841.89 pt | 8,528 bytes | Pass |
| Puppeteer | 1 | 595.92 × 841.92 pt | 63,866 bytes | Pass |

All three outputs are effectively A4.

**Scope limitation:** This test validates four selected strings, not every possible Gujarati or Devanagari conjunct, vowel mark, font variation, or mixed-language paragraph. Production acceptance should include representative real invoice content and native-speaker review.

## 7. Feature and implementation comparison

| Requirement | PDFKit | pdfmake | Puppeteer |
|---|---|---|---|
| Custom invoice layout | Yes | Yes | Yes |
| Tables | Manual/programmatic layout | Built-in declarative tables | HTML tables |
| Local font embedding | Yes | Yes | Yes, through CSS and browser rendering |
| QR code | Via QR library or generated image | Documented QR support | Via HTML/image integration |
| Logo | Image embedding | Image support | HTML image |
| HTML/CSS templates | Not its primary model | Not its primary model | Native approach |
| Browser runtime required | No | No | Yes |

The project already includes the `qrcode` dependency, which can be used to generate QR-code images for integration with PDFKit or Puppeteer. pdfmake also documents QR-code support.

## 8. Performance interpretation

For the 300-invoice Docker workload:

- PDFKit was the fastest measured option at 21.89 seconds.
- pdfmake completed in 23.70 seconds, close to PDFKit.
- Puppeteer completed in 32.07 seconds.
- All three were comfortably below the 600-second limit.

PDFKit's measured combined output was the smallest. Puppeteer's output was substantially larger in the Docker run.

These results represent sequential benchmark execution. They do not establish throughput or memory behavior under concurrent production requests.

## 9. Recommendation

### Recommended default: PDFKit

PDFKit is the preliminary recommendation for this application's measured workload because it:

1. Generated all 300 test invoices successfully.
2. Had the shortest measured Docker generation time.
3. Produced the smallest combined PDF output.
4. Does not require a separate browser process.
5. Supports local font embedding and programmatic layout.

### When pdfmake may be preferable

Choose pdfmake if the team prioritizes declarative document definitions, structured tables, reusable styling, and its documented QR-code capabilities. Its benchmark performance was close to PDFKit.

### When Puppeteer may be preferable

Choose Puppeteer if invoice templates are already authored in HTML and CSS, or if browser-based layout fidelity is a primary requirement. Its additional browser runtime and measured memory overhead should be considered in deployment sizing.

## 10. Limitations and outstanding work

The current results do not establish:

- Performance under concurrent invoice requests.
- Memory behavior under sustained production traffic.
- Performance with large logos, complex tables, or unusually long invoices.
- Comprehensive Gujarati and Hindi shaping support.
- PDF accessibility or PDF/UA compliance.
- PDF/A compliance.
- Cross-platform rendering consistency.
- Production security configuration for arbitrary HTML, URLs, or local file access.

The following evidence is still required before calling this a complete, independently reproducible research project:

1. Validate and correct the cgroup memory recorder.
2. Repeat benchmarks to measure run-to-run variation.
3. Add concurrency and sustained-load tests.
4. Record exact installed package versions from the lockfile.
5. Archive the actual LICENSE files and font licenses.
6. Capture repository last-commit dates and open-issue counts from the official GitHub repositories.
7. Publish the project in a public GitHub repository.
8. Include reproducible commands, benchmark JSON reports, PDFs, and genuine screenshots.
9. Preserve genuine Copilot Chat evidence if AI-assisted development is part of the evaluation.

## 11. Final conclusion

All three libraries passed the tested 300-invoice sequential workload under the configured 1 GiB Docker memory limit and completed within the ten-minute requirement.

PDFKit is the strongest preliminary choice based on measured speed and output size. pdfmake is a competitive alternative with a convenient declarative model and documented QR support. Puppeteer is best justified when HTML/CSS rendering is an important application requirement.

The final choice should be confirmed after memory measurement validation, concurrency testing, and production-like Gujarati and Hindi invoice testing.

---

## References

- PDFKit: https://github.com/foliojs/pdfkit
- PDFKit license: https://github.com/foliojs/pdfkit/blob/master/LICENSE
- pdfmake: https://github.com/bpampuch/pdfmake
- pdfmake license: https://github.com/bpampuch/pdfmake/blob/master/LICENSE
- Puppeteer: https://github.com/puppeteer/puppeteer
- Puppeteer license: https://github.com/puppeteer/puppeteer/blob/main/LICENSE
- PDFKit npm package: https://www.npmjs.com/package/pdfkit
- pdfmake npm package: https://www.npmjs.com/package/pdfmake
- Puppeteer npm package: https://www.npmjs.com/package/puppeteer

**Report status:** Initial research report. Benchmark data and visual checks are based on the project's recorded tests; repository activity statistics and independent concurrency validation remain outstanding.
