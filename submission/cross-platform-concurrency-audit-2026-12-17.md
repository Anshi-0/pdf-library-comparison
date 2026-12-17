# Cross-platform and workload-assumption audit

**Evidence snapshot:** 17 December 2026  
**Repository:** `Anshi-0/pdf-library-comparison`

## Executive result

The architecture assumption has now been tested at the **sample-generation / install level** on both Linux x86_64 and Linux ARM64 using Node 24. The concurrency harness has been added and corrected, but a full 300-invoice concurrent benchmark has **not yet been executed**. Do not treat this as proof of production throughput or memory capacity.

## 1. Architecture: observed CI evidence

GitHub Actions run [50053734813](https://github.com/Anshi-0/pdf-library-comparison/actions/runs/50053734813) completed successfully on 17 December 2026 (UTC).

| Platform | Runner | Node | Install | Generate PDFKit/pdfmake/Puppeteer samples | PDF structural validation |
|---|---|---:|---|---|---|
| Linux x86_64 | ubuntu-24.04 | 24 | Pass | Pass | Pass |
| Linux ARM64 | ubuntu-24.04-arm | 24 | Pass | Pass | Pass |

Download the actual outputs and runtime metadata:
- [x86_64 PDFs and metadata](https://github.com/Anshi-0/pdf-library-comparison/actions/runs/50053734813/artifacts/17115509707)
- [ARM64 PDFs and metadata](https://github.com/Anshi-0/pdf-library-comparison/actions/runs/50053734813/artifacts/17117295214)

**Interpretation:** This demonstrates that the locked dependencies install and the three sample generators run on both architectures in the GitHub-hosted Node 24 environments. It does not compare invoice-generation speed, memory, browser launch reliability under load, or production machine specifications across architectures.

## 2. Workload: sequential versus concurrent

The historical 300-invoice measurements were sequential and ran on ARM64 Linux / Node 22.23.5. They are not evidence for concurrent HTTP requests.

A multi-process harness is available at [`scripts/run-concurrency-benchmarks.js`](../scripts/run-concurrency-benchmarks.js). It launches separate Node worker processes, divides the requested invoice count across workers, gives each worker a unique output directory, and writes per-run JSON reports. Configure it with:

```bash
TOTAL_INVOICES=300 CONCURRENCY_LEVELS=1,4,8 REPEATS=3 npm run benchmark:concurrency
```

The runner records elapsed wall-clock time, total generated PDFs, errors, throughput, worker RSS, runtime architecture and the cgroup memory high-water mark when exposed by the host. The cgroup value is the whole-container lifetime high-water mark; use a fresh isolated container/job for each independent measurement. Worker RSS is not whole-container memory and does not include Puppeteer's Chrome child process.

### Current status

| Test | Status | What can be claimed |
|---|---|---|
| Historical 300 sequential PDFs | Completed once per library | Preliminary sequential throughput only |
| Node 24 sample generation x86_64 | Passed | Install and sample-generation compatibility |
| Node 24 sample generation ARM64 | Passed | Install and sample-generation compatibility |
| 300 invoices at 1/4/8 concurrent workers, three repeats | Not yet run | No concurrent capacity claim |
| Whole-container peak memory at each concurrency | Not yet measured reliably | No memory pass/ranking |

## 3. Reproduction commands

- Sample compatibility: `npm ci && npm run test:samples`
- Concurrent full workload: `TOTAL_INVOICES=300 CONCURRENCY_LEVELS=1,4,8 REPEATS=3 npm run benchmark:concurrency`

For decision-grade memory evidence, execute each library/concurrency/repeat in a fresh 1 GiB container, capture cgroup v2 `memory.peak` after the workload, and archive the raw report. Do not compare cumulative cgroup high-water marks from multiple workloads in one long-lived container.

## 4. Remaining assumption decisions

1. **Production architecture:** the CI test covers generic GitHub-hosted x86_64 and ARM64 Linux. The exact production CPU model, OS image and native library environment still need confirmation.
2. **Concurrency profile:** the number of simultaneous invoice requests and whether the service queues or rejects excess work must come from the application design.
3. **Node version:** the repository currently declares Node >=24.0.0. This is a proposed change from the founder's original Node 20 requirement and still needs explicit approval. The Node 24 CI result does not make the original Node 20 requirement pass.
4. **Memory limit:** sample-generation CI has no 1 GiB memory limit. The historical Docker measurements remain preliminary; the new concurrency harness must be run inside fresh 1 GiB containers before claiming compliance.

## 5. Reviewer-facing conclusion

The ARM64-versus-x86_64 *sample compatibility* assumption is now tested on both architectures. The *performance equivalence* assumption is not tested. The sequential-versus-concurrent assumption is explicitly separated, and the concurrent harness is ready for a measured run, but no concurrent result is claimed. Production readiness remains open until the exact runtime, architecture, concurrency profile and container memory budget are agreed and tested.
