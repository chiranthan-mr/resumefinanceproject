import Resume from '../models/Resume.js'
import Analysis from '../models/Analysis.js'
import { extractTextFromResume, extractSkillsAndKeywords, extractCertifications, FINANCE_KEYWORDS } from '../utils/textExtractor.js'
import { ROLE_BENCHMARKS, calculateSkillPriority, getBenchmarkForRole, getSimilarRoles } from '../utils/industryBenchmarks.js'
import fs from 'fs'

export const uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' })
    }

    const extractedText = await extractTextFromResume(req.file.path, req.file.mimetype)
    const skills = extractSkillsAndKeywords(extractedText)
    const certifications = extractCertifications(extractedText)

    // Calculate text statistics for resume strength
    const wordCount = extractedText.split(/\s+/).length
    const experienceYears = extractExperienceYears(extractedText)

    // Try to save to DB with version tracking (optional — works without MongoDB)
    let resumeId = null
    let version = 1
    try {
      // Check if user has previous resumes (simple check)
      const previousCount = await Resume.countDocuments({ fileName: { $regex: req.file.originalname.split('.')[0] } })
      version = previousCount + 1

      const resume = new Resume({
        fileName: req.file.originalname,
        fileType: req.file.mimetype,
        extractedText: extractedText,
        skills: skills,
        certifications: certifications,
        wordCount: wordCount,
        experienceYears: experienceYears,
        version: version,
        uploadedAt: new Date()
      })
      await resume.save()
      resumeId = resume._id
    } catch (dbErr) {
      console.log('DB save skipped (MongoDB not available):', dbErr.message)
    }

    // Clean up uploaded file
    try { fs.unlinkSync(req.file.path) } catch (_) {}

    res.json({
      message: 'Resume uploaded successfully',
      resumeId: resumeId,
      fileName: req.file.originalname,
      version: version,
      skills: skills,
      certifications: certifications,
      wordCount: wordCount,
      experienceYears: experienceYears,
      extractedText: extractedText.substring(0, 500) // Preview
    })
  } catch (error) {
    console.error('Upload error:', error)
    res.status(500).json({ message: error.message })
  }
}

export const analyzeResume = async (req, res) => {
  try {
    const { resumeText, jobDescription, roleTitle } = req.body

    if (!resumeText || !jobDescription) {
      return res.status(400).json({ message: 'Resume text and job description required' })
    }

    // Extract skills from both resume and job description
    const resumeSkills = extractSkillsAndKeywords(resumeText)
    const jobSkills = extractSkillsAndKeywords(jobDescription)
    
    const matchedSkills = resumeSkills.filter(skill => jobSkills.includes(skill))
    const missingSkills = jobSkills.filter(skill => !resumeSkills.includes(skill))

    // Extract certifications
    const foundCertifications = extractCertifications(resumeText)
    const recommendedCertifications = extractCertifications(jobDescription)
      .filter(cert => !foundCertifications.includes(cert))

    // ============= NEW FEATURE 1: Strength Components =============
    const strengthComponents = calculateStrengthComponents(
      resumeText,
      jobDescription,
      matchedSkills,
      foundCertifications,
      recommendedCertifications
    )

    // ============= NEW FEATURE 2: Skill Priority Ranking =============
    const skillPriorityData = calculateSkillPriority(missingSkills, roleTitle || 'Accountant')

    // ============= Calculate match score with components =============
    const skillScore = Math.round((matchedSkills.length / Math.max(jobSkills.length, 1)) * 100)
    const certScore = foundCertifications.length > 0 ? 85 : 40
    const keywordScore = strengthComponents.keywordScore
    const matchScore = Math.round((skillScore * 0.4) + (certScore * 0.3) + (keywordScore * 0.3))

    // Generate suggestions based on missing skills
    const suggestions = generateSuggestions(missingSkills, recommendedCertifications, skillPriorityData.prioritized)

    // Identify strengths and weaknesses
    const { strengths, weaknesses } = analyzeContent(resumeText, jobDescription)

    // Extract keywords
    const allKeywords = Object.values(FINANCE_KEYWORDS).flat()
    const foundKeywords = allKeywords.filter(kw => resumeText.toLowerCase().includes(kw.toLowerCase()))
    const missingKeywords = jobSkills.filter(s => !foundKeywords.includes(s))
    const suggestedKeywords = missingSkills.slice(0, 5)

    // ============= NEW FEATURE 3: Industry Benchmarking =============
    const roleBenchmark = getBenchmarkForRole(roleTitle || 'Accountant')
    const benchmarkComparison = roleBenchmark ? {
      roleTitle: roleTitle || 'Accountant',
      avgScore: roleBenchmark.avgScore,
      userScore: matchScore,
      scoreDifference: matchScore - roleBenchmark.avgScore,
      topSkillsInRole: roleBenchmark.topSkills.slice(0, 5),
      salaryRange: roleBenchmark.salaryRange,
      experienceRequired: roleBenchmark.experienceRequired
    } : null

    // ============= NEW FEATURE 4: Suggested Career Paths =============
    const similarRoles = getSimilarRoles(roleTitle || 'Accountant')

    const analysis = {
      // Original fields
      matchScore: matchScore,
      scoreInterpretation: getScoreInterpretation(matchScore),
      matchedSkills: matchedSkills,
      missingSkills: missingSkills,
      foundCertifications: foundCertifications,
      recommendedCertifications: recommendedCertifications,
      foundKeywords: foundKeywords,
      missingKeywords: missingKeywords,
      suggestedKeywords: suggestedKeywords,
      strengths: strengths,
      weaknesses: weaknesses,
      suggestions: suggestions,

      // NEW: Strength Components
      strengthComponents: strengthComponents,

      // NEW: Skill Priority Ranking
      skillPriorityRanking: skillPriorityData.prioritized,

      // NEW: Industry Benchmarking
      benchmarkComparison: benchmarkComparison,

      // NEW: Similar Roles
      similarRoles: similarRoles
    }

    // Try to save analysis to DB (optional)
    try {
      const analysisRecord = new Analysis({
        jobDescription: jobDescription,
        matchScore: matchScore,
        scoreInterpretation: analysis.scoreInterpretation,
        matchedSkills: matchedSkills,
        missingSkills: missingSkills,
        foundCertifications: foundCertifications,
        recommendedCertifications: recommendedCertifications,
        foundKeywords: foundKeywords,
        missingKeywords: missingKeywords,
        suggestedKeywords: suggestedKeywords,
        strengths: strengths,
        weaknesses: weaknesses,
        suggestions: suggestions
      })
      await analysisRecord.save()
    } catch (dbErr) {
      console.log('DB save skipped for analysis:', dbErr.message)
    }

    res.json(analysis)
  } catch (error) {
    console.error('Analysis error:', error)
    res.status(500).json({ message: error.message })
  }
}

const generateSuggestions = (missingSkills, recommendedCertifications, prioritizedSkills) => {
  const suggestions = []

  // Add top priority skills
  if (prioritizedSkills && prioritizedSkills.length > 0) {
    const topSkill = prioritizedSkills[0]
    suggestions.push(`🎯 PRIORITY: Learn "${topSkill.skill}" (${topSkill.hoursRequired} hours, ${topSkill.difficulty} difficulty)`)
  }

  if (missingSkills.length > 0) {
    suggestions.push(`📚 Add finance-specific keywords: ${missingSkills.slice(0, 3).join(', ')}`)
  }

  suggestions.push('💡 Include measurable achievements with specific numbers (e.g., "reduced costs by 15%")')
  suggestions.push('💻 Mention accounting software proficiency prominently')
  
  if (recommendedCertifications.length > 0) {
    suggestions.push(`🏆 Consider pursuing or mentioning: ${recommendedCertifications.slice(0, 2).join(', ')}`)
  }
  
  suggestions.push('✅ Improve resume formatting for ATS - use standard fonts and clear section headers')
  suggestions.push('📊 Add a dedicated skills section with relevant finance keywords')
  suggestions.push('📈 Quantify your financial impact and achievements')
  suggestions.push('🔤 Ensure consistent date formats and company names')

  return suggestions.slice(0, 6)
}

