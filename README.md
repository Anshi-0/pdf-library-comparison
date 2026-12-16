# PDF library benchmark: PDFKit vs pdfmake vs Puppeteer

A reproducible comparison of three Node.js approaches for generating invoices containing Gujarati and Hindi text, tables, a logo, and a QR code.

## Reviewer-facing submission bundle\n\nStart with the [submission evidence index](submission/DELIVERABLES.md). It links the seven-row fact-check, three runnable brief-test scripts, generated PDFs, actual screenshots, Noto fonts, AI-use log and benchmark records.\n\n## Latest sample-test execution\n\nThe expanded shared Indic corpus was generated successfully on GitHub Actions under Node 24 and Node 26 on 16 Dec 2026. Each run produced three PDFs, passed the structural validator and uploaded first-page PNG previews. Download: [Node 24 artifacts](https://github.com/Anshi-0/pdf-library-comparison/actions/runs/49799034578/artifacts/17000605324) · [Node 26 artifacts](https://github.com/Anshi-0/pdf-library-comparison/actions/runs/49799034578/artifacts/17001075415). See [CI execution evidence](submission/sample-pdf-ci-evidence-2026-12-16.md). This is a structural/automated run pass, not native-speaker Indic sign-off.\n\n## Project status

This repository contains the three sample generators, three 300-invoice benchmark scripts, Noto Gujarati and Devanagari font files, sample PDFs, and benchmark JSON reports.

The Docker benchmark and cgroup memory utilities have been run. Per-library benchmark reports and cgroup captures are in `outputs/benchmarks/`. The historical results table below is retained unchanged from the uploaded reports and research notes; it is not a replacement or summary of those separate run artifacts.

## Requirements and compatibility

- Docker Desktop (for the 1 GiB container test)
- Node.js **22.12.0 or newer** for the currently locked Puppeteer 26.0.0 package; CI validates Node 24 and 26
- npm
- The project brief originally listed Node.js 20. Node 20 reached end of life on 30 April 2026. The locked Puppeteer 26.0.0 package requires Node.js `>=22.12.0`. The repository now formally changes its proposed runtime to supported LTS Node 24/26; this is a change to the founder's original constraint and requires approval. Do not claim compatibility with the original Node 20 requirement.
- The Docker benchmark was recorded on Node.js 22.23.5, ARM64 Linux.

## Install

```bash
npm ci
```

The `puppeteer` package downloads a compatible browser during installation. This is different from `puppeteer-core`, which does not manage a browser download.

## Generate one sample invoice per library

```bash
npm run sample:pdfkit
npm run sample:pdfmake
npm run sample:puppeteer
```

Outputs are written under `outputs/`.

### Brief-specific script verification

The three brief-specific scripts ran successfully and generated one-page A4 PDFs, each with exactly three invoice data rows (excluding the header). The PDFs were visually inspected in macOS Preview; this was a visual check, not formal linguistic validation or confirmation of perfect Indic shaping.

| Script | PDF output | Preview screenshot |
|---|---|---|
| `scripts/brief-test-pdfkit.js` | `outputs/brief-test-pdfkit.pdf` | `screenshots/brief-pdfkit.png` |
| `scripts/brief-test-pdfmake.js` | `outputs/brief-test-pdfmake.pdf` | `screenshots/brief-pdfmake.png` |
| `scripts/brief-test-puppeteer.js` | `outputs/brief-test-puppeteer.pdf` | `screenshots/brief-puppeteer.png` |

## Run the 300-invoice benchmarks on the host

```bash
npm run benchmark:pdfkit
npm run benchmark:pdfmake
npm run benchmark:puppeteer
npm run audit:outputs
```

The benchmark scripts generate 300 invoices sequentially. QR preparation is outside the timed section. Puppeteer's browser startup is also outside its timed section. Node RSS is sampled by the scripts; Puppeteer's Node RSS does not include the separate Chrome process.

## Run the 1 GiB Docker benchmarks

Build the image:

```bash
docker build -t pdf-library-benchmark .
```

Then run each library in a fresh container:

```bash
docker run --rm --memory=1g --memory-swap=1g   -v "$PWD/outputs:/app/outputs"   pdf-library-benchmark sh -lc   "node scripts/benchmark-pdfkit.js && node scripts/record-cgroup-memory.js pdfkit"

docker run --rm --memory=1g --memory-swap=1g   -v "$PWD/outputs:/app/outputs"   pdf-library-benchmark sh -lc   "node scripts/benchmark-pdfmake.js && node scripts/record-cgroup-memory.js pdfmake"

docker run --rm --memory=1g --memory-swap=1g   -v "$PWD/outputs:/app/outputs"   pdf-library-benchmark sh -lc   "node scripts/benchmark-puppeteer.js && node scripts/record-cgroup-memory.js puppeteer"

npm run audit:outputs
```

