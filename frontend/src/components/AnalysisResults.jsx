import { useState, useRef } from 'react'
import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'

export default function AnalysisResults({ analysis }) {
  if (!analysis) return null

  const [activeTab, setActiveTab] = useState('overview')
  const reportRef = useRef(null)

  const getScoreClass = (score) => {
    if (score >= 80) return 'score-excellent'
    if (score >= 60) return 'score-good'
    if (score >= 40) return 'score-fair'
    return 'score-poor'
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'critical':
        return 'bg-red-100 text-red-800 border-red-300'
      case 'high':
        return 'bg-orange-100 text-orange-800 border-orange-300'
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300'
      default:
        return 'bg-blue-100 text-blue-800 border-blue-300'
    }
  }

  const handleExportPDF = async () => {
    const element = reportRef.current
    const canvas = await html2canvas(element, { scale: 2, useCORS: true })
    const imgData = canvas.toDataURL('image/png')
    const pdf = new jsPDF('p', 'mm', 'a4')
    const pageWidth = pdf.internal.pageSize.getWidth()
    const pageHeight = pdf.internal.pageSize.getHeight()
    let heightLeft = canvas.height * pageWidth / canvas.width

    let position = 0
    pdf.addImage(imgData, 'PNG', 0, position, pageWidth, heightLeft)
    heightLeft -= pageHeight

    while (heightLeft >= 0) {
      position = heightLeft - canvas.height * pageWidth / canvas.width
      pdf.addPage()
      pdf.addImage(imgData, 'PNG', 0, position, pageWidth, heightLeft)
      heightLeft -= pageHeight
    }

    pdf.save('resume-analysis-report.pdf')
  }

  return (
    <div className="space-y-6">
      {/* Export Button */}
      <div className="flex gap-3 flex-wrap">
        <button
          onClick={handleExportPDF}
          className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:shadow-lg transition font-semibold"
        >
          📥 Export as PDF
        </button>
      </div>

      {/* Tab Navigation */}
      <div className="flex flex-wrap gap-2 border-b border-gray-200 bg-white rounded-lg p-2">
        {['overview', 'components', 'priorities', 'benchmarks'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 font-semibold rounded transition ${
              activeTab === tab
                ? 'bg-blue-600 text-white'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            {tab === 'overview' && '📊 Overview'}
            {tab === 'components' && '📈 Score Breakdown'}
            {tab === 'priorities' && '🎯 Skill Priorities'}
            {tab === 'benchmarks' && '📍 Industry Benchmarks'}
          </button>
        ))}
      </div>

      {/* Content */}
      <div ref={reportRef} className="space-y-6 p-4">
        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <>
            {/* Match Score */}
            <div className="bg-white rounded-lg shadow-md p-8 text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">ATS Match Score</h2>
              <div className={`inline-block text-5xl font-bold rounded-full w-32 h-32 flex items-center justify-center ${getScoreClass(analysis.matchScore)}`}>
                {analysis.matchScore}%
              </div>
              <p className="mt-4 text-gray-600 text-lg">{analysis.scoreInterpretation}</p>
            </div>

            {/* Skills Analysis */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-bold text-green-600 mb-4">✓ Matched Skills ({analysis.matchedSkills?.length || 0})</h3>
                <div className="space-y-2">
                  {analysis.matchedSkills?.length > 0 ? (
                    analysis.matchedSkills.map((skill, idx) => (
                      <span key={idx} className="inline-block px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm mr-2 mb-2">
                        {skill}
                      </span>
                    ))
                  ) : (
                    <p className="text-gray-500">No matched skills</p>
                  )}
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-bold text-red-600 mb-4">✗ Missing Skills ({analysis.missingSkills?.length || 0})</h3>
                <div className="space-y-2">
                  {analysis.missingSkills?.length > 0 ? (
                    analysis.missingSkills.map((skill, idx) => (
                      <span key={idx} className="inline-block px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm mr-2 mb-2">
                        {skill}
                      </span>
                    ))
                  ) : (
                    <p className="text-gray-500">All skills matched!</p>
                  )}
                </div>
              </div>
            </div>

            {/* Certifications */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-bold text-blue-600 mb-4">📜 Found Certifications ({analysis.foundCertifications?.length || 0})</h3>
                <div className="space-y-2">
                  {analysis.foundCertifications?.length > 0 ? (
                    analysis.foundCertifications.map((cert, idx) => (
                      <span key={idx} className="inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm mr-2 mb-2">
                        {cert}
                      </span>
                    ))
                  ) : (
                    <p className="text-gray-500">No certifications found</p>
                  )}
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-bold text-orange-600 mb-4">🎯 Recommended Certifications ({analysis.recommendedCertifications?.length || 0})</h3>
                <div className="space-y-2">
                  {analysis.recommendedCertifications?.length > 0 ? (
                    analysis.recommendedCertifications.map((cert, idx) => (
                      <span key={idx} className="inline-block px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm mr-2 mb-2">
                        {cert}
                      </span>
                    ))
                  ) : (
                    <p className="text-gray-500">No recommendations</p>
                  )}
                </div>
              </div>
            </div>

            {/* Keywords */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">🔑 Finance-Specific Keywords</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <h4 className="font-semibold text-green-600 mb-2">✓ Found ({analysis.foundKeywords?.length || 0})</h4>
                  <div className="space-y-1">
                    {analysis.foundKeywords?.slice(0, 5).map((kw, idx) => (
                      <p key={idx} className="text-sm bg-green-50 px-3 py-1 rounded text-green-800">{kw}</p>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-red-600 mb-2">✗ Missing ({analysis.missingKeywords?.length || 0})</h4>
                  <div className="space-y-1">
                    {analysis.missingKeywords?.slice(0, 5).map((kw, idx) => (
                      <p key={idx} className="text-sm bg-red-50 px-3 py-1 rounded text-red-800">{kw}</p>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-blue-600 mb-2">💡 Suggested</h4>
                  <div className="space-y-1">
                    {analysis.suggestedKeywords?.slice(0, 5).map((kw, idx) => (
                      <p key={idx} className="text-sm bg-blue-50 px-3 py-1 rounded text-blue-800">{kw}</p>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Strengths & Weaknesses */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-bold text-green-600 mb-4">💪 Strengths ({analysis.strengths?.length || 0})</h3>
                <ul className="space-y-2">
                  {analysis.strengths?.map((strength, idx) => (
                    <li key={idx} className="text-sm text-gray-700 flex items-start">
                      <span className="text-green-600 mr-2">•</span>
                      <span>{strength}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-bold text-orange-600 mb-4">⚠️ Weaknesses ({analysis.weaknesses?.length || 0})</h3>
                <ul className="space-y-2">
                  {analysis.weaknesses?.map((weakness, idx) => (
                    <li key={idx} className="text-sm text-gray-700 flex items-start">
                      <span className="text-orange-600 mr-2">•</span>
                      <span>{weakness}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Suggestions */}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg shadow-md p-6">
              <h3 className="text-lg font-bold text-blue-900 mb-4">💡 Improvement Suggestions</h3>
              <div className="space-y-3">
                {analysis.suggestions?.map((suggestion, idx) => (
                  <div key={idx} className="flex items-start bg-white p-3 rounded-lg">
                    <span className="text-blue-600 font-bold mr-3 flex-shrink-0">{idx + 1}.</span>
                    <span className="text-gray-700">{suggestion}</span>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* SCORE BREAKDOWN TAB */}
        {activeTab === 'components' && analysis.strengthComponents && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">📊 Resume Strength Breakdown</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4 border-l-4 border-blue-500">
                <p className="text-sm text-gray-600 font-semibold">Skills Score</p>
                <p className="text-3xl font-bold text-blue-600">{analysis.strengthComponents.skillScore}%</p>
                <p className="text-xs text-gray-600 mt-2">Skills alignment</p>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-4 border-l-4 border-purple-500">
                <p className="text-sm text-gray-600 font-semibold">Certifications</p>
                <p className="text-3xl font-bold text-purple-600">{analysis.strengthComponents.certificationScore}%</p>
                <p className="text-xs text-gray-600 mt-2">Credential strength</p>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4 border-l-4 border-green-500">
                <p className="text-sm text-gray-600 font-semibold">Keywords</p>
                <p className="text-3xl font-bold text-green-600">{analysis.strengthComponents.keywordScore}%</p>
                <p className="text-xs text-gray-600 mt-2">Finance terminology</p>
              </div>

              <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-4 border-l-4 border-orange-500">
                <p className="text-sm text-gray-600 font-semibold">Experience</p>
                <p className="text-3xl font-bold text-orange-600">{analysis.strengthComponents.experienceScore}%</p>
                <p className="text-xs text-gray-600 mt-2">Achievement focus</p>
              </div>

              <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-lg p-4 border-l-4 border-red-500">
                <p className="text-sm text-gray-600 font-semibold">ATS Ready</p>
                <p className="text-3xl font-bold text-red-600">{analysis.strengthComponents.atsReadiness}%</p>
                <p className="text-xs text-gray-600 mt-2">Parsing readiness</p>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Overall Strength: {analysis.strengthComponents.overallStrength}%</h3>
              <div className="w-full bg-gray-200 rounded-full h-4">
                <div
                  className="bg-gradient-to-r from-blue-500 to-purple-500 h-4 rounded-full transition"
                  style={{ width: `${analysis.strengthComponents.overallStrength}%` }}
                />
              </div>
              <p className="text-sm text-gray-600 mt-3">
                Your resume has {analysis.strengthComponents.overallStrength < 50 ? 'significant room for improvement' : analysis.strengthComponents.overallStrength < 75 ? 'good potential with targeted improvements' : 'excellent strength'}.
              </p>
            </div>
          </div>
        )}

        {/* SKILL PRIORITIES TAB */}
        {activeTab === 'priorities' && analysis.skillPriorityRanking && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">🎯 Skill Learning Priorities</h2>

            <div className="space-y-4">
              {analysis.skillPriorityRanking.length > 0 ? (
                analysis.skillPriorityRanking.map((skill, idx) => (
                  <div key={idx} className={`bg-white rounded-lg shadow-md p-6 border-l-4 ${
                    skill.priority === 'critical' ? 'border-red-500' : 
                    skill.priority === 'high' ? 'border-orange-500' : 'border-blue-500'
                  }`}>
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="text-lg font-bold text-gray-900">{idx + 1}. {skill.skill}</h3>
                        <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold mt-2 ${getPriorityColor(skill.priority)}`}>
                          {skill.priority.toUpperCase()}
                        </span>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-blue-600">{skill.frequency}%</p>
                        <p className="text-xs text-gray-600">Job mention frequency</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4 mt-4 text-sm">
                      <div className="bg-gray-50 p-3 rounded">
                        <p className="text-gray-600">Learning Time</p>
                        <p className="font-bold text-gray-900">{skill.hoursRequired} hours</p>
                        <p className="text-xs text-gray-500">~{Math.round(skill.hoursRequired / 10)} weeks</p>
                      </div>
                      <div className="bg-gray-50 p-3 rounded">
                        <p className="text-gray-600">Difficulty</p>
                        <p className="font-bold text-gray-900 capitalize">{skill.difficulty}</p>
                        <p className="text-xs text-gray-500">Learning curve</p>
                      </div>
                      <div className="bg-gray-50 p-3 rounded">
                        <p className="text-gray-600">Impact Score</p>
                        <p className="font-bold text-gray-900">{Math.round(skill.score * 100)}</p>
                        <p className="text-xs text-gray-500">ROI ranking</p>
                      </div>
                    </div>

                    <p className="text-sm text-gray-700 mt-3 bg-blue-50 p-3 rounded">
                      <strong>Resources:</strong> {skill.resources}
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-gray-600 text-center py-8">No skills to prioritize - you match all required skills!</p>
              )}
            </div>
          </div>
        )}

        {/* BENCHMARKS TAB */}
        {activeTab === 'benchmarks' && analysis.benchmarkComparison && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">📍 Industry Benchmarking</h2>

            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg shadow-md p-8">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">{analysis.benchmarkComparison.roleTitle}</h3>
                  <p className="text-gray-600 mt-1">Average Industry Score: {analysis.benchmarkComparison.avgScore}%</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-gray-600">Your Score</p>
                  <p className="text-4xl font-bold text-blue-600">{analysis.benchmarkComparison.userScore}%</p>
                  <p className={`text-sm font-semibold mt-2 ${
                    analysis.benchmarkComparison.scoreDifference >= 0 ? 'text-green-600' : 'text-orange-600'
                  }`}>
                    {analysis.benchmarkComparison.scoreDifference >= 0 ? '+' : ''}{analysis.benchmarkComparison.scoreDifference}% vs avg
                  </p>
                </div>
              </div>

              <div className="bg-white rounded p-4">
                <p className="text-xs text-gray-600 mb-1">Score Comparison</p>
                <div className="flex gap-2 items-center">
                  <div className="flex-1 bg-gray-200 rounded-full h-3">
                    <div
                      className="bg-blue-500 h-3 rounded-full"
                      style={{ width: `${analysis.benchmarkComparison.userScore}%` }}
                    />
                  </div>
                  <span className="text-xs text-gray-600 whitespace-nowrap">Industry Avg:</span>
                  <div className="w-24 bg-gray-200 rounded-full h-3">
                    <div
                      className="bg-gray-500 h-3 rounded-full"
                      style={{ width: `${analysis.benchmarkComparison.avgScore}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">🔝 Top Skills in Industry</h3>
                <div className="space-y-3">
                  {analysis.benchmarkComparison.topSkillsInRole?.map((skill, idx) => (
                    <div key={idx} className="flex justify-between items-center">
                      <span className="text-gray-700">{skill.name}</span>
                      <div className="flex items-center gap-2">
                        <div className="w-24 bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-blue-500 h-2 rounded-full"
                            style={{ width: `${skill.frequency}%` }}
                          />
                        </div>
                        <span className="text-sm font-semibold text-gray-600">{skill.frequency}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">💰 Salary & Experience</h3>
                <div className="space-y-4">
                  <div className="border-b pb-4">
                    <p className="text-sm text-gray-600">Expected Salary Range (India)</p>
                    <p className="text-2xl font-bold text-green-600">
                      ₹{analysis.benchmarkComparison.salaryRange?.min?.toLocaleString()} - ₹{analysis.benchmarkComparison.salaryRange?.max?.toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Minimum Experience Required</p>
                    <p className="text-xl font-bold text-gray-900">{analysis.benchmarkComparison.experienceRequired} year{analysis.benchmarkComparison.experienceRequired !== 1 ? 's' : ''}</p>
                  </div>
                </div>
              </div>
            </div>

            {analysis.similarRoles && analysis.similarRoles.length > 0 && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">🚀 Similar Career Roles to Explore</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {analysis.similarRoles.map((role, idx) => (
                    <div key={idx} className="bg-gradient-to-br from-purple-50 to-blue-50 p-4 rounded-lg border border-purple-200">
                      <p className="font-semibold text-gray-900">{role}</p>
                      <p className="text-xs text-gray-600 mt-2">Similar skill requirements</p>
                      <button className="mt-3 text-sm text-blue-600 font-semibold hover:text-blue-800">
                        Explore →
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
