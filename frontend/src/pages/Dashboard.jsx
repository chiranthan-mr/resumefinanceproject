import { useState } from 'react'
import ResumeUpload from '../components/ResumeUpload'
import JobDescriptionInput from '../components/JobDescriptionInput'
import AnalysisResults from '../components/AnalysisResults'

export default function Dashboard() {
  const [resumeData, setResumeData] = useState(null)
  const [analysisResults, setAnalysisResults] = useState(null)
  const [activeTab, setActiveTab] = useState('upload')

  const handleResumeAnalyze = (data) => {
    setResumeData(data)
    setActiveTab('description')
  }

  const handleJobSubmit = (results) => {
    setAnalysisResults(results)
    setActiveTab('results')
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Progress Tabs */}
      <div className="flex gap-4 mb-8">
        <button
          onClick={() => setActiveTab('upload')}
          className={`px-6 py-2 rounded-lg font-semibold transition ${
            activeTab === 'upload'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
          }`}
        >
          1️⃣ Upload Resume
        </button>
        <button
          onClick={() => setActiveTab('description')}
          disabled={!resumeData}
          className={`px-6 py-2 rounded-lg font-semibold transition ${
            activeTab === 'description'
              ? 'bg-blue-600 text-white'
              : resumeData
              ? 'bg-gray-200 text-gray-800 hover:bg-gray-300'
              : 'bg-gray-100 text-gray-400 cursor-not-allowed'
          }`}
        >
          2️⃣ Job Description
        </button>
        <button
          onClick={() => setActiveTab('results')}
          disabled={!analysisResults}
          className={`px-6 py-2 rounded-lg font-semibold transition ${
            activeTab === 'results'
              ? 'bg-blue-600 text-white'
              : analysisResults
              ? 'bg-gray-200 text-gray-800 hover:bg-gray-300'
              : 'bg-gray-100 text-gray-400 cursor-not-allowed'
          }`}
        >
          3️⃣ Results
        </button>
      </div>

      {/* Content */}
      <div className="space-y-8">
        {activeTab === 'upload' && (
          <ResumeUpload onAnalyze={handleResumeAnalyze} />
        )}

        {activeTab === 'description' && resumeData && (
          <div className="space-y-8">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <p className="text-green-800">✓ Resume uploaded successfully: <strong>{resumeData.fileName}</strong></p>
            </div>
            <JobDescriptionInput onSubmit={handleJobSubmit} resumeText={resumeData.extractedText} />
          </div>
        )}

        {activeTab === 'results' && analysisResults && (
          <AnalysisResults analysis={analysisResults} />
        )}
      </div>
    </div>
  )
}
