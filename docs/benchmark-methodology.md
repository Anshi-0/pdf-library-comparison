# Benchmark Methodology, Architecture Matrix and Limitations

## Original baseline

The historical Docker comparison ran on Linux ARM64 with Node 22.23.5 and a 1 GiB container limit. It generated 300 invoices sequentially per library. Recorded elapsed times in the selected run were PDFKit 21.89 s, pdfmake 23.70 s and Puppeteer 32.07 s. This is a single sequential run per library, not a statistically stable estimate and not a production concurrency test.

## Architecture compatibility check

Workflow: [Architecture compatibility run 50053734813](https://github.com/Anshi-0/pdf-library-comparison/actions/runs/50053734813), 17 December 2026.

| Runner | Architecture | Node | Result |
|---|---|---|---|
| ubuntu-24.04 | Linux x86_64 | Node 24 | Passed dependency install and all three sample PDF generation/structural validation jobs |
| ubuntu-24.04-arm | Linux ARM64 | Node 24 | Passed dependency install and all three sample PDF generation/structural validation jobs |

Artifacts:
- [Linux x86_64 sample PDFs and runtime metadata](https://github.com/Anshi-0/pdf-library-comparison/actions/runs/50053734813/artifacts/17115509707)
- [Linux ARM64 sample PDFs and runtime metadata](https://github.com/Anshi-0/pdf-library-comparison/actions/runs/50053734813/artifacts/17117295214)

**Interpretation:** This demonstrates that the sample generators and their installed dependencies work on both hosted Linux architectures under Node 24. It does not establish equal performance, memory use, browser launch reliability under production settings, or compatibility of the full invoicing application. The Node 24 test is also a proposed runtime change from the original Node 20 brief; founder approval remains required.

## Concurrent workload harness

The repository includes `scripts/run-concurrency-benchmarks.js`. It starts isolated Node worker processes for each library, divides the requested total invoice count among workers, writes each worker to its own output directory, and records aggregate elapsed time, throughput, per-worker report fields and runtime architecture. Configure it with:

```sh
# Smoke workload; small and suitable for checking the harness
TOTAL_INVOICES=30 CONCURRENCY_LEVELS=1,4 REPEATS=1 npm run benchmark:concurrency

# Full workload; repeat at least three times for each concurrency level
TOTAL_INVOICES=300 CONCURRENCY_LEVELS=1,4,8 REPEATS=3 npm run benchmark:concurrency
```

The harness is an experimental test runner, not a completed benchmark result. Do not report a concurrency pass until the full 300-invoice run has completed successfully for all three libraries and the JSON reports have been reviewed.

### Memory instrumentation limitations

Each worker reports Node process RSS. That excludes Chrome child-process memory for Puppeteer. The harness can read cgroup v2 `memory.peak` or legacy cgroup v1 max usage when exposed, but this is the container's lifetime high-water mark; it is meaningful for an individual workload only when the workload runs in a fresh isolated container/cgroup. Do not compare a cumulative hosted-runner cgroup peak across sequential workload configurations. For a valid 1 GiB gate, run each library/concurrency/repeat in a fresh 1 GiB container and record the cgroup peak from that container after the run. Record Node RSS and whole-cgroup peak separately.

## What is and is not established

| Question | Evidence status |
|---|---|
| Do sample generators run on Linux x86_64 and ARM64? | **Pass** on Node 24 CI, 17 Dec 2026 |
| Is performance equal across x86_64 and ARM64? | **Not measured** |
| Does 300 sequential invoices pass the 600-second target? | **Pass** in one historical ARM64/Node 22 run per library |
| Does 300 invoices pass at concurrency 4 and 8? | **Not yet established**; harness added, full workload results pending |
| Does the full workload stay below 1 GiB including Chrome? | **Not yet established**; requires fresh-container cgroup measurements |
| Does this prove Node 20 compatibility? | **No**; Node 24 CI is not a Node 20 test |

## Reporting rules

1. Keep the historical ARM64 sequential results separate from new architecture and concurrency evidence.
2. Report the exact OS, architecture, Node version, CPU model, container memory limit, worker count, invoice count, repeat number and commit SHA.
3. For repeated results, report median and min–max range; do not select the fastest run.
4. Count generated PDFs from each worker's report and verify output files, not just process exit codes.
5. For Puppeteer, include browser child processes in whole-container memory; Node RSS alone is incomplete.
6. Never infer production x86_64 throughput from a sample-generation pass or an ARM64 sequential run.
