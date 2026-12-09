# Research Brief: PDF Library Selection for a Surat Invoicing Tool

## 1. Project context

The goal of this research is to select a suitable Node.js PDF-generation library for a closed-source invoicing application used by a business in Surat, Gujarat.

The application must generate invoices containing Gujarati and Hindi text, tables, a company logo, and a QR code.

## 2. Technical requirements

- Runtime: Node.js 20 (the project's specified target)
- Available memory: 1 GB RAM
- Workload: 300 invoices within 10 minutes
- Languages: Gujarati and Hindi
- Document elements: tables, logo, QR code, and Indian currency formatting
- Application licence: must be compatible with closed-source commercial software

## 3. Libraries being evaluated

1. PDFKit
2. pdfmake
3. Puppeteer

## 4. Evaluation criteria

The libraries will be compared using these criteria:

1. Licence compatibility with closed-source commercial software.
2. Maintenance activity and release history.
3. Performance for the target invoice workload.
4. Memory consumption and resource requirements.
5. Gujarati and Hindi font rendering and text shaping.
6. Support for tables, logos, and QR codes.
7. Installation requirements and browser dependencies.

## 5. Research method

I will verify claims using official documentation, GitHub repositories, package registries, release histories, and practical tests.

I will generate comparable sample invoices using each library. The tests will include Gujarati and Hindi text, a table, a logo, and a QR code. I will inspect the resulting PDFs and measure execution time and memory usage.

## 6. Expected outcome

The final recommendation will identify the library that best satisfies the project's technical and licensing requirements. All AI-generated claims will be checked against independent evidence, and uncertain claims will be clearly identified.