# Submission evidence index

**Status snapshot: 17 December 2026.** This index separates artefacts that exist from checks that are still pending. A linked script is source code, not proof that its test passed.

## Main submission documents

- [Research brief](research-brief-submission.md)
- [Recommendation memo](recommendation-memo-submission.md)
- [L3/L5/L7 verification addendum](verification-addendum-L3-L5-L7.md)
- [Maintenance audit](maintenance-audit-2026-12-16.md)
- [Dated fact-check log](../fact-check-log.md)
- [AI-use log](../ai-use-log.md)
- [Recommendation memo and Claude critique trail](../recommendation-memo.md)
- [Third-party notices and commercial distribution checklist](../THIRD_PARTY_NOTICES.md)
- [Benchmark methodology](../docs/benchmark-methodology.md)
- [Architecture validation record](architecture-validation-2026-12-17.md)

## Three requested test scripts

- [PDFKit generator](../scripts/brief-test-pdfkit.js)
- [pdfmake generator](../scripts/brief-test-pdfmake.js)
- [Puppeteer generator](../scripts/brief-test-puppeteer.js)
- [Shared Indic corpus](../scripts/indic-corpus.js)

Each script generates an A4 sample with a three-row table and Gujarati/Hindi strings. The corpus includes ક્ષમતા, જ્ઞાન, क्षत्रिय and प्रार्थना. These are finite spot-checks, not exhaustive Indic shaping certification.

## PDFs and screenshots

- [PDFKit sample PDF](../outputs/brief-test-pdfkit.pdf)
- [pdfmake sample PDF](../outputs/brief-test-pdfmake.pdf)
- [Puppeteer sample PDF](../outputs/brief-test-puppeteer.pdf)
- [PDFKit screenshot](../screenshots/brief-pdfkit.png)
- [pdfmake screenshot](../screenshots/brief-pdfmake.png)
- [Puppeteer screenshot](../screenshots/brief-puppeteer.png)
- [Copilot prompt screenshot](../screenshots/copilot-prompt.png)
- [Copilot response screenshot](../screenshots/copilot-response.png)
- [Screenshot evidence notes](../screenshots/README.md)

The user visually confirmed the Gujarati/Hindi sample text. That confirmation is not represented as independent linguistic certification.

## Node 20 retained: dependency and test evidence

The original Node 20 requirement is retained. The committed package manifest and lockfile pin PDFKit 0.21.0, pdfmake 0.3.16, Puppeteer 24.43.1, puppeteer-core 24.43.1 and qrcode 1.5.4. The project minimum is Node 20.19.0. pdfmake and locked @noble packages declare Node >=20.19.0; Puppeteer 24.43.1 declares Node >=18.

- [Node 20 CI workflow](../.github/workflows/node20-compatibility.yml)
- [Node 20 all-lockfile engine checker](../scripts/check-node20-compatibility.js)
- [Lockfile licence metadata inventory script](../scripts/audit-dependency-licenses.js)

**Node 20 result: pending.** The first workflow attempt failed during dependency installation before tests ran. A corrected workflow is queued to perform clean `npm ci`, inspect every installed package's declared Node engine, run all three generators and launch Chrome through Puppeteer. Do not mark this requirement passed until the run completes successfully.

Node 20 is end-of-life. It is retained to satisfy the founder's original assessment requirement, not recommended as a new long-lived production runtime without a documented security exception and migration plan.

## Other validation

- [x86_64 and ARM64 sample-generation evidence under Node 24](https://github.com/Anshi-0/pdf-library-comparison/actions/runs/50053734813). This demonstrates sample-generation compatibility, not performance parity or Node 20 architecture coverage.
- [Concurrent benchmark workflow](https://github.com/Anshi-0/pdf-library-comparison/actions/runs/50058614493). The matrix is configured for three libraries, worker counts 1/4/8 and three repetitions. Results are pending; hosted runner memory does not certify a 1 GiB production container.
- [Benchmark methodology and cgroup memory caveats](../docs/benchmark-methodology.md)

## Known limitations disclosed

1. The original Gemini table/output was not retained; the seven candidate claims are reconstructed.
2. The five pass/fail criteria were formalised retrospectively, not preregistered.
3. Claude reviewed a draft; Copilot Chat assisted with scripts. Neither is claimed to have independently reproduced every benchmark. The AI-use log records the evidence limits.
4. The 176.81/176.89 MiB historical discrepancy is not silently resolved; its raw-value provenance remains unconfirmed.
5. Historical 300-invoice timing is sequential ARM64/Node 22.23.5 evidence, not Node 20 or concurrent x86 production evidence.
6. PDFKit/pdfmake cgroup readings conflict with Node RSS; no comparative memory ranking is claimed.
7. GST statutory compliance, real logo/QR payload validation, tax rounding, native-speaker review and exhaustive conjunct/matra testing remain business/technical acceptance tasks.
8. The licence inventory script is not yet a generated SBOM, vulnerability scan or legal opinion. Run `npm ci && npm run audit:licenses`, then manually review missing/compound licences and browser/OS components before distribution.

## Reproduction

```bash
nvm install 20.19.0
nvm use 20.19.0
npm ci
npm run check:node20
npm run test:samples
npm run audit:licenses
```

Run the sequential and concurrent benchmark scripts only in the documented isolated environments; retain raw logs and cgroup measurements alongside summaries.
