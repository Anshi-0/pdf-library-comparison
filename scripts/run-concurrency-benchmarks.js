const { spawn } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const TOTAL = Number(process.env.TOTAL_INVOICES || 300);
const WORKERS = (process.env.CONCURRENCY_LEVELS || '1,4,8').split(',').map(Number);
const REPEATS = Number(process.env.REPEATS || 1);
const LIBRARIES = (process.env.LIBRARIES || 'pdfkit,pdfmake,puppeteer').split(',');
const RUN_LABEL = process.env.RUN_LABEL || 'manual';
const RESULTS = path.join(ROOT, 'outputs', 'concurrency', RUN_LABEL, `${process.platform}-${process.arch}-node-${process.versions.node}`);
const SCRIPTS = {
  pdfkit: path.join(__dirname, 'benchmark-pdfkit.js'),
  pdfmake: path.join(__dirname, 'benchmark-pdfmake.js'),
  puppeteer: path.join(__dirname, 'benchmark-puppeteer.js')
};

function readCgroupPeak() {
  for (const file of ['/sys/fs/cgroup/memory.peak', '/sys/fs/cgroup/memory/memory.max_usage_in_bytes']) {
    try {
      const raw = fs.readFileSync(file, 'utf8').trim();
      if (/^\\d+$/.test(raw)) return Number(raw) / 1024 / 1024;
    } catch (_) {}
  }
  return null;
}

function runWorker(library, runId, worker, invoices) {
  const outputDir = path.join(RESULTS, library, runId, `worker-${worker}`);
  fs.mkdirSync(outputDir, { recursive: true });
  return new Promise(resolve => {
    const start = process.hrtime.bigint();
    const child = spawn(process.execPath, [SCRIPTS[library]], {
      cwd: ROOT,
      env: { ...process.env, TOTAL_INVOICES: String(invoices), BENCHMARK_OUTPUT_DIR: outputDir },
      stdio: ['ignore', 'pipe', 'pipe']
    });
    let stdout = '';
    let stderr = '';
    child.stdout.on('data', chunk => { stdout += chunk.toString(); });
    child.stderr.on('data', chunk => { stderr += chunk.toString(); });
    child.on('close', code => {
      const elapsedSeconds = Number(process.hrtime.bigint() - start) / 1e9;
      const reportPath = path.join(outputDir, 'benchmark-report.json');
      let report = null;
      try { report = JSON.parse(fs.readFileSync(reportPath, 'utf8')); } catch (_) {}
      resolve({ worker, invoicesRequested: invoices, exitCode: code, elapsedSeconds, report, stdout, stderr });
    });
    child.on('error', error => resolve({ worker, invoicesRequested: invoices, exitCode: -1, error: error.message }));
  });
}

async function main() {
  fs.mkdirSync(RESULTS, { recursive: true });
  const allResults = [];
  for (const library of LIBRARIES) {
    if (!SCRIPTS[library]) throw new Error(`Unknown library: ${library}`);
    for (const concurrency of WORKERS) {
      if (!Number.isInteger(concurrency) || concurrency < 1 || concurrency > TOTAL) throw new Error(`Invalid concurrency: ${concurrency}`);
      for (let repeat = 1; repeat <= REPEATS; repeat++) {
        const runId = `c${concurrency}-repeat${repeat}`;
        const before = process.hrtime.bigint();
        const cgroupBeforeMB = readCgroupPeak();
        const allocations = Array.from({ length: concurrency }, (_, i) => Math.floor(TOTAL / concurrency) + (i < TOTAL % concurrency ? 1 : 0));
        const workers = await Promise.all(allocations.map((count, i) => runWorker(library, runId, i + 1, count)));
        const elapsedSeconds = Number(process.hrtime.bigint() - before) / 1e9;
        const cgroupAfterMB = readCgroupPeak();
        const generated = workers.reduce((sum, w) => sum + (w.report?.invoicesGenerated ?? w.report?.generated ?? 0), 0);
        const errors = workers.reduce((sum, w) => sum + (w.report?.errors ?? (w.exitCode === 0 ? 0 : 1)), 0);
        const report = {
          library, totalInvoices: TOTAL, concurrency, repeat, workers: workers.length,
          invoicesGenerated: generated, errors, elapsedSeconds: Number(elapsedSeconds.toFixed(3)),
          invoicesPerSecond: Number((generated / elapsedSeconds).toFixed(3)),
          targetSeconds: 600, targetMet: generated === TOTAL && errors === 0 && elapsedSeconds <= 600,
          runtime: { node: process.version, platform: process.platform, arch: process.arch, cpus: os.cpus().length },
          memory: { scope: 'Per-worker Node RSS from worker reports; cgroup peak is whole-container lifetime high-water mark; it is comparable only in a fresh, isolated container run', workerPeakRSSMB: workers.map(w => w.report?.peakRSSMB ?? null), cgroupPeakMB: cgroupAfterMB, cgroupPeakBeforeMB: cgroupBeforeMB },
          workerResults: workers.map(w => ({ worker: w.worker, requested: w.invoicesRequested, generated: w.report?.invoicesGenerated ?? w.report?.generated ?? 0, errors: w.report?.errors ?? (w.exitCode === 0 ? 0 : 1), elapsedSeconds: Number(w.elapsedSeconds.toFixed(3)), peakRSSMB: w.report?.peakRSSMB ?? null, exitCode: w.exitCode, error: w.error }))
        };
        const out = path.join(RESULTS, library, runId);
        fs.mkdirSync(out, { recursive: true });
        fs.writeFileSync(path.join(out, 'concurrency-report.json'), JSON.stringify(report, null, 2));
        allResults.push(report);
        console.log(JSON.stringify({ library, concurrency, repeat, generated, errors, elapsedSeconds: report.elapsedSeconds, invoicesPerSecond: report.invoicesPerSecond, cgroupPeakMB: cgroupAfterMB }));
        if (!report.targetMet) process.exitCode = 1;
      }
    }
  }
  const summaryPath = path.join(RESULTS, 'concurrency-summary.json');
  fs.writeFileSync(summaryPath, JSON.stringify({ generatedAt: new Date().toISOString(), totalInvoicesPerRun: TOTAL, repeats: REPEATS, levels: WORKERS, results: allResults }, null, 2));
  console.log(`Saved concurrency results: ${summaryPath}`);
}

main().catch(error => { console.error(error); process.exitCode = 1; });