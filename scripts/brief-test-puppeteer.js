const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer');
const corpus = require('./indic-corpus');

const root = path.join(__dirname, '..');
const outputDir = path.join(root, 'outputs');
const outputPath = path.join(outputDir, 'brief-test-puppeteer.pdf');
const gujaratiPath = path.join(root, 'fonts', 'NotoSansGujarati.ttf');
const hindiPath = path.join(root, 'fonts', 'NotoSansDevanagari.ttf');
const rows = [
  {
    description: corpus.gujarati.map(item => item.text).join(' · '),
    language: 'gujarati', quantity: '8', amount: '800.00'
  },
  {
    description: corpus.devanagari.map(item => item.text).join(' · '),
    language: 'hindi', quantity: '8', amount: '1,600.00'
  },
  {
    description: 'Invoice total (INR): ₹ 2,400.00 · GST test rates: 5%, 12%, 18%',
    language: 'latin', quantity: '—', amount: '2,400.00'
  }
];

async function main() {
  for (const font of [gujaratiPath, hindiPath]) {
    if (!fs.existsSync(font)) {
      throw new Error(`Required font not found: ${font}`);
    }
  }
  fs.mkdirSync(outputDir, { recursive: true });

  const gujaratiFont = fs.readFileSync(gujaratiPath).toString('base64');
  const hindiFont = fs.readFileSync(hindiPath).toString('base64');
  const tableRows = rows.map(row => `
    <tr>
      <td class="${row.language}">${row.description}</td>
      <td>${row.quantity}</td>
      <td>${row.amount}</td>
    </tr>
  `).join('');
  const html = `<!doctype html>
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
          body { font-family: Arial, sans-serif; color: #222; }
          td { overflow-wrap: anywhere; }
          h1 { font-size: 18px; margin-bottom: 8px; }
          .invoice-number { font-size: 11px; margin-bottom: 24px; }
          table { width: 100%; border-collapse: collapse; font-size: 11px; }
          th, td { padding: 8px; border-bottom: 1px solid #999; text-align: left; }
          .gujarati { font-family: Gujarati, sans-serif; font-size: 13px; }
          .hindi { font-family: Devanagari, sans-serif; font-size: 13px; }
          .latin { font-family: Arial, sans-serif; font-size: 11px; }
        </style>
      </head>
      <body>
        <h1>Sample Invoice</h1>
        <div class="invoice-number">Invoice: INV-TEST-001</div>
        <table>
          <thead><tr><th>Description</th><th>Qty</th><th>Amount</th></tr></thead>
          <tbody>${tableRows}</tbody>
        </table>
      </body>
    </html>`;

  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  try {
    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: 'load' });
    const loadedFonts = await page.evaluate(async () => {
      const gujarati = await document.fonts.load('13px Gujarati');
      const devanagari = await document.fonts.load('13px Devanagari');
      await document.fonts.ready;
      return {
        gujarati: gujarati.length > 0 && document.fonts.check('13px Gujarati'),
        devanagari: devanagari.length > 0 && document.fonts.check('13px Devanagari')
      };
    });
    if (!loadedFonts.gujarati || !loadedFonts.devanagari) {
      throw new Error(`Could not load both local fonts: ${JSON.stringify(loadedFonts)}`);
    }

    await page.pdf({
      path: outputPath,
      format: 'A4',
      printBackground: true,
      margin: { top: '50px', right: '50px', bottom: '50px', left: '50px' }
    });
  } finally {
    await browser.close();
  }
  console.log(`Created ${outputPath}`);
}

main().catch(error => {
  console.error('Puppeteer generation failed:', error);
  process.exitCode = 1;
});
