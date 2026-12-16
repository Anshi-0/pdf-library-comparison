
const puppeteer = require('puppeteer');
const QRCode = require('qrcode');
const fs = require('fs');
const path = require('path');

const TOTAL = Number(process.env.TOTAL_INVOICES || 300);
const OUTPUT_DIR = process.env.BENCHMARK_OUTPUT_DIR || path.join(__dirname, '../outputs/benchmarks/puppeteer');

const gujaratiFont = fs.readFileSync(
  path.join(__dirname, '../fonts/NotoSansGujarati.ttf')
).toString('base64');

const hindiFont = fs.readFileSync(
  path.join(__dirname, '../fonts/NotoSansDevanagari.ttf')
).toString('base64');

function makeHTML(invoiceNumber, qrImage) {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <style>
        @font-face {
          font-family: Gujarati;
          src: url(data:font/ttf;base64,${gujaratiFont}) format('truetype');
        }
        @font-face {
          font-family: Devanagari;
          src: url(data:font/ttf;base64,${hindiFont}) format('truetype');
        }
        body {
          font-family: Arial, sans-serif;
          padding: 30px;
          color: #222;
        }
        h1 { text-align: center; }
        .logo {
          font-size: 24px;
          font-weight: bold;
          border: 2px solid #222;
          display: inline-block;
          padding: 8px 14px;
        }
        .gujarati { font-family: Gujarati, sans-serif; }
        .hindi { font-family: Devanagari, sans-serif; }
        table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 20px;
        }
        th, td {
          border: 1px solid #999;
          padding: 9px;
          text-align: left;
        }
        .total {
          text-align: right;
          margin-top: 20px;
          font-weight: bold;
        }
        .qr {
          text-align: right;
          margin-top: 20px;
        }
        .qr img {
          width: 100px;
          height: 100px;
        }
      </style>
    </head>
    <body>
      <div class="logo">GT</div>
      <h1>INVOICE</h1>
      <p>Invoice Number: INV-${invoiceNumber}</p>
      <p class="gujarati">ગ્રાહકનું નામ: રાહુલ પટેલ</p>
      <p class="hindi">ग्राहक का नाम: राहुल शर्मा</p>
      <table>
        <thead>
          <tr>
            <th>Description</th>
            <th>Quantity</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Product A</td>
            <td>2</td>
            <td>₹1,000</td>
          </tr>
          <tr>
            <td>Product B</td>
            <td>1</td>
            <td>₹500</td>
          </tr>
        </tbody>
      </table>
      <p class="total">Grand Total: ₹1,500</p>
      <div class="qr">
        <img src="${qrImage}" alt="QR Code">
      </div>
    </body>
    </html>
  `;
}

async function main() {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });

  // Remove old PDFs so the size total only includes this run.
  for (const file of fs.readdirSync(OUTPUT_DIR)) {
    if (file.endsWith('.pdf')) {
      fs.unlinkSync(path.join(OUTPUT_DIR, file));
    }
  }

  // Prepare the QR code before timing the benchmark.
  const qrImage = await QRCode.toDataURL('https://example.com/invoice');

  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
  const page = await browser.newPage();

  const baselineRSS = process.memoryUsage().rss;
  let peakRSS = baselineRSS;

  const monitor = setInterval(() => {
    peakRSS = Math.max(peakRSS, process.memoryUsage().rss);
  }, 50);

  let generated = 0;
  let errors = 0;
  const start = Date.now();

  try {
    for (let i = 1; i <= TOTAL; i++) {
      try {
        const html = makeHTML(i, qrImage);

        await page.setContent(html, { waitUntil: 'load' });
        await page.evaluate(() => document.fonts.ready);

        const outputPath = path.join(
          OUTPUT_DIR,
          `invoice-${i}.pdf`
        );

        await page.pdf({
          path: outputPath,
          format: 'A4',
          printBackground: true,
          margin: {
            top: '15mm',
            bottom: '15mm',
            left: '15mm',
            right: '15mm'
          }
        });

        generated++;
      } catch (error) {
        errors++;
        console.error(`Invoice ${i} failed:`, error.message);
      }

      if (i % 50 === 0) {
        console.log(`Generated ${i}/${TOTAL} invoices`);
      }
    }
  } finally {
    clearInterval(monitor);
    await browser.close();
  }

  const elapsedSeconds = (Date.now() - start) / 1000;

  let totalBytes = 0;
  for (const file of fs.readdirSync(OUTPUT_DIR)) {
    if (file.endsWith('.pdf')) {
      totalBytes += fs.statSync(path.join(OUTPUT_DIR, file)).size;
    }
  }

  const report = {
    library: 'Puppeteer',
    runtime: { node: process.version, platform: process.platform, arch: process.arch },
    memoryScope: 'Node.js process RSS only; excludes browser child process unless separately measured by cgroup',
    timingScope: 'Timed browser/page invoice-generation loop; browser startup occurs before timer',
    invoicesRequested: TOTAL,
    invoicesGenerated: generated,
    errors,
    elapsedSeconds: Number(elapsedSeconds.toFixed(2)),
    averageSecondsPerInvoice: Number(
      (elapsedSeconds / TOTAL).toFixed(4)
    ),
    totalPDFSizeMB: Number(
      (totalBytes / (1024 * 1024)).toFixed(2)
    ),
    baselineRSSMB: Number(
      (baselineRSS / (1024 * 1024)).toFixed(2)
    ),
    peakRSSMB: Number(
      (peakRSS / (1024 * 1024)).toFixed(2)
    ),
    targetSeconds: 600,
    targetMet: generated === TOTAL && elapsedSeconds <= 600
  };

  const reportPath = path.join(
    OUTPUT_DIR,
    'benchmark-report.json'
  );

  fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));

  console.log('\nPuppeteer benchmark results:');
  console.log(report);
  console.log(`\nReport saved: ${reportPath}`);
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
