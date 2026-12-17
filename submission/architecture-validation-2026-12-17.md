# Cross-platform architecture validation evidence

**Run date:** 17 December 2026  
**Workflow:** [Architecture compatibility run 50053734813](https://github.com/Anshi-0/pdf-library-comparison/actions/runs/50053734813)  
**Commit:** `468447188a275d5f24ab0ee89195476d8487c51b`

## Result

Both matrix jobs passed:

- `ubuntu-24.04` — Linux x86_64 — Node 24
- `ubuntu-24.04-arm` — Linux ARM64 — Node 24

Each job checked out the repository, installed the lockfile dependencies using `npm ci`, generated PDFKit/pdfmake/Puppeteer sample PDFs, ran the sample PDF structural validator, recorded runtime metadata and uploaded its output bundle.

Artifacts:
- [x86_64 output bundle](https://github.com/Anshi-0/pdf-library-comparison/actions/runs/50053734813/artifacts/17115509707)
- [ARM64 output bundle](https://github.com/Anshi-0/pdf-library-comparison/actions/runs/50053734813/artifacts/17117295214)

## What this resolves

It addresses the reviewer's concern that the only execution evidence was ARM64: the three sample generators now have successful Linux x86_64 and ARM64 execution evidence on Node 24.

## What this does not resolve

- It is a sample-generation and structural-validation test, not a 300-invoice performance benchmark.
- It does not compare CPU time, throughput or memory across architectures.
- It does not validate a 1 GiB container limit.
- It does not test concurrent invoice requests.
- It does not prove Node 20 compatibility or approve changing the founder's Node 20 requirement to Node 24.

See [benchmark methodology](../docs/benchmark-methodology.md) for the next reproducible steps and reporting rules.
