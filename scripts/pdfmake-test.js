
const pdfmake = require('pdfmake');
const QRCode = require('qrcode');
const path = require('path');

async function createInvoice() {
  const outputPath = path.join(
    __dirname, '..', 'outputs', 'pdfmake-invoice.pdf'
  );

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

  // Generate QR code
  const qrImage = await QRCode.toDataURL(
    'https://example.com/invoice/INV-001',
    { width: 150 }
  );

  const docDefinition = {
    pageSize: 'A4',
    pageMargins: [50, 45, 50, 45],

    content: [
      // Company logo and heading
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

      { text: 'TAX INVOICE', fontSize: 22, bold: true, margin: [0, 45, 0, 10] },

      { text: 'Invoice No: INV-001', fontSize: 11 },
      { text: 'Date: 08 December 2026', fontSize: 11, margin: [0, 4, 0, 25] },

      // Gujarati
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

      // Hindi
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

      // Invoice table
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

      // Grand total
      {
        text: 'Grand Total: ₹12,450.00',
        font: 'Devanagari',
        fontSize: 15,
        bold: true,
        alignment: 'right',
        margin: [0, 30, 0, 35]
      },

      // QR code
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

  console.log('PDF created:', outputPath);
}

createInvoice().catch(error => {
  console.error('PDF generation failed:', error);
});
