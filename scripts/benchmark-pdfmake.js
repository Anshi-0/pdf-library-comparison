
const pdfmake = require('pdfmake');
const QRCode = require('qrcode');
const fs = require('fs');
const path = require('path');

const TOTAL = Number(process.env.TOTAL_INVOICES || 300);

const outputDir = process.env.BENCHMARK_OUTPUT_DIR || path.join(__dirname, '..', 'outputs', 'benchmarks', 'pdfmake');

const gujaratiFont = path.join(
  __dirname, '..', 'fonts', 'NotoSansGujarati.ttf'
);

const hindiFont = path.join(
  __dirname, '..', 'fonts', 'NotoSansDevanagari.ttf'
);

// Register custom fonts
pdfmake.addFonts({
  Gujarati: {
    normal: gujaratiFont,
    bold: gujaratiFont,
    italics: gujaratiFont,
    bolditalics: gujaratiFont
  },
  Devanagari: {
    normal: hindiFont,
    bold: hindiFont,
    italics: hindiFont,
    bolditalics: hindiFont
  }
});

async function generateInvoice(number, qrImage) {
  const invoiceNo = `INV-${String(number).padStart(3, '0')}`;

  const outputPath = path.join(
    outputDir, `${invoiceNo}.pdf`
  );

  const docDefinition = {
    pageSize: 'A4',
    pageMargins: [50, 45, 50, 45],

    content: [
      {
        columns: [
          {
            width: 45,
            text: 'GT',
            bold: true,
            color: 'white',
            background: '#24476b',
            fontSize: 13,
            alignment: 'center',
            margin: [0, 8, 8, 0]
          },
          {
            width: '*',
            stack: [
              {
                text: 'SHREE GANESH TEXTILES',
                fontSize: 20,
                bold: true
              },
              {
                text: 'SURAT, GUJARAT, INDIA',
                fontSize: 10
              }
            ]
          }
        ]
      },

      {
        text: 'TAX INVOICE',
        fontSize: 22,
        bold: true,
        margin: [0, 45, 0, 10]
      },

      { text: `Invoice No: ${invoiceNo}`, fontSize: 11 },
      {
        text: 'Date: 08 December 2026',
        fontSize: 11,
        margin: [0, 4, 0, 25]
      },

      {
        text: 'શ્રી ગણેશ ટેક્સટાઇલ્સ',
        font: 'Gujarati',
        fontSize: 16,
        margin: [0, 0, 0, 8]
      },
      {
        text: 'કુલ રકમ',
        font: 'Gujarati',
        fontSize: 14,
        margin: [0, 0, 0, 15]
      },

      {
        text: 'श्री गणेश टेक्सटाइल्स',
        font: 'Devanagari',
        fontSize: 16,
        margin: [0, 0, 0, 8]
      },
      {
        text: 'कुल राशि',
        font: 'Devanagari',
        fontSize: 14,
        margin: [0, 0, 0, 25]
      },

      {
        table: {
          headerRows: 1,
          widths: ['*', 45, 65, 75],
          body: [
            [
              { text: 'Item', bold: true },
              { text: 'Qty', bold: true },
              { text: 'Price', bold: true },
              { text: 'Total', bold: true }
            ],
            ['Cotton Fabric', '10', '1245', '12450']
          ]
        },
        layout: 'lightHorizontalLines'
      },

      {
        text: 'Grand Total: ₹12,450.00',
        font: 'Gujarati',
        fontSize: 15,
        bold: true,
        alignment: 'right',
        margin: [0, 30, 0, 35]
      },

      {
        image: qrImage,
        width: 90,
        alignment: 'right'
      },
      {
        text: 'Scan to verify invoice',
        fontSize: 9,
        alignment: 'right',
        margin: [0, 5, 0, 0]
      }
    ],

    defaultStyle: {
      font: 'Gujarati',
      fontSize: 11
    }
  };

  await pdfmake.createPdf(docDefinition).write(outputPath);
}

async function benchmark() {
  fs.mkdirSync(outputDir, { recursive: true });

  // Remove previous PDF files to avoid counting stale results.
  for (const file of fs.readdirSync(outputDir)) {
    if (file.endsWith('.pdf')) {
      fs.unlinkSync(path.join(outputDir, file));
    }
  }

  // Prepare QR code before timing.
  const qrImage = await QRCode.toDataURL(
    'https://example.com/invoice/INV-001',
    { width: 150 }
  );

  const baselineRSS = process.memoryUsage().rss;
  let peakRSS = baselineRSS;
  let errors = 0;

  const monitor = setInterval(() => {
    peakRSS = Math.max(
      peakRSS,
      process.memoryUsage().rss
    );
  }, 50);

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

  peakRSS = Math.max(
    peakRSS,
    process.memoryUsage().rss
  );

  const elapsedSeconds = Number(end - start) / 1e9;

  const files = fs.readdirSync(outputDir)
    .filter(file => file.endsWith('.pdf'));

  const totalBytes = files.reduce((sum, file) => {
    return sum + fs.statSync(
      path.join(outputDir, file)
    ).size;
  }, 0);

  const report = {
    library: 'pdfmake',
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

  console.log('\npdfmake benchmark results:');
  console.log(report);
  console.log(`\nReport saved: ${reportPath}`);
}

benchmark().catch(console.error);