`--memory=1g --memory-swap=1g` caps the container's memory plus swap allowance at 1 GiB. `record-cgroup-memory.js` records the cgroup v2 peak after the benchmark process exits. These utilities have been run; each library has a `container-memory.json` capture alongside its `benchmark-report.json` under `outputs/benchmarks/`.

The Puppeteer benchmark uses `--no-sandbox` in the isolated benchmark container. This is not a production deployment recommendation; production browser sandboxing and container security need a separate review.

## Recorded Docker benchmark results

These values are copied from the uploaded reports and research notes and are retained unchanged. They are distinct from the later run artifacts under `outputs/benchmarks/`; do not treat this table as a summary of those artifacts.

| Metric | PDFKit | pdfmake | Puppeteer |
|---|---:|---:|---:|
| Invoices | 300 | 300 | 300 |
| Errors | 0 | 0 | 0 |
| Time | 22.12 s | 24.08 s | 32.75 s |
| Output size | 2.88 MB | 3.87 MB | 17.63 MB |
| Node peak RSS | 107.30 MB | 110.86 MB | 113.60 MB |
| Reported cgroup peak | 67.60 MiB | 176.81 MiB* | 743.05 MiB |
| 600-second target | Pass | Pass | Pass |

`*` The research notes also contain 176.89 MiB for pdfmake. The source notes contain two conflicting values (176.81 and 176.89 MiB). The original raw Docker log/byte counter needed to reconcile them is not available in the submitted evidence. **This discrepancy is unresolved**; neither value is selected as authoritative, and this historical memory observation is excluded from the current-run memory comparison. Do not use it to rank libraries.

### Memory caveat

The historical PDFKit Node peak RSS (107.30 MB) is higher than its reported whole-container cgroup peak (67.60 MiB). These are different accounting scopes and may treat shared pages differently. The later cgroup captures are separate artifacts and must not be paired with the historical RSS figures as though they came from the same run. Reconcile same-run raw evidence before making a memory ranking; do not use the historical PDFKit cgroup figure to claim it has the lowest memory.

## Current evidence limitations

1. The brief PDFs were visually inspected in macOS Preview, but this is not formal linguistic validation and does not establish perfect Indic shaping. PDFKit has noted spacing/vowel-mark issues; complex conjuncts and matra combinations have not been comprehensively tested.
2. The screenshots folder now contains actual screenshots, including the three brief-PDF screenshots listed above.
3. The Node 20 requirement conflicts with the current Puppeteer lockfile engine requirement.
4. The benchmark measurements are sequential. They do not establish production concurrency performance or the memory use of the complete application.
5. The original project did not include a README, populated recommendation memo, populated AI-use log, or Git history.
6. The original project package metadata declares ISC, but a corresponding project `LICENSE` file was not present in the uploaded ZIP. Confirm the intended project licence and add its full text before publishing.

## Repository structure

```text
.
├── README.md
├── research-brief.md
├── recommendation-memo.md
├── fact-check-log.md
├── ai-use-log.md
├── THIRD_PARTY_NOTICES.md
├── fonts/
├── scripts/
│   ├── pdfkit-test.js
│   ├── pdfmake-test.js
│   ├── puppeteer-test.js
│   ├── brief-test-pdfkit.js
│   ├── brief-test-pdfmake.js
│   ├── brief-test-puppeteer.js
│   ├── benchmark-pdfkit.js
│   ├── benchmark-pdfmake.js
│   ├── benchmark-puppeteer.js
│   ├── audit-benchmark-outputs.js
│   └── record-cgroup-memory.js
├── outputs/
    ├── brief-test-pdfkit.pdf
    ├── brief-test-pdfmake.pdf
    ├── brief-test-puppeteer.pdf
    ├── benchmarks/
    └── extra-run-archive/
└── screenshots/
    ├── brief-pdfkit.png
    ├── brief-pdfmake.png
    ├── brief-puppeteer.png
    ├── indic-pdfkit.png
    ├── indic-pdfmake.png
    ├── indic-puppeteer.png
    ├── pdfkit-invoice.png
    ├── pdfmake-invoice.png
    ├── puppeteer-invoice.png
    └── README.md
```

## Official references

- PDFKit repository and MIT licence: https://github.com/foliojs/pdfkit
- pdfmake npm page, MIT licence, and PDFKit relationship: https://www.npmjs.com/package/pdfmake
- Puppeteer repository and Apache-2.0 licence: https://github.com/puppeteer/puppeteer
- Puppeteer releases: https://github.com/puppeteer/puppeteer/releases
- Noto Gujarati font and OFL 1.1: https://github.com/notofonts/gujarati
- Noto Devanagari font and OFL 1.1: https://github.com/notofonts/devanagari
