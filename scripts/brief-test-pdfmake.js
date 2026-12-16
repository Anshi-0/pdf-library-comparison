const fs = require('fs');
const path = require('path');
const pdfmake = require('pdfmake');
const corpus = require('./indic-corpus');

const root = path.join(__dirname, '..');
const outputDir = path.join(root, 'outputs');
const outputPath = path.join(outputDir, 'brief-test-pdfmake.pdf');
const gujaratiFont = path.join(root, 'fonts', 'NotoSansGujarati.ttf');
const hindiFont = path.join(root, 'fonts', 'NotoSansDevanagari.ttf');
const rows = [
  {
    description: corpus.gujarati.map(item => item.text).join(' · '),
    font: 'Gujarati', quantity: '8', amount: '800.00'
  },
  {
    description: corpus.devanagari.map(item => item.text).join(' · '),
    font: 'Devanagari', quantity: '8', amount: '1,600.00'
  },
  {
    description: 'Invoice total (INR): ₹ 2,400.00 · GST test rates: 5%, 12%, 18%',
    font: 'Gujarati', quantity: '—', amount: '2,400.00'
  }
];

async function main() {
  for (const font of [gujaratiFont, hindiFont]) {
    if (!fs.existsSync(font)) {
      throw new Error(`Required font not found: ${font}`);
    }
  }
  fs.mkdirSync(outputDir, { recursive: true });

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

  const definition = {
    pageSize: 'A4',
    pageMargins: [50, 50, 50, 50],
    content: [
      { text: 'Sample Invoice', fontSize: 18, bold: true, margin: [0, 0, 0, 8] },
      { text: 'Invoice: INV-TEST-001', fontSize: 11, margin: [0, 0, 0, 24] },
      {
        table: {
          headerRows: 1,
          widths: ['*', 60, 90],
          body: [
            [
              { text: 'Description', bold: true },
              { text: 'Qty', bold: true },
              { text: 'Amount', bold: true }
            ],
            ...rows.map(row => [
              { text: row.description, font: row.font },
              row.quantity,
              row.amount
            ])
          ]
        },
        layout: 'lightHorizontalLines'
      }
    ],
    defaultStyle: { font: 'Gujarati', fontSize: 11 }
  };

  await pdfmake.createPdf(definition).write(outputPath);
  console.log(`Created ${outputPath}`);
}

main().catch(error => {
  console.error('pdfmake generation failed:', error);
  process.exitCode = 1;
});
