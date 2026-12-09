const fs = require('fs');
const path = require('path');
const PDFDocument = require('pdfkit');

const root = path.join(__dirname, '..');
const outputDir = path.join(root, 'outputs');
const outputPath = path.join(outputDir, 'brief-test-pdfkit.pdf');
const gujaratiFont = path.join(root, 'fonts', 'NotoSansGujarati.ttf');
const hindiFont = path.join(root, 'fonts', 'NotoSansDevanagari.ttf');
const rows = [
  { description: 'ક્ષમતા', font: gujaratiFont, quantity: '2', amount: '1200' },
  { description: 'જ્ઞાન', font: gujaratiFont, quantity: '1', amount: '850' },
  {
    description: 'क्षत्रिय / प्रार्थना',
    font: hindiFont,
    quantity: '3',
    amount: '500'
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

  rows.forEach((row, index) => {
    const y = tableTop + 34 + index * 38;
    doc.font(row.font).fontSize(13).text(row.description, x[0], y);
    doc.font('Helvetica').fontSize(11);
    doc.text(row.quantity, x[1], y);
    doc.text(row.amount, x[2], y);
    doc.moveTo(50, y + 26).lineTo(545, y + 26).stroke();
  });

  doc.end();
  await finished;
  console.log(`Created ${outputPath}`);
}

main().catch(error => {
  console.error('PDFKit generation failed:', error);
  process.exitCode = 1;
});
