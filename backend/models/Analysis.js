import mongoose from 'mongoose'

const analysisSchema = new mongoose.Schema({
  resumeId: mongoose.Schema.Types.ObjectId,
  jobDescription: String,
  matchScore: Number,
  scoreInterpretation: String,
  matchedSkills: [String],
  missingSkills: [String],
  foundCertifications: [String],
  recommendedCertifications: [String],
  foundKeywords: [String],
  missingKeywords: [String],
  suggestedKeywords: [String],
  strengths: [String],
  weaknesses: [String],
  suggestions: [String],
  createdAt: { type: Date, default: Date.now }
})

export default mongoose.model('Analysis', analysisSchema)
