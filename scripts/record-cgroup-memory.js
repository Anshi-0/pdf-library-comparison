const fs = require('fs');
const path = require('path');

const library = process.argv[2];
const allowed = new Set(['pdfkit', 'pdfmake', 'puppeteer']);

if (!allowed.has(library)) {
  console.error('Usage: node scripts/record-cgroup-memory.js pdfkit|pdfmake|puppeteer');
  process.exit(2);
}

function readValue(file) {
  const value = fs.readFileSync(file, 'utf8').trim();
  return value === 'max' ? null : Number(value);
}

const cgroup = '/sys/fs/cgroup';
const peakFile = path.join(cgroup, 'memory.peak');
const maxFile = path.join(cgroup, 'memory.max');
const currentFile = path.join(cgroup, 'memory.current');

if (![peakFile, maxFile, currentFile].every(fs.existsSync)) {
  console.error('cgroup v2 memory files not found; run inside a cgroup v2 container.');
  process.exit(1);
}

const peakBytes = readValue(peakFile);
const limitBytes = readValue(maxFile);
const currentBytes = readValue(currentFile);

const result = {
  library,
  capturedAt: new Date().toISOString(),
  measurement: 'cgroup v2 whole-container memory',
  memoryPeakBytes: peakBytes,
  memoryPeakMiB: peakBytes === null ? null : Number((peakBytes / 1048576).toFixed(2)),
  memoryLimitBytes: limitBytes,
  memoryCurrentBytes: currentBytes,
  note: 'Capture this immediately after the benchmark in the same fresh container.'
};

const outputDir = path.join(__dirname, '..', 'outputs', 'benchmarks', library);
fs.mkdirSync(outputDir, { recursive: true });
const outputPath = path.join(outputDir, 'container-memory.json');
fs.writeFileSync(outputPath, JSON.stringify(result, null, 2) + '\n');

console.log(JSON.stringify(result, null, 2));
console.log(`Saved: ${outputPath}`);
