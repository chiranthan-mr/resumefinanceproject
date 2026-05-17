import mongoose from 'mongoose'

const resumeSchema = new mongoose.Schema({
  fileName: String,
  fileType: String,
  uploadedAt: { type: Date, default: Date.now },
  extractedText: String,
  skills: [String],
  certifications: [String],
  experience: String,
  education: String,
  wordCount: Number,
  experienceYears: Number,
  version: { type: Number, default: 1 },
  resumeGroup: String // To group versions of same resume
})

export default mongoose.model('Resume', resumeSchema)
