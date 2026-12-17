# Recommendation memo: PDF generation for the Surat invoicing application

**To:** Founder and engineering stakeholders  
**Date:** 10 December 2026  
**Decision status:** Conditional recommendation for an implementation spike; not production approval

## Executive recommendation

Advance **pdfmake** to the next feature-complete prototype, while retaining PDFKit as the performance baseline. In the recorded sequential Docker run, PDFKit generated 300 invoices in 21.89 seconds and pdfmake in 23.70 seconds; both were far below the 600-second limit. The 1.81-second difference is from one run and is not enough to establish a stable performance advantage. pdfmake's declarative document definition is a practical fit for invoice tables, images, fonts and QR codes. It is based on PDFKit, so this is not a choice between entirely independent rendering engines.

Do not approve production deployment until Node 20 compatibility, actual logo/QR/INR invoice acceptance, Indic shaping and trustworthy whole-container memory measurements have been demonstrated.

## Decision against the five acceptance criteria

| Criterion | PDFKit | pdfmake | Puppeteer | Decision implication |
|---|---|---|---|---|
| 1. Node.js 20 compatibility | Repository package manifest lists Node >=20.0.0; project not tested on Node 20. | Official package manifest lists Node >=20.19.0; project not tested on Node 20. | Locked 26.0.0 declares Node >=22.12.0; conflicts with Node 20 requirement. | None is fully accepted by the project test evidence. Puppeteer current/locked line is a blocker unless a compatible version is selected and retested. |
| 2. Gujarati/Hindi rendering | Four sample strings rendered with Noto font and visually inspected; no defect observed in those samples. Broader shaping not validated. | Same limited four-string visual check; public issue history includes Gujarati/Hindi questions. | Same limited visual check using browser-loaded Noto fonts; non-English font/PDF issues exist in issue history. | No library earns full language acceptance. Require representative invoice text and native-speaker review. |
| 3. Invoice layout and required features | A4 and three rows demonstrated. Actual production logo/QR/INR acceptance not demonstrated in brief-specific output. | A4 and three rows demonstrated; declarative tables/images/QR make it a promising fit. Actual production assets/currency acceptance still open. | A4 and three rows demonstrated; HTML/CSS is natural for web templates. Actual production assets/currency acceptance still open. | pdfmake is the best next prototype candidate, not yet proven complete. |
| 4. 300 invoices <=600 seconds, zero errors | 300/300, zero errors, 21.89 s in recorded run. | 300/300, zero errors, 23.70 s. | 300/300, zero errors, 32.07 s. | All pass the recorded sequential throughput test. Repeat runs and concurrency remain untested. |
| 5. Memory below 1 GiB, investigate <600 MiB | Node RSS 104.64 MB; cgroup 75.83 MiB, inconsistent. | Node RSS 107.45 MB; cgroup 71.97 MiB, inconsistent. | Node RSS 118.68 MB; cgroup 599.38 MiB, single run. | All completed with 1 GiB container limit. Reliable memory pass/ranking is not established; repeat with validated cgroup accounting. |

## Trade-offs and operational risk

**PDFKit** produced the fastest observed run and smallest combined PDF output (2.88 MB). It offers low-level drawing control, but table layout and QR integration require more application-level composition. The project must still prove the desired invoice layout and Indic shaping.

**pdfmake** was only 1.81 seconds slower than PDFKit in the recorded 300-document run and provides a declarative document structure. Its package manifest directly depends on PDFKit, linebreak, xmldoc, @noble/hashes and @pdfmake/svg-to-pdfkit. Its direct dependency count is not a security audit; resolve and scan the lockfile and all transitive packages before release.

**Puppeteer** fits an existing HTML/CSS invoice workflow, but its standard package downloads a Chrome for Testing browser at installation; puppeteer-core does not manage that download and requires the operator to supply a browser. The locked package's Node >=22.12.0 requirement conflicts with Node 20. Its single recorded cgroup peak was 599.38 MiB, leaving little headroom under a 600 MiB target and requiring repeat measurement. Do not treat the browser download size as RAM consumption.

## Claude critique and changes applied

The project AI-use log records that Claude reviewed a draft and flagged unsupported memory claims, package-size interpretation, maintenance verdicts, Indic rendering claims, benchmark interpretation and citation specificity. In response, this submission:
- separates Node RSS from whole-container cgroup measurements and does not rank PDFKit/pdfmake memory using inconsistent figures;
- distinguishes npm package unpacked size from full deployment footprint, including Puppeteer's browser;
- treats release recency as evidence of activity, not proof of maintenance quality;
- limits Indic conclusions to four visually inspected strings and links targeted GitHub issue searches;
- labels the original Gemini table wording as unavailable and reconstructed claims as such;
- identifies retrospective acceptance criteria and single-run benchmark limitations.

The repository does not retain the original Gemini table or a verbatim Claude transcript in the evidence bundle. This memo therefore does not claim an exact line-by-line model cross-examination that cannot be audited.

## Surat-specific acceptance still required

The prototype must use the founder's real invoice data and verify GSTIN, invoice number/date, supplier and recipient details, HSN/SAC where applicable, taxable value, CGST/SGST or IGST treatment, tax totals, rounding, INR formatting and QR payload against the business's actual requirements. These are proposed domain checks, not claims that the current sample PDFs already satisfy GST compliance. Have a qualified local tax/accounting reviewer approve the invoice content and QR payload before production.

The production deployment architecture must also be tested on its actual CPU architecture. The recorded Docker benchmark was ARM64 Linux on Node 22.23.5; results may differ on x86_64 production servers. Sequential generation does not establish concurrent request behavior.

## Go/no-go plan

1. Run the selected pdfmake prototype on the exact Node 20 patch version and production architecture, with a lockfile install.
2. Add the real company logo, QR payload, INR formatting and representative GST invoice fields; inspect PDFs and extract text.
3. Ask Gujarati and Hindi readers to review a broader corpus including conjuncts, matras, mixed-script lines and long descriptions.
4. Repeat 300-invoice runs at least five times and test expected concurrency.
5. Repair memory instrumentation, capture cgroup peak while processes are running, include browser child processes, and verify headroom under the 1 GiB limit.
6. Generate a lockfile-based SBOM, scan direct and transitive dependencies for advisories, and review all package, browser, font and asset licence terms.

**Decision:** pdfmake is the preferred next-stage prototype on feature fit and near-PDFKit throughput. No library has yet passed every production acceptance gate.


## Cross-architecture and concurrency status — 17 December 2026

The original 300-invoice benchmark ran sequentially on Linux ARM64/Node 22.23.5. It is not evidence of x86_64 production performance or concurrent API capacity. A separate Node 24 GitHub Actions run now passes sample generation and PDF structural validation on both Linux x86_64 and ARM64; see the [architecture evidence note](architecture-validation-2026-12-17.md). This is sample-level compatibility evidence only and does not compare speed or memory between architectures.

A separate multi-process harness and CI matrix are configured for 300 invoices at concurrency 1, 4 and 8, with three repeats per library. The matrix is queued/running as of this memo revision; results are not yet available and no concurrency pass is claimed. Hosted-runner memory is not a valid substitute for fresh, isolated 1 GiB cgroup measurements, particularly for Puppeteer's Chrome child processes. The original Node 20 requirement is still unresolved: Node 24 is a proposed change and requires founder approval, or a Node-20-compatible Puppeteer dependency and retest.
