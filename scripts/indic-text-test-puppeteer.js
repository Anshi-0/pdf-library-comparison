const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

async function main() {
  const outputPath = path.join(
    __dirname, '..', 'outputs', 'indic-text-test-puppeteer.pdf'
  );

  const gujaratiFont = fs.readFileSync(
    path.join(__dirname, '..', 'fonts', 'NotoSansGujarati.ttf')
  ).toString('base64');

  const hindiFont = fs.readFileSync(
    path.join(__dirname, '..', 'fonts', 'NotoSansDevanagari.ttf')
  ).toString('base64');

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

  const gujaratiHtml = gujarati
    .map(text => `<p class="gujarati">${text}</p>`)
    .join('');

  const hindiHtml = hindi
    .map(text => `<p class="hindi">${text}</p>`)
    .join('');

  const html = `
    <!DOCTYPE html>
    <html lang="en">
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
          padding: 35px;
          color: #222;
          font-family: Arial, sans-serif;
        }

        h1 { font-size: 22px; }
        h2 { font-size: 18px; margin-top: 25px; }

        p {
          font-size: 17px;
          margin: 9px 0;
        }

        .gujarati { font-family: Gujarati, sans-serif; }
        .hindi { font-family: Devanagari, sans-serif; }
      </style>
    </head>
    <body>
      <h1>Indic Script Rendering Test</h1>
      <h2>Gujarati test cases</h2>
      ${gujaratiHtml}
      <h2>Hindi test cases</h2>
      ${hindiHtml}
    </body>
    </html>
  `;

  const browser = await puppeteer.launch({ headless: true });

  try {
    const page = await browser.newPage();

    await page.setContent(html, { waitUntil: 'load' });

    const fontStatus = await page.evaluate(async () => {
      await document.fonts.ready;

      return {
        gujarati: document.fonts.check('17px Gujarati'),
        hindi: document.fonts.check('17px Devanagari')
      };
    });

    console.log('Font loading status:', fontStatus);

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

    console.log('Created:', outputPath);
  } finally {
    await browser.close();
  }
}

main().catch(error => {
  console.error('Puppeteer Indic test failed:', error);
  process.exitCode = 1;
});
