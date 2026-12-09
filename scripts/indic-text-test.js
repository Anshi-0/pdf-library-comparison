const fs = require('fs');
const path = require('path');
const PDFDocument = require('pdfkit');

const outputDir = path.join(__dirname, '..', 'outputs');
const gujaratiFont = path.join(__dirname, '..', 'fonts', 'NotoSansGujarati.ttf');
const hindiFont = path.join(__dirname, '..', 'fonts', 'NotoSansDevanagari.ttf');

for (const file of [gujaratiFont, hindiFont]) {
  if (!fs.existsSync(file)) {
    throw new Error(`Font not found: ${file}`);
  }
}

const doc = new PDFDocument({ size: 'A4', margin: 50 });
const output = fs.createWriteStream(
  path.join(outputDir, 'indic-text-test.pdf')
);

doc.pipe(output);

doc.fontSize(20).font('Helvetica-Bold')
  .text('Indic Script Rendering Test');

doc.moveDown();

doc.font(gujaratiFont).fontSize(17)
  .text('Gujarati test cases', { underline: true });

doc.moveDown(0.5);

const gujarati = [
  'ક્ષમતા',
  'જ્ઞાન',
  'પ્રાર્થના',
  'શ્રદ્ધા',
  'કિરણ',
  'ગુજરાતી ભાષા',
  'કુલ રકમ'
];

for (const text of gujarati) {
  doc.font(gujaratiFont).fontSize(16).text(text);
}

doc.moveDown();

doc.font(hindiFont).fontSize(17)
  .text('Hindi test cases', { underline: true });

doc.moveDown(0.5);

const hindi = [
  'क्षत्रिय',
  'ज्ञान',
  'प्रार्थना',
  'दृष्टि',
  'कर्म',
  'हिन्दी भाषा',
  'कुल राशि'
];

for (const text of hindi) {
  doc.font(hindiFont).fontSize(16).text(text);
}

doc.end();

output.on('finish', () => {
  console.log('Indic text test created: outputs/indic-text-test.pdf');
});
