# Visual evidence inventory

The screenshots listed here are existing image files in this repository, captured from the generated PDF outputs or the Copilot Chat workflow. They are not mockups. The three brief-test screenshots were recorded as macOS Preview inspections of the corresponding one-page A4 PDFs.

## Brief-specific three-row PDFs

| Library | Generated PDF | Screenshot | Test content |
|---|---|---|---|
| PDFKit | [brief-test-pdfkit.pdf](../outputs/brief-test-pdfkit.pdf) | [brief-pdfkit.png](brief-pdfkit.png) | Gujarati ક્ષમતા, જ્ઞાન; Hindi क्षत्रिय, प्रार्थना; three invoice data rows |
| pdfmake | [brief-test-pdfmake.pdf](../outputs/brief-test-pdfmake.pdf) | [brief-pdfmake.png](brief-pdfmake.png) | Same four strings and three invoice data rows |
| Puppeteer | [brief-test-puppeteer.pdf](../outputs/brief-test-puppeteer.pdf) | [brief-puppeteer.png](brief-puppeteer.png) | Same four strings and three invoice data rows |

## Additional rendered invoice / Indic screenshots

| Library | Indic screenshot | Invoice screenshot |
|---|---|---|
| PDFKit | [indic-pdfkit.png](indic-pdfkit.png) | [pdfkit-invoice.png](pdfkit-invoice.png) |
| pdfmake | [indic-pdfmake.png](indic-pdfmake.png) | [pdfmake-invoice.png](pdfmake-invoice.png) |
| Puppeteer | [indic-puppeteer.png](indic-puppeteer.png) | [puppeteer-invoice.png](puppeteer-invoice.png) |

## AI-assisted script evidence

- [copilot-prompt.png](copilot-prompt.png) — prompt screenshot.
- [copilot-response.png](copilot-response.png) — response screenshot.

## Interpretation and limits

- The recorded brief-test visual inspection was performed in macOS Preview. The repository does not contain a browser-vs-PDF side-by-side comparison.
- The four strings are useful samples but do not constitute an exhaustive Gujarati/Hindi conjunct, reph, half-form, matra-positioning, mixed-script, or fallback-font test corpus.
- No native Gujarati/Hindi reader sign-off is recorded. Do not describe the Indic verdict as a full pass.
- The screenshot files do not, by themselves, prove that a real business logo, valid GST e-invoice QR/IRN payload, INR formatting, or GST tax calculations were accepted.
- For the scripts, generated PDFs, test commands and limitations, see [submission evidence index](../submission/DELIVERABLES.md) and [AI-use log](../ai-use-log.md).