// NEW FUNCTION: Calculate strength components breakdown
const calculateStrengthComponents = (resumeText, jobDescription, matchedSkills, foundCerts, recommendedCerts) => {
  const lowerResume = resumeText.toLowerCase()
  const lowerJob = jobDescription.toLowerCase()

  // Skills score
  const skillScore = Math.min(100, (matchedSkills.length * 15))

  // Certifications score
  let certScore = (foundCerts.length * 20)
  certScore = Math.min(100, certScore)

  // Keywords score
  const allKeywords = Object.values(FINANCE_KEYWORDS).flat()
  const foundKeywords = allKeywords.filter(kw => lowerResume.includes(kw.toLowerCase()))
  const keywordScore = Math.min(100, (foundKeywords.length * 5))

  // Experience & achievements score
  let experienceScore = 50
  if (lowerResume.includes('achieve') || lowerResume.includes('impact') || lowerResume.includes('project')) experienceScore += 15
  if (lowerResume.includes('%') || lowerResume.includes('$') || /\d+\s*(million|thousand|lakh|crore)/.test(lowerResume)) experienceScore += 20
  if (lowerResume.includes('lead') || lowerResume.includes('manage') || lowerResume.includes('team')) experienceScore += 15
  experienceScore = Math.min(100, experienceScore)

  // ATS readiness score
  let atsScore = 60
  const hasStructure = (lowerResume.match(/experience|education|skills|certification/g) || []).length >= 3
  if (hasStructure) atsScore += 20
  if (lowerResume.length > 500 && lowerResume.length < 5000) atsScore += 15
  if (!lowerResume.includes('http') || !lowerResume.includes('attachment')) atsScore += 5
  atsScore = Math.min(100, atsScore)

  return {
    skillScore: Math.round(skillScore),
    certificationScore: Math.round(certScore),
    keywordScore: Math.round(keywordScore),
    experienceScore: Math.round(experienceScore),
    atsReadiness: Math.round(atsScore),
    overallStrength: Math.round((skillScore + certScore + keywordScore + experienceScore + atsScore) / 5)
  }
}

// NEW FUNCTION: Extract experience years from resume
const extractExperienceYears = (text) => {
  const yearsMatch = text.match(/(\d+)\s*(?:years?|yrs?)\s*(?:of\s*)?(?:experience|exp)/i)
  if (yearsMatch) {
    return parseInt(yearsMatch[1])
  }
  
  // Try date-based calculation
  const dateMatches = text.match(/\b(201[0-9]|202[0-9])\b/g)
  if (dateMatches && dateMatches.length >= 2) {
    const years = Math.max(...dateMatches) - Math.min(...dateMatches)
    return years > 0 ? years : 0
  }

  return 0
}

const analyzeContent = (resumeText, jobDescription) => {
  const strengths = []
  const weaknesses = []

  const lowerResume = resumeText.toLowerCase()
  const lowerJob = jobDescription.toLowerCase()

  // Check for specific strengths
  if (lowerResume.includes('financial modeling')) strengths.push('Strong financial modeling experience')
  if (lowerResume.includes('audit') || lowerResume.includes('auditing')) strengths.push('Audit experience present')
  if (lowerResume.includes('tally') || lowerResume.includes('sap') || lowerResume.includes('quickbooks')) strengths.push('Accounting software proficiency')
  if (lowerResume.includes('excel') || lowerResume.includes('power bi')) strengths.push('Advanced BI/Excel skills')
  if (lowerResume.includes('gst') || lowerResume.includes('tds') || lowerResume.includes('tax')) strengths.push('Tax compliance knowledge')

  // Check for weaknesses
  if (!lowerResume.includes('project') && lowerJob.includes('project')) weaknesses.push('Limited project management experience mentioned')
  if (!lowerResume.includes('vba') && lowerJob.includes('vba')) weaknesses.push('No VBA/macro experience mentioned')
  if (!lowerResume.includes('python') && lowerJob.includes('python')) weaknesses.push('No Python programming experience mentioned')
  if (!lowerResume.includes('certification')) weaknesses.push('No professional certifications mentioned')

  return { strengths: strengths.slice(0, 4), weaknesses: weaknesses.slice(0, 4) }
}

const getScoreInterpretation = (score) => {
  if (score >= 80) return '🌟 Excellent match! Your resume aligns perfectly with this role.'
  if (score >= 60) return '✓ Good match! Consider adding some recommended skills.'
  if (score >= 40) return '⚠ Fair match. Review suggestions to improve compatibility.'
  return '⚠ Poor match. Focus on the weaknesses and missing skills.'
}
