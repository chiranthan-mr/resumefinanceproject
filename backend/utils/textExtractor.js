import fs from 'fs'
import path from 'path'
import pdf from 'pdf-parse'
import mammoth from 'mammoth'

export const extractTextFromPDF = async (filePath) => {
  try {
    const dataBuffer = fs.readFileSync(filePath)
    const data = await pdf(dataBuffer)
    return data.text
  } catch (error) {
    console.error('PDF extraction error:', error)
    throw new Error('Failed to extract text from PDF')
  }
}

export const extractTextFromDOCX = async (filePath) => {
  try {
    const result = await mammoth.extractRawText({ path: filePath })
    return result.value
  } catch (error) {
    console.error('DOCX extraction error:', error)
    throw new Error('Failed to extract text from DOCX')
  }
}

export const extractTextFromResume = async (filePath, fileType) => {
  if (fileType === 'application/pdf') {
    return await extractTextFromPDF(filePath)
  } else if (fileType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
    return await extractTextFromDOCX(filePath)
  } else {
    throw new Error('Unsupported file type')
  }
}

// Finance-specific keywords
export const FINANCE_KEYWORDS = {
  accounting: ['GST', 'TDS', 'Taxation', 'Auditing', 'Financial Reporting', 'Bookkeeping', 'Budgeting', 'Cost Accounting', 'Depreciation', 'Amortization'],
  analysis: ['Financial Analysis', 'Financial Modeling', 'Ratio Analysis', 'ROI', 'EBITDA', 'P&L', 'Balance Sheet', 'Forecasting', 'MIS Reporting', 'Variance Analysis'],
  software: ['Tally ERP', 'SAP FICO', 'QuickBooks', 'Advanced Excel', 'Power BI', 'Python', 'SQL', 'Tableau', 'Oracle', 'NetSuite'],
  certifications: ['CA', 'CMA', 'CFA', 'CPA', 'MBA', 'ACCA', 'ICWA', 'ICMAI', 'CS']
}

export const extractSkillsAndKeywords = (text) => {
  const lowerText = text.toLowerCase()
  const foundKeywords = []
  
  Object.values(FINANCE_KEYWORDS).forEach(keywords => {
    keywords.forEach(keyword => {
      if (lowerText.includes(keyword.toLowerCase())) {
        foundKeywords.push(keyword)
      }
    })
  })
  
  return [...new Set(foundKeywords)]
}

export const extractCertifications = (text) => {
  const lowerText = text.toLowerCase()
  const certs = []
  
  FINANCE_KEYWORDS.certifications.forEach(cert => {
    if (lowerText.includes(cert.toLowerCase())) {
      certs.push(cert)
    }
  })
  
  return certs
}
