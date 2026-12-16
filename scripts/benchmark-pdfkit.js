
const PDFDocument = require('pdfkit');
const QRCode = require('qrcode');
const fs = require('fs');
const path = require('path');

const TOTAL = Number(process.env.TOTAL_INVOICES || 300);

const outputDir = process.env.BENCHMARK_OUTPUT_DIR || path.join(__dirname, '..', 'outputs', 'benchmarks', 'pdfkit');

const gujaratiFont = path.join(
  __dirname, '..', 'fonts', 'NotoSansGujarati.ttf'
);

const hindiFont = path.join(
  __dirname, '..', 'fonts', 'NotoSansDevanagari.ttf'
);

async function generateInvoice(number, qrImage) {
  const invoiceNo = `INV-${String(number).padStart(3, '0')}`;
  const outputPath = path.join(
    outputDir, `${invoiceNo}.pdf`
  );

  const doc = new PDFDocument({
    size: 'A4',
    margin: 50
  });

  const stream = fs.createWriteStream(outputPath);
  doc.pipe(stream);

  // Company heading and logo
  doc.circle(75, 65, 20).fill('#24476b');

  doc.fillColor('white')
    .fontSize(13)
    .text('GT', 64, 57);

  doc.fillColor('black')
    .font('Helvetica-Bold')
    .fontSize(20)
    .text('SHREE GANESH TEXTILES', 110, 50);

  doc.font('Helvetica')
    .fontSize(10)
    .text('SURAT, GUJARAT, INDIA', 110, 76);

  // Invoice details
  doc.font('Helvetica-Bold')
    .fontSize(22)
    .text('TAX INVOICE', 50, 125);

  doc.font('Helvetica')
    .fontSize(11)
    .text(`Invoice No: ${invoiceNo}`, 50, 160)
    .text('Date: 08 December 2026', 50, 177);

  // Gujarati
  doc.font(gujaratiFont)
    .fontSize(16)
    .text('શ્રી ગણેશ ટેક્સટાઇલ્સ', 50, 215);

  doc.fontSize(14)
    .text('કુલ રકમ', 50, 240);

  // Hindi
  doc.font(hindiFont)
    .fontSize(16)
    .text('श्री गणेश टेक्सटाइल्स', 50, 275);

  doc.fontSize(14)
    .text('कुल राशि', 50, 300);

  // Invoice table
  const y = 350;

  doc.font('Helvetica-Bold').fontSize(11);
  doc.text('Item', 50, y);
  doc.text('Qty', 300, y);
  doc.text('Price', 390, y);
  doc.text('Total', 480, y);

  doc.moveTo(50, y + 20)
    .lineTo(545, y + 20)
    .stroke();

  doc.font('Helvetica').fontSize(10);
  doc.text('Cotton Fabric', 50, y + 35);
  doc.text('10', 300, y + 35);
  doc.text('1245', 390, y + 35);
  doc.text('12450', 480, y + 35);

  doc.moveTo(50, y + 60)
    .lineTo(545, y + 60)
    .stroke();

  doc.font('Helvetica-Bold')
    .fontSize(15)
    .text('Grand Total: Rs. 12,450.00', 320, 440);

  // QR code
  doc.image(qrImage, 440, 500, {
    width: 90,
    height: 90
  });

  doc.font('Helvetica')
    .fontSize(9)
    .text('Scan to verify invoice', 420, 595);

  doc.end();

  await new Promise((resolve, reject) => {
    stream.on('finish', resolve);
    stream.on('error', reject);
  });
}

async function benchmark() {
  fs.mkdirSync(outputDir, { recursive: true });

  // Remove previous PDFs so a repeat run measures only this batch.
  for (const file of fs.readdirSync(outputDir)) {
    if (file.toLowerCase().endsWith('.pdf')) {
      fs.unlinkSync(path.join(outputDir, file));
    }
  }

  // Prepare the same QR image for the whole batch.
  const qrImage = await QRCode.toBuffer(
    'https://example.com/invoice/INV-001',
    { type: 'png', width: 150 }
  );

  let peakRSS = process.memoryUsage().rss;
  const baselineRSS = peakRSS;

  const monitor = setInterval(() => {
    peakRSS = Math.max(
      peakRSS,
      process.memoryUsage().rss
    );
  }, 50);

  let errors = 0;
  const start = process.hrtime.bigint();

  for (let i = 1; i <= TOTAL; i++) {
    try {
      await generateInvoice(i, qrImage);

      if (i % 50 === 0) {
        console.log(`Generated ${i}/${TOTAL} invoices`);
      }
    } catch (error) {
      errors++;
      console.error(`Invoice ${i} failed:`, error.message);
    }
  }

  const end = process.hrtime.bigint();
  clearInterval(monitor);

  const elapsedSeconds = Number(end - start) / 1e9;

  peakRSS = Math.max(
    peakRSS,
    process.memoryUsage().rss
  );

  const files = fs.readdirSync(outputDir)
    .filter(file => file.endsWith('.pdf'));

  const totalBytes = files.reduce((sum, file) => {
    return sum + fs.statSync(
      path.join(outputDir, file)
    ).size;
  }, 0);

  const report = {
    library: 'PDFKit',
    runtime: {
      node: process.version,
      platform: process.platform,
      arch: process.arch
    },
    memoryScope: 'Node.js process RSS only; excludes other processes',
    timingScope: 'Timed invoice-generation loop; setup is outside the timer',
    invoicesRequested: TOTAL,
    invoicesGenerated: files.length,
    errors,
    elapsedSeconds: Number(elapsedSeconds.toFixed(2)),
    averageSecondsPerInvoice:
      Number((elapsedSeconds / TOTAL).toFixed(4)),
    totalPDFSizeMB:
      Number((totalBytes / 1024 / 1024).toFixed(2)),
    baselineRSSMB:
      Number((baselineRSS / 1024 / 1024).toFixed(2)),
    peakRSSMB:
      Number((peakRSS / 1024 / 1024).toFixed(2)),
    targetSeconds: 600,
    targetMet:
      files.length === TOTAL &&
      errors === 0 &&
      elapsedSeconds <= 600
  };

  const reportPath = path.join(
    outputDir, 'benchmark-report.json'
  );

  fs.writeFileSync(
    reportPath,
    JSON.stringify(report, null, 2)
  );

  console.log('\nPDFKit benchmark results:');
  console.log(report);
  console.log(`\nReport saved: ${reportPath}`);
}

benchmark().catch(console.error);
