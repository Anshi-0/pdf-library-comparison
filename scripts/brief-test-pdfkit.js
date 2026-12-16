const fs = require('fs');
const path = require('path');
const PDFDocument = require('pdfkit');
const corpus = require('./indic-corpus');

const root = path.join(__dirname, '..');
const outputDir = path.join(root, 'outputs');
const outputPath = path.join(outputDir, 'brief-test-pdfkit.pdf');
const gujaratiFont = path.join(root, 'fonts', 'NotoSansGujarati.ttf');
const hindiFont = path.join(root, 'fonts', 'NotoSansDevanagari.ttf');
const rows = [
  {
    description: corpus.gujarati.map(item => item.text).join(' · '),
    font: gujaratiFont, quantity: '8', amount: '800.00'
  },
  {
    description: corpus.devanagari.map(item => item.text).join(' · '),
    font: hindiFont, quantity: '8', amount: '1,600.00'
  },
  {
    description: 'Invoice total (INR): ₹ 2,400.00 · GST test rates: 5%, 12%, 18%',
    font: gujaratiFont, quantity: '—', amount: '2,400.00'
  }
];

async function main() {
  for (const font of [gujaratiFont, hindiFont]) {
    if (!fs.existsSync(font)) {
      throw new Error(`Required font not found: ${font}`);
    }
  }
  fs.mkdirSync(outputDir, { recursive: true });

  const doc = new PDFDocument({ size: 'A4', margin: 50 });
  const output = fs.createWriteStream(outputPath);
  const finished = new Promise((resolve, reject) => {
    output.once('finish', resolve);
    output.once('error', reject);
    doc.once('error', reject);
  });
  doc.pipe(output);

  doc.font('Helvetica-Bold').fontSize(18).text('Sample Invoice', 50, 50);
  doc.font('Helvetica').fontSize(11).text('Invoice: INV-TEST-001', 50, 82);

  const x = [50, 350, 420];
  const tableTop = 130;
  doc.font('Helvetica-Bold').fontSize(11);
  doc.text('Description', x[0], tableTop);
  doc.text('Qty', x[1], tableTop);
  doc.text('Amount', x[2], tableTop);
  doc.moveTo(50, tableTop + 22).lineTo(545, tableTop + 22).stroke();

  let y = tableTop + 30;
  rows.forEach(row => {
    doc.font(row.font).fontSize(11);
    const descriptionHeight = doc.heightOfString(row.description, { width: 285, lineGap: 2 });
    doc.text(row.description, x[0], y, { width: 285, lineGap: 2 });
    doc.font('Helvetica').fontSize(10);
    doc.text(row.quantity, x[1], y);
    doc.text(row.amount, x[2], y);
    const rowHeight = Math.max(38, descriptionHeight + 12);
    doc.moveTo(50, y + rowHeight).lineTo(545, y + rowHeight).stroke();
    y += rowHeight + 8;
  });

  doc.end();
  await finished;
  console.log(`Created ${outputPath}`);
}

main().catch(error => {
  console.error('PDFKit generation failed:', error);
  process.exitCode = 1;
});
