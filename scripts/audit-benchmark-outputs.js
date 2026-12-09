const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const checks = [
  { library: 'pdfkit', pattern: /^INV-\d{3}\.pdf$/i },
  { library: 'pdfmake', pattern: /^INV-\d{3}\.pdf$/i },
  { library: 'puppeteer', pattern: /^invoice-\d+\.pdf$/i }
];

let failed = false;

for (const check of checks) {
  const dir = path.join(root, 'outputs', 'benchmarks', check.library);
  const reportPath = path.join(dir, 'benchmark-report.json');

  if (!fs.existsSync(dir) || !fs.existsSync(reportPath)) {
    console.error(`[FAIL] ${check.library}: output directory or report missing`);
    failed = true;
    continue;
  }

  const allPdfs = fs.readdirSync(dir).filter((f) => /\.pdf$/i.test(f));
  const canonical = allPdfs.filter((f) => check.pattern.test(f));
  const extras = allPdfs.filter((f) => !check.pattern.test(f));
  const report = JSON.parse(fs.readFileSync(reportPath, 'utf8'));

  const ok =
    canonical.length === 300 &&
    report.invoicesRequested === 300 &&
    report.invoicesGenerated === 300 &&
    report.errors === 0 &&
    report.targetMet === true;

  console.log(`${ok ? '[PASS]' : '[FAIL]'} ${check.library}`);
  console.log(`  canonical PDFs: ${canonical.length}`);
  console.log(`  noncanonical PDFs: ${extras.length}`);
  console.log(`  report generated/errors: ${report.invoicesGenerated}/${report.errors}`);
  if (extras.length) console.log(`  extras: ${extras.slice(0, 10).join(', ')}`);
  if (!ok) failed = true;
}

if (failed) {
  console.error('\nOutput audit failed. Fix the listed issue(s) and rerun.');
  process.exitCode = 1;
} else {
  console.log('\nAll three benchmark output folders match the expected 300-PDF reports.');
}
