
const puppeteer = require('puppeteer');
const QRCode = require('qrcode');
const fs = require('fs');
const path = require('path');

async function createInvoice() {
  const outputPath = path.join(
    __dirname, '..', 'outputs', 'puppeteer-invoice.pdf'
  );

  const gujaratiFont = fs.readFileSync(
    path.join(__dirname, '..', 'fonts', 'NotoSansGujarati.ttf')
  ).toString('base64');

  const hindiFont = fs.readFileSync(
    path.join(__dirname, '..', 'fonts', 'NotoSansDevanagari.ttf')
  ).toString('base64');

  const qrImage = await QRCode.toDataURL(
    'https://example.com/invoice/INV-001',
    { width: 150 }
  );

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <style>
        @font-face {
          font-family: Gujarati;
          src: url(data:font/ttf;base64,${gujaratiFont});
        }

        @font-face {
          font-family: Devanagari;
          src: url(data:font/ttf;base64,${hindiFont});
        }

        body {
          font-family: Arial, sans-serif;
          padding: 35px;
          color: #222;
        }

        .header {
          display: flex;
          align-items: center;
          gap: 15px;
        }

        .logo {
          background: #24476b;
          color: white;
          width: 42px;
          height: 42px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
        }

        h1 { font-size: 22px; margin: 0; }
        .subtitle { font-size: 12px; margin-top: 5px; }

        h2 {
          margin-top: 45px;
          font-size: 23px;
        }

        .indic {
          font-size: 17px;
          margin: 18px 0;
        }

        .gujarati { font-family: Gujarati, sans-serif; }
        .hindi { font-family: Devanagari, sans-serif; }

        table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 35px;
        }

        th, td {
          text-align: left;
          padding: 12px 8px;
          border-bottom: 1px solid #999;
        }

        .total {
          text-align: right;
          margin-top: 35px;
          font-size: 18px;
          font-weight: bold;
        }

        .qr {
          text-align: right;
          margin-top: 65px;
        }

        .qr img { width: 90px; }
        .qr p { font-size: 11px; }
      </style>
    </head>

    <body>
      <div class="header">
        <div class="logo">GT</div>
        <div>
          <h1>SHREE GANESH TEXTILES</h1>
          <div class="subtitle">SURAT, GUJARAT, INDIA</div>
        </div>
      </div>

      <h2>TAX INVOICE</h2>

      <p>Invoice No: INV-001</p>
      <p>Date: 08 December 2026</p>

      <p class="indic gujarati">શ્રી ગણેશ ટેક્સટાઇલ્સ</p>
      <p class="indic gujarati">કુલ રકમ</p>

      <p class="indic hindi">श्री गणेश टेक्सटाइल्स</p>
      <p class="indic hindi">कुल राशि</p>

      <table>
        <thead>
          <tr>
            <th>Item</th>
            <th>Qty</th>
            <th>Price</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Cotton Fabric</td>
            <td>10</td>
            <td>1245</td>
            <td>12450</td>
          </tr>
        </tbody>
      </table>

      <div class="total">Grand Total: ₹12,450.00</div>

      <div class="qr">
        <img src="${qrImage}" alt="Invoice QR code">
        <p>Scan to verify invoice</p>
      </div>
    </body>
    </html>
  `;

  const browser = await puppeteer.launch({
    headless: true
  });

  try {
    const page = await browser.newPage();

    await page.setContent(html, {
      waitUntil: 'load'
    });

    await page.evaluate(() => document.fonts.ready);

    await page.pdf({
      path: outputPath,
      format: 'A4',
      printBackground: true,
      margin: {
        top: '15mm',
        bottom: '15mm',
        left: '10mm',
        right: '10mm'
      }
    });

    console.log('PDF created:', outputPath);
  } finally {
    await browser.close();
  }
}

createInvoice().catch(console.error);
