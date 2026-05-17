import { useState } from 'react'
import axios from 'axios'

const FINANCE_ROLES = [
  'Accountant',
  'Financial Analyst',
  'Auditor',
  'Tax Consultant',
  'Business Analyst',
  'Investment Analyst',
  'Banking Associate'
]

export default function JobDescriptionInput({ onSubmit, resumeText }) {
  const [jobDescription, setJobDescription] = useState('')
  const [roleTitle, setRoleTitle] = useState('Accountant')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!jobDescription.trim()) {
      setError('Please enter a job description')
      return
    }

    setLoading(true)
    setError('')

    try {
      const response = await axios.post('/api/analyze', {
        resumeText: resumeText || '',
        jobDescription: jobDescription,
        roleTitle: roleTitle
      })
      onSubmit(response.data)
      setJobDescription('')
    } catch (err) {
      setError(err.response?.data?.message || 'Analysis failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">📋 Job Description & Role</h2>
      <form onSubmit={handleSubmit}>
        {/* Role Selection */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Select Target Role (for Industry Benchmarking)
          </label>
          <select
            value={roleTitle}
            onChange={(e) => setRoleTitle(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {FINANCE_ROLES.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>
          <p className="text-xs text-gray-500 mt-1">This helps provide industry-specific benchmarks and insights</p>
        </div>

        {/* Job Description */}
        <div className="mb-4">
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Job Description
          </label>
          <textarea
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Paste the job description here..."
            rows="10"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        
        {error && <p className="mt-2 text-sm text-red-600 bg-red-50 p-3 rounded">{error}</p>}
        
        <button
          type="submit"
          disabled={loading}
          className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition font-semibold"
        >
          {loading ? 'Analyzing...' : '🚀 Analyze with Resume'}
        </button>
      </form>
    </div>
  )
}
