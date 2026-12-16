const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const outputs = [
  ['PDFKit', 'brief-test-pdfkit.pdf'],
  ['pdfmake', 'brief-test-pdfmake.pdf'],
  ['Puppeteer', 'brief-test-puppeteer.pdf']
];

let failed = false;
for (const [library, file] of outputs) {
  const fullPath = path.join(root, 'outputs', file);
  if (!fs.existsSync(fullPath)) {
    console.error(`FAIL ${library}: missing ${fullPath}`);
    failed = true;
    continue;
  }
  const data = fs.readFileSync(fullPath);
  const header = data.subarray(0, 8).toString('latin1');
  const text = data.toString('latin1');
  const pageCount = (text.match(/\/Type\s*\/Page\b/g) || []).length;
  if (!header.startsWith('%PDF-')) {
    console.error(`FAIL ${library}: invalid PDF header`);
    failed = true;
  } else if (pageCount !== 1) {
    console.error(`FAIL ${library}: expected one page, detected ${pageCount}`);
    failed = true;
  } else if (data.length < 5000) {
    console.error(`FAIL ${library}: unexpectedly small PDF (${data.length} bytes)`);
    failed = true;
  } else {
    console.log(`PASS ${library}: valid PDF header, one page, ${data.length} bytes`);
  }
}
if (failed) process.exitCode = 1;
