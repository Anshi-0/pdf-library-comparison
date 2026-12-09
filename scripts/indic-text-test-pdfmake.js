const pdfmake = require('pdfmake');
const path = require('path');

async function main() {
  const outputPath = path.join(
    __dirname, '..', 'outputs', 'indic-text-test-pdfmake.pdf'
  );

  const gujaratiFont = path.join(
    __dirname, '..', 'fonts', 'NotoSansGujarati.ttf'
  );

  const hindiFont = path.join(
    __dirname, '..', 'fonts', 'NotoSansDevanagari.ttf'
  );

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

  const gujarati = [
    'ક્ષમતા',
    'જ્ઞાન',
    'પ્રાર્થના',
    'શ્રદ્ધા',
    'કિરણ',
    'ગુજરાતી ભાષા',
    'કુલ રકમ'
  ];

  const hindi = [
    'क्षत्रिय',
    'ज्ञान',
    'प्रार्थना',
    'दृष्टि',
    'कर्म',
    'हिन्दी भाषा',
    'कुल राशि'
  ];

  const content = [
    { text: 'Indic Script Rendering Test', font: 'Gujarati', fontSize: 20, margin: [0, 0, 0, 20] },
    { text: 'Gujarati test cases', font: 'Gujarati', fontSize: 17, decoration: 'underline', margin: [0, 0, 0, 8] },
    ...gujarati.map(text => ({
      text,
      font: 'Gujarati',
      fontSize: 16,
      margin: [0, 0, 0, 5]
    })),
    { text: 'Hindi test cases', font: 'Devanagari', fontSize: 17, decoration: 'underline', margin: [0, 15, 0, 8] },
    ...hindi.map(text => ({
      text,
      font: 'Devanagari',
      fontSize: 16,
      margin: [0, 0, 0, 5]
    }))
  ];

  const definition = {
    pageSize: 'A4',
    pageMargins: [50, 50, 50, 50],
    content,
    defaultStyle: {
      font: 'Gujarati',
      fontSize: 12
    }
  };

  await pdfmake.createPdf(definition).write(outputPath);
  console.log('Created:', outputPath);
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
