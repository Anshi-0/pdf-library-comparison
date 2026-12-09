# Benchmark Methodology and Limitations

## Workload
Each script attempts to generate 300 A4 invoice PDFs sequentially. Each invoice includes Gujarati and Hindi text, a table, a stylized text/vector logo, and a QR code. QR data is prepared before the timed generation loop.

## Timing
The recorded Docker times are 22.12 s (PDFKit), 24.08 s (pdfmake), and 32.75 s (Puppeteer). These are historical values from the uploaded benchmark JSON and research notes. The Puppeteer browser launch is outside the timed loop. The tests are sequential, not concurrent.

## Memory
The scripts' `process.memoryUsage().rss` measurements describe the Node.js process, not the full container. For Puppeteer, Node RSS excludes the separate Chrome process. The cgroup v2 `memory.peak` measurement is the relevant whole-container metric. Record it from the same fresh container run and preserve the raw output.

The previously reported PDFKit cgroup peak (67.60 MiB) is lower than its Node RSS (107.30 MB). Do not compare these values as though they were identical metrics. Re-run and retain raw measurements before drawing a memory ranking.

## File counts
The canonical benchmark outputs should contain exactly 300 invoice PDFs per library. Extra alternate-run PDFs found in the uploaded ZIP have been moved to `outputs/extra-run-archive/` so they are retained but are not counted as part of the canonical batch.

## Rendering
A sample-level visual check is not proof of comprehensive Gujarati/Hindi shaping. Include representative conjuncts, vowel signs, reph/half-forms, line wrapping and mixed-script currency examples in the next QA pass.
