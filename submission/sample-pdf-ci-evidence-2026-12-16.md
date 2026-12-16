# Automated sample-PDF execution record

**Workflow:** [PDF sample validation — run #1](https://github.com/Anshi-0/pdf-library-comparison/actions/runs/49799034578)  
**Commit under test:** `e7044098cdef576da654268e57aeb51b3935eaf3`  
**Date:** 16 December 2026  
**Status:** Both matrix jobs completed successfully.

## Results

| Runtime | Job | Dependency install | Generate PDFs + structural validation | Render PNG previews | Upload artifacts |
|---|---|---|---|---|---|
| Node 24 | [sample-pdfs (24)](https://github.com/Anshi-0/pdf-library-comparison/actions/runs/49799034578) | Passed | Passed | Passed | Passed |
| Node 26 | [sample-pdfs (26)](https://github.com/Anshi-0/pdf-library-comparison/actions/runs/49799034578) | Passed | Passed | Passed | Passed |

Each job generated three PDFs (PDFKit, pdfmake, Puppeteer), ran the repository PDF validator (PDF header, one page, minimum file-size check), rendered one first-page PNG per PDF using Poppler, and uploaded six files.

## Download the actual run outputs

- [Node 24 artifact ZIP — three PDFs + three PNG screenshots](https://github.com/Anshi-0/pdf-library-comparison/actions/runs/49799034578/artifacts/17000605324)
- [Node 26 artifact ZIP — three PDFs + three PNG screenshots](https://github.com/Anshi-0/pdf-library-comparison/actions/runs/49799034578/artifacts/17001075415)

Artifacts were retained by GitHub through 16 March 2027 (subject to repository retention settings). The SHA-256 digests recorded by the Actions service:
- Node 24: `1c7f0a6402e7a1de0d0f988299bb9aab7c196e86482b90c209f636e370eceb38`
- Node 26: `c76de8be5fb693349701eae8b0217a068f3043835f2a28b52d760b68437635ed`

## What this proves — and what it does not

**Proves:** The three current sample generators install and execute successfully in GitHub-hosted Linux x64 runners using Node 24 and Node 26; each produces a structurally valid one-page PDF and the PDF files can be rasterised to PNG.

**Does not prove:** visual correctness of every glyph; Gujarati/Hindi native-speaker acceptance; text extraction correctness; real logo/QR payload validity; GST calculation compliance; INR formatting under all locales; production x86 server memory; 300-invoice concurrent load; or compliance with the original Node 20 requirement. The three generated PDFs have a grouped Indic sample string in each language row; a screenshot must be examined at full resolution and reviewed by a Gujarati/Hindi reader before the Indic criterion can pass.

The workflow emits a deprecation warning because the pinned GitHub Actions v4 actions currently target Node 20 internally and are being forced to Node 24 by GitHub's runner. The application matrix itself runs Node 24 and Node 26. Update Actions versions as their Node 24-native releases become available.
