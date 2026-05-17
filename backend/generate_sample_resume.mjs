import PDFDocument from 'pdfkit'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const outputPath = path.join(__dirname, '..', 'sample_finance_resume.pdf')

await new Promise((resolve, reject) => {
  const doc = new PDFDocument({ margin: 50 })
  const stream = fs.createWriteStream(outputPath)
  doc.pipe(stream)
  stream.on('finish', resolve)
  stream.on('error', reject)

  // ── HEADER ───────────────────────────────────────────────────────────
  doc.fontSize(22).font('Helvetica-Bold').text('PRIYA SHARMA', { align: 'center' })
  doc.fontSize(11).font('Helvetica').fillColor('#444')
    .text('priya.sharma@email.com  |  +91 98765 43210  |  LinkedIn: linkedin.com/in/priyasharma  |  Mumbai, India', { align: 'center' })
  doc.moveDown(0.5)
  doc.moveTo(50, doc.y).lineTo(560, doc.y).strokeColor('#2255aa').stroke()
  doc.moveDown(0.5)

  // ── OBJECTIVE ────────────────────────────────────────────────────────
  doc.fillColor('#000')
  doc.fontSize(13).font('Helvetica-Bold').text('CAREER OBJECTIVE')
  doc.moveDown(0.2)
  doc.fontSize(10).font('Helvetica')
    .text('A results-driven finance professional with 3+ years of experience in financial analysis, GST/TDS compliance, and financial reporting. Seeking a challenging role as a Financial Analyst or Accountant where I can leverage my expertise in Tally ERP, Advanced Excel, and SAP FICO to drive organizational growth.')
  doc.moveDown(0.7)

  const sectionHeader = (title) => {
    doc.fontSize(13).font('Helvetica-Bold').fillColor('#000').text(title)
    doc.moveDown(0.1)
    doc.moveTo(50, doc.y).lineTo(560, doc.y).strokeColor('#aaa').stroke()
    doc.moveDown(0.3)
  }

  // ── WORK EXPERIENCE ───────────────────────────────────────────────────
  sectionHeader('WORK EXPERIENCE')

  doc.fontSize(11).font('Helvetica-Bold').fillColor('#000').text('Senior Finance Executive')
  doc.fontSize(10).font('Helvetica').fillColor('#444').text('Reliance Capital Ltd., Mumbai  |  June 2022 – Present')
  doc.fillColor('#000').moveDown(0.2)
  ;[
    'Prepared monthly MIS Reporting and Variance Analysis reports, reducing reporting errors by 18%.',
    'Managed GST filings (GSTR-1, GSTR-3B) and TDS deductions across 6 cost centers.',
    'Conducted Ratio Analysis and ROI calculations to support investment decisions worth Rs. 5 crore.',
    'Built dynamic financial models in Advanced Excel using VBA macros, cutting analysis time by 30%.',
    'Assisted in Budgeting and Forecasting exercises, collaborating with cross-functional teams.',
    'Performed Auditing of vendor invoices ensuring compliance with Income Tax and GST regulations.',
  ].forEach(pt => doc.fontSize(10).font('Helvetica').fillColor('#000').text(`• ${pt}`))
  doc.moveDown(0.5)

  doc.fontSize(11).font('Helvetica-Bold').fillColor('#000').text('Accounts Executive')
  doc.fontSize(10).font('Helvetica').fillColor('#444').text('HDFC AMC Pvt. Ltd., Pune  |  July 2020 – May 2022')
  doc.fillColor('#000').moveDown(0.2)
  ;[
    'Managed end-to-end Bookkeeping using Tally ERP 9 for a portfolio of 12 client accounts.',
    'Prepared Balance Sheet, P&L statements, and Cash Flow statements on a quarterly basis.',
    'Processed payroll and TDS returns (Form 24Q/26Q) for 150+ employees.',
    'Collaborated with auditors for statutory and internal Auditing processes.',
    'Handled Cost Accounting and Depreciation schedules as per Companies Act 2013.',
    'Improved invoice tracking efficiency by 25% using QuickBooks integrations.',
  ].forEach(pt => doc.fontSize(10).font('Helvetica').fillColor('#000').text(`• ${pt}`))
  doc.moveDown(0.7)

  // ── EDUCATION ─────────────────────────────────────────────────────────
  sectionHeader('EDUCATION')
  doc.fontSize(11).font('Helvetica-Bold').fillColor('#000').text('MBA – Finance (Dual Specialization)')
  doc.fontSize(10).font('Helvetica').text('Symbiosis Institute of Business Management, Pune  |  2018 – 2020  |  CGPA: 8.4/10')
  doc.moveDown(0.4)
  doc.fontSize(11).font('Helvetica-Bold').text('B.Com (Hons.) – Accounting & Finance')
  doc.fontSize(10).font('Helvetica').text("St. Xavier's College, Mumbai University  |  2015 – 2018  |  82%")
  doc.moveDown(0.7)

  // ── CERTIFICATIONS ────────────────────────────────────────────────────
  sectionHeader('CERTIFICATIONS & ACHIEVEMENTS')
  ;[
    'CFA Level I – Cleared (CFA Institute, USA) – 2023',
    'CMA (Cost Management Accountant) – ICMAI – 2021',
    'Certified in Advanced Excel & VBA – Coursera – 2020',
    'GST Practitioner Certificate – NACIN – 2019',
    'Power BI Data Analyst – Microsoft Certified – 2022',
  ].forEach(c => doc.fontSize(10).font('Helvetica').text(`• ${c}`))
  doc.moveDown(0.7)

  // ── SKILLS ────────────────────────────────────────────────────────────
  sectionHeader('SKILLS')
  doc.fontSize(10).font('Helvetica-Bold').text('Accounting Software: ', { continued: true })
    .font('Helvetica').text('Tally ERP 9/Prime, SAP FICO, QuickBooks, Oracle Financials, NetSuite')
  doc.fontSize(10).font('Helvetica-Bold').text('Data & Analytics: ', { continued: true })
    .font('Helvetica').text('Advanced Excel (Pivot, VBA, VLOOKUP), Power BI, Tableau, Python, SQL')
  doc.fontSize(10).font('Helvetica-Bold').text('Finance Skills: ', { continued: true })
    .font('Helvetica').text('Financial Modeling, Financial Analysis, Budgeting, Forecasting, Ratio Analysis, EBITDA, ROI, P&L')
  doc.fontSize(10).font('Helvetica-Bold').text('Compliance: ', { continued: true })
    .font('Helvetica').text('GST, TDS, Income Tax, Taxation, Auditing, Financial Reporting, Cost Accounting, Depreciation, Amortization')
  doc.moveDown(0.7)

  // ── PROJECTS ─────────────────────────────────────────────────────────
  sectionHeader('KEY PROJECTS')
  doc.fontSize(11).font('Helvetica-Bold').fillColor('#000').text('Financial Health Dashboard – Reliance Capital')
  doc.fontSize(10).font('Helvetica').text('• Built an automated Power BI dashboard tracking EBITDA, P&L, and Balance Sheet KPIs in real-time for 8 business units, enabling faster management decisions.')
  doc.moveDown(0.4)
  doc.fontSize(11).font('Helvetica-Bold').text('GST Reconciliation Automation – HDFC AMC')
  doc.fontSize(10).font('Helvetica').text('• Developed an Excel-VBA tool to auto-reconcile GSTR-2A vs purchase registers, reducing monthly reconciliation time from 3 days to 4 hours.')
  doc.moveDown(0.7)

  // ── LANGUAGES ────────────────────────────────────────────────────────
  sectionHeader('LANGUAGES')
  doc.fontSize(10).font('Helvetica').text('English (Fluent)  |  Hindi (Native)  |  Marathi (Proficient)')

  doc.end()
})

console.log(`Sample resume saved to: ${outputPath}`)
