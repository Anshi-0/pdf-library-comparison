# PDF library benchmark: PDFKit vs pdfmake vs Puppeteer

A reproducible comparison of Node.js PDF-generation approaches for Gujarati/Hindi invoices, tables, logos, QR codes and INR amounts.

## Reviewer entry point

Start with [submission/DELIVERABLES.md](submission/DELIVERABLES.md). It links the research brief, seven-row fact-check, three scripts, PDFs, screenshots, AI-use log and benchmark evidence.

## Runtime: original Node 20 requirement retained

The founder's Node 20 requirement is retained. The project minimum is Node **20.19.0**. The lockfile pins PDFKit 0.21.0, pdfmake 0.3.16, Puppeteer 24.43.1 and qrcode 1.5.4. Puppeteer 24.43.1 and its matching puppeteer-core declare Node >=18; pdfmake 0.3.16 and the locked @noble crypto packages require Node >=20.19.0. The package manifest declares >=20.19.0. Node 20 is end-of-life, so this is assessment compatibility, not a long-term production recommendation without a security exception and migration plan.

**Compatibility status: pending CI.** [Node 20 workflow](.github/workflows/node20-compatibility.yml) performs npm ci, checks direct dependency engine declarations, generates all three PDFs and launches the Puppeteer browser. A prior workflow attempt failed during dependency installation before PDF generation; do not claim a pass until a fresh run completes successfully.

## Install and run

```bash
nvm install 20.19.0
nvm use 20.19.0
npm ci
npm run check:node20
npm run test:samples
```

Individual generators: `npm run sample:pdfkit`, `npm run sample:pdfmake`, `npm run sample:puppeteer`.

The standard `puppeteer` package downloads Chrome for Testing during install by default. `puppeteer-core` does not download/manage a browser. Include browser storage, OS libraries and Chrome child-process memory in deployment sizing.

## Evidence and decision documents

- [Research brief](submission/research-brief-submission.md)
- [Fact-check log](fact-check-log.md)
- [Recommendation memo](recommendation-memo.md)
- [AI-use log](ai-use-log.md)
- [Third-party notices](THIRD_PARTY_NOTICES.md)
- [Benchmark methodology](docs/benchmark-methodology.md)

## Historical performance evidence — exploratory

| Metric | PDFKit | pdfmake | Puppeteer |
|---|---:|---:|---:|
| 300 sequential invoices, errors | 300, 0 | 300, 0 | 300, 0 |
| Time in recorded run | 21.89 s | 23.70 s | 32.07 s |
| Output size | 2.88 MB | 3.87 MB | 17.63 MB |
| Node peak RSS | 104.64 MB | 107.45 MB | 118.68 MB |
| Reported cgroup peak | 75.83 MiB | 71.97 MiB | 599.38 MiB |

The cgroup values for PDFKit/pdfmake are lower than Node RSS, indicating inconsistent measurement scopes or instrumentation. Do not rank memory from these readings. Results are one sequential run per library on ARM64/Node 22.23.5, not Node 20 production or concurrency evidence.

A historical pdfmake cgroup discrepancy (176.81 vs 176.89 MiB) remains unresolved. A supplied byte count of 185,479,168 converts to 176.8867 MiB (176.89 MiB), but its run provenance is not established. Do not silently substitute one number for another.

## Acceptance criteria and limitations

The five pass/fail criteria were formalised retrospectively, not preregistered: (1) Node 20 clean install and execution; (2) Gujarati/Hindi corpus readability; (3) A4 invoice fidelity including logo/QR/INR/tax fixtures; (4) 300 invoices within 600 seconds with zero errors; (5) <=1 GiB whole-container memory and documented distribution licences. See the research brief for evidence and verdicts.

The user visually confirmed the Gujarati/Hindi samples. This is not exhaustive shaping certification. The original Gemini comparison is unavailable; candidate claims are reconstructed. Claude reviewed a draft; Copilot Chat assisted with scripts. Neither is claimed to have reproduced every benchmark. No complete transitive SBOM/vulnerability review, GST statutory compliance approval, concurrent x86 production capacity test or reliable 1 GiB cgroup certification is claimed.

**Provisional recommendation:** pdfmake for the next functional prototype, PDFKit as speed-focused fallback, Puppeteer when HTML/CSS templates justify the browser footprint. No option has passed every production gate.
