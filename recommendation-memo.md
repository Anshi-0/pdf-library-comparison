# Recommendation memo: PDF generation for the Surat invoicing application

**Decision stage:** Next implementation spike; not production approval  
**Evidence reviewed:** 10 December 2026  
**Target:** Node.js 20, 1 GiB RAM, 300 invoices per 10 minutes, Gujarati/Hindi, A4 tables, logo, QR and INR amounts.

## Recommendation

**Advance pdfmake to the next functional prototype, with PDFKit retained as the performance fallback. Do not approve production deployment yet.**

The recorded sequential Docker run generated 300 PDFs with zero reported errors in 21.89 seconds (PDFKit), 23.70 seconds (pdfmake) and 32.07 seconds (Puppeteer). All beat the 600-second target. The PDFKit/pdfmake time difference is small in a single run and has no repeated-run variance, so it is not a strong enough reason by itself to choose a lower-level imperative API. pdfmake's declarative document definitions and documented table, image, font and QR support align with invoice composition. pdfmake depends on PDFKit, so the two share an underlying component and are not independent rendering stacks.

## Decision against the five founder criteria

| Criterion | PDFKit | pdfmake | Puppeteer | Decision implication |
|---|---|---|---|---|
| Node 20 compatibility | Repository manifest states Node >=20; application not run on Node 20. | npm manifest states Node >=20.19.0; application not run on Node 20. | Locked 26.0.0 declares Node >=22.12.0; current 26.1.0 manifest same. | **No candidate fully passed the application-level Node 20 test.** Puppeteer current lock is incompatible with target. |
| Gujarati/Hindi rendering | Four strings visually checked; no exhaustive shaping test. | Same four-string visual check; no native-speaker validation. | Same four-string visual check in browser PDF; not cross-viewer/exhaustive. | No final language pass. Extend with conjunct/matra corpus and native-speaker review. |
| A4 invoice feature fidelity | A4 and three rows checked; production logo/QR/INR acceptance not proven in brief scripts. | A4 and three rows checked; production logo/QR/INR acceptance not proven. Declarative tables/QR support make it promising. | A4 and three rows checked; production logo/QR/INR acceptance not proven. HTML/CSS is natural if templates already exist. | pdfmake is best next prototype fit, not a proven production pass. |
| 300 invoices <=600 s | 300/300, zero errors, 21.89 s in one run. | 300/300, zero errors, 23.70 s in one run. | 300/300, zero errors, 32.07 s in one run. | All passed the recorded sequential throughput gate. Repeat and test concurrency before capacity claims. |
| Whole-app memory <=1 GiB; investigate <600 MiB | Container completed; cgroup value 75.83 MiB conflicts with Node RSS 104.64 MB. | Container completed; cgroup 71.97 MiB conflicts with Node RSS 107.45 MB. | Container completed; cgroup 599.38 MiB once; Node RSS excludes Chrome. | No trustworthy cross-library memory ranking. Rebuild instrumentation and repeat. |

## Why pdfmake for the next prototype

1. The invoice is a structured business document, not just a canvas. Declarative tables, styles and reusable definitions should reduce manual layout code.
2. The feature model aligns with item rows, totals, logo, font embedding and QR integration.
3. Its recorded generation time was 23.70 seconds, only 1.81 seconds slower than PDFKit in this single run and still far below the ten-minute ceiling.
4. The project uses Noto Gujarati and Devanagari fonts, but the current four-string visual sample is insufficient for language sign-off.
5. pdfmake's direct dependency list includes PDFKit. Dependency and security review must consider the complete lockfile graph, not only pdfmake's top-level package.

## Deployment and Surat-specific acceptance

The product context implies Indian invoice details: INR formatting, seller/buyer GSTIN fields where applicable, HSN/SAC and tax breakup (CGST/SGST/IGST as applicable), invoice number/date, place of supply, and clear Gujarati/Hindi descriptions. These are requirements to validate with the founder/accounting domain owner; this technical benchmark did not validate GST statutory compliance or legal invoice wording. QR payload correctness must be tested against the actual intended payment or invoice workflow, not merely that a QR image appears. Use real anonymised Surat textile/trading invoice examples and have a Gujarati/Hindi reviewer check conjuncts, matras, numerals and mixed-script wrapping.

## Risks and blockers

- **Node mismatch:** Docker benchmark used Node 22.23.5 on ARM64 Linux, not Node 20 or production x86. Puppeteer 26.0.0 requires Node >=22.12.0. Either select a compatible version and rerun or formally change the runtime requirement.
- **Memory evidence:** Node RSS excludes Chrome. PDFKit/pdfmake cgroup peaks being below Node RSS signals a measurement defect or scope mismatch. The 599.38 MiB Puppeteer cgroup peak is one sample, not a production headroom guarantee.
- **Indic shaping:** Four strings do not represent the full Gujarati/Devanagari shaping space. Search results on GitHub include prior Gujarati/Hindi/non-English font questions for all three ecosystems; issue search is a signal, not a defect rate.
- **Browser footprint:** Puppeteer installation downloads Chrome for Testing (~282 MB Linux); puppeteer-core does not download a browser but requires an operator-managed compatible browser.
- **Architecture/load:** Sequential ARM64 tests do not predict concurrent x86 production behaviour. Browser sandboxing was disabled for the isolated Puppeteer Docker benchmark; this is not a production security recommendation.
- **Licence/dependencies:** Package licence declarations are not a complete legal audit. Review the exact lockfile, transitive dependency licences, advisories, browser binaries and Noto font OFL notices; generate an SBOM.

## Claude critique and changes made

Claude reviewed the draft and flagged unsupported or weakly supported claims concerning memory ranking, package-size interpretation, maintenance signals, Indic rendering, benchmark comparability and citation quality. The revised research brief and fact-check log address these by: (a) separating Node RSS from cgroup whole-container readings and removing unsupported memory ranking; (b) distinguishing npm wrapper size from deployment footprint; (c) treating recent releases as activity evidence, not a maintenance guarantee; (d) describing the four-string Indic test as a limited visual spot check; (e) identifying the benchmark as one sequential ARM64/Node 22 run; and (f) adding dated primary-source links and explicit verdict labels. Claude did not run the scripts or independently reproduce the benchmarks. The original Gemini table was not retained, so its seven candidate claims are reconstructed and labelled as such. The five criteria were formalised retrospectively, not preregistered.

## Next decision gates

1. Run the exact locked app under the required Node 20 version; if incompatible, propose a version change with the founder.
2. Test actual anonymised invoices with logo, QR payload, INR formatting, tax breakdown and page overflow.
3. Extend Indic test strings to conjuncts, half-forms, reph/eyelash-ra, matras, mixed Gujarati/Hindi/Latin and numerals; capture zoomed screenshots and obtain native-speaker sign-off.
4. Repeat each benchmark at least five times; test representative concurrency and x86 deployment.
5. Fix memory recorder, measure process-tree/cgroup peak consistently, include Chrome and enforce 1 GiB limit.
6. Review complete dependency tree, advisories, licences and generate SBOM.

**Decision:** pdfmake is the preferred next-stage functional prototype; PDFKit is the speed-focused fallback; Puppeteer is conditional on an HTML/CSS template requirement. No library has yet passed every founder criterion.
