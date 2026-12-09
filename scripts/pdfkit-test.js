
const PDFDocument = require('pdfkit');
const QRCode = require('qrcode');
const fs = require('fs');
const path = require('path');

async function createInvoice() {
  const outputPath = path.join(
    __dirname,
    '..',
    'outputs',
    'pdfkit-invoice.pdf'
  );

  const gujaratiFont = path.join(
    __dirname, '..', 'fonts', 'NotoSansGujarati.ttf'
  );

  const hindiFont = path.join(
    __dirname, '..', 'fonts', 'NotoSansDevanagari.ttf'
  );

  const qrImage = await QRCode.toBuffer(
    'https://example.com/invoice/INV-001',
    { type: 'png', width: 150 }
  );

  const doc = new PDFDocument({
    size: 'A4',
    margin: 50
  });

  const stream = fs.createWriteStream(outputPath);
  doc.pipe(stream);

  // Company logo (simple vector design)
  doc.circle(75, 65, 20).fill('#24476b');
  doc.fillColor('white').fontSize(13)
    .text('GT', 64, 57);

  doc.fillColor('black').fontSize(20)
    .font('Helvetica-Bold')
    .text('SHREE GANESH TEXTILES', 110, 50);

  doc.fontSize(10).font('Helvetica')
    .text('SURAT, GUJARAT, INDIA', 110, 76);

  doc.moveDown(3);

  // Invoice heading
  doc.fontSize(22).font('Helvetica-Bold')
    .text('TAX INVOICE', 50, 125);

  doc.fontSize(11).font('Helvetica')
    .text('Invoice No: INV-001', 50, 160)
    .text('Date: 08 December 2026', 50, 177);

  // Gujarati text
  doc.font(gujaratiFont).fontSize(16)
    .text('શ્રી ગણેશ ટેક્સટાઇલ્સ', 50, 215);

  doc.fontSize(14)
    .text('કુલ રકમ', 50, 240);

  // Hindi text
  doc.font(hindiFont).fontSize(16)
    .text('श्री गणेश टेक्सटाइल्स', 50, 275);

  doc.fontSize(14)
    .text('कुल राशि', 50, 300);

  // Invoice table
  const tableTop = 350;
  const col = [50, 300, 390, 480];

  doc.font('Helvetica-Bold').fontSize(11);
  doc.text('Item', col[0], tableTop);
  doc.text('Qty', col[1], tableTop);
  doc.text('Price', col[2], tableTop);
  doc.text('Total', col[3], tableTop);

  doc.moveTo(50, tableTop + 20)
    .lineTo(545, tableTop + 20)
    .stroke();

  doc.font('Helvetica').fontSize(10);
  doc.text('Cotton Fabric', col[0], tableTop + 35);
  doc.text('10', col[1], tableTop + 35);
  doc.text('1245', col[2], tableTop + 35);
  doc.text('12450', col[3], tableTop + 35);

  doc.moveTo(50, tableTop + 60)
    .lineTo(545, tableTop + 60)
    .stroke();

  doc.fontSize(15).font('Helvetica-Bold')
    .text('Grand Total: Rs. 12,450.00', 320, 440);

  // QR code
  doc.image(qrImage, 440, 500, {
    width: 90,
    height: 90
  });

  doc.fontSize(9).font('Helvetica')
    .text('Scan to verify invoice', 420, 595);

  doc.end();

  await new Promise((resolve, reject) => {
    stream.on('finish', resolve);
    stream.on('error', reject);
  });

  console.log('PDF created:', outputPath);
}

createInvoice().catch(console.error);
