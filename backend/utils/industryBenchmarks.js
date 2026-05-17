// Industry benchmarking data for finance roles
export const ROLE_BENCHMARKS = {
  'Accountant': {
    avgScore: 75,
    topSkills: [
      { name: 'GST', frequency: 95, priority: 'critical' },
      { name: 'Tally ERP', frequency: 92, priority: 'critical' },
      { name: 'Financial Reporting', frequency: 88, priority: 'critical' },
      { name: 'Taxation', frequency: 85, priority: 'high' },
      { name: 'Auditing', frequency: 80, priority: 'high' },
      { name: 'Advanced Excel', frequency: 78, priority: 'high' },
      { name: 'TDS', frequency: 75, priority: 'medium' },
      { name: 'Bookkeeping', frequency: 72, priority: 'medium' }
    ],
    topCertifications: [
      { name: 'CA', percentage: 70, yearsToComplete: 4.5 },
      { name: 'B.Com', percentage: 65, yearsToComplete: 3 },
      { name: 'ICWA', percentage: 45, yearsToComplete: 4.5 }
    ],
    salaryRange: { min: 300000, max: 800000, currency: 'INR' },
    experienceRequired: 2
  },
  'Financial Analyst': {
    avgScore: 72,
    topSkills: [
      { name: 'Financial Modeling', frequency: 92, priority: 'critical' },
      { name: 'Advanced Excel', frequency: 90, priority: 'critical' },
      { name: 'Python', frequency: 75, priority: 'high' },
      { name: 'SQL', frequency: 70, priority: 'high' },
      { name: 'Financial Analysis', frequency: 88, priority: 'critical' },
      { name: 'Ratio Analysis', frequency: 82, priority: 'high' },
      { name: 'Power BI', frequency: 65, priority: 'medium' },
      { name: 'EBITDA', frequency: 78, priority: 'high' }
    ],
    topCertifications: [
      { name: 'CFA', percentage: 55, yearsToComplete: 3 },
      { name: 'MBA', percentage: 50, yearsToComplete: 2 },
      { name: 'B.Com', percentage: 60, yearsToComplete: 3 }
    ],
    salaryRange: { min: 400000, max: 1200000, currency: 'INR' },
    experienceRequired: 1
  },
  'Auditor': {
    avgScore: 78,
    topSkills: [
      { name: 'Auditing', frequency: 95, priority: 'critical' },
      { name: 'GST', frequency: 85, priority: 'high' },
      { name: 'Internal Controls', frequency: 82, priority: 'high' },
      { name: 'Financial Reporting', frequency: 88, priority: 'critical' },
      { name: 'Tally ERP', frequency: 78, priority: 'high' },
      { name: 'Advanced Excel', frequency: 75, priority: 'high' },
      { name: 'Taxation', frequency: 80, priority: 'high' },
      { name: 'Compliance', frequency: 72, priority: 'medium' }
    ],
    topCertifications: [
      { name: 'CA', percentage: 80, yearsToComplete: 4.5 },
      { name: 'ACCA', percentage: 40, yearsToComplete: 3 },
      { name: 'B.Com', percentage: 70, yearsToComplete: 3 }
    ],
    salaryRange: { min: 350000, max: 1000000, currency: 'INR' },
    experienceRequired: 2
  },
  'Tax Consultant': {
    avgScore: 76,
    topSkills: [
      { name: 'Taxation', frequency: 95, priority: 'critical' },
      { name: 'GST', frequency: 92, priority: 'critical' },
      { name: 'TDS', frequency: 88, priority: 'critical' },
      { name: 'Income Tax', frequency: 85, priority: 'critical' },
      { name: 'Tax Compliance', frequency: 82, priority: 'high' },
      { name: 'Advanced Excel', frequency: 72, priority: 'high' },
      { name: 'Financial Reporting', frequency: 70, priority: 'medium' },
      { name: 'Auditing', frequency: 65, priority: 'medium' }
    ],
    topCertifications: [
      { name: 'CA', percentage: 75, yearsToComplete: 4.5 },
      { name: 'B.Com', percentage: 65, yearsToComplete: 3 },
      { name: 'LLB', percentage: 35, yearsToComplete: 3 }
    ],
    salaryRange: { min: 350000, max: 1100000, currency: 'INR' },
    experienceRequired: 2
  },
  'Business Analyst': {
    avgScore: 70,
    topSkills: [
      { name: 'Data Analysis', frequency: 88, priority: 'critical' },
      { name: 'SQL', frequency: 85, priority: 'critical' },
      { name: 'Advanced Excel', frequency: 82, priority: 'high' },
      { name: 'Python', frequency: 75, priority: 'high' },
      { name: 'Power BI', frequency: 78, priority: 'high' },
      { name: 'MIS Reporting', frequency: 72, priority: 'medium' },
      { name: 'Financial Analysis', frequency: 68, priority: 'medium' },
      { name: 'Tableau', frequency: 60, priority: 'low' }
    ],
    topCertifications: [
      { name: 'MBA', percentage: 50, yearsToComplete: 2 },
      { name: 'B.Com', percentage: 60, yearsToComplete: 3 },
      { name: 'PRINCE2', percentage: 25, yearsToComplete: 1 }
    ],
    salaryRange: { min: 400000, max: 1000000, currency: 'INR' },
    experienceRequired: 1
  },
  'Investment Analyst': {
    avgScore: 73,
    topSkills: [
      { name: 'Financial Analysis', frequency: 90, priority: 'critical' },
      { name: 'Financial Modeling', frequency: 88, priority: 'critical' },
      { name: 'Ratio Analysis', frequency: 85, priority: 'high' },
      { name: 'Advanced Excel', frequency: 85, priority: 'high' },
      { name: 'Python', frequency: 70, priority: 'high' },
      { name: 'Valuation', frequency: 82, priority: 'high' },
      { name: 'Power BI', frequency: 60, priority: 'medium' },
      { name: 'SQL', frequency: 65, priority: 'medium' }
    ],
    topCertifications: [
      { name: 'CFA', percentage: 65, yearsToComplete: 3 },
      { name: 'MBA', percentage: 55, yearsToComplete: 2 },
      { name: 'B.Com', percentage: 60, yearsToComplete: 3 }
    ],
    salaryRange: { min: 450000, max: 1400000, currency: 'INR' },
    experienceRequired: 2
  },
  'Banking Associate': {
    avgScore: 68,
    topSkills: [
      { name: 'Customer Service', frequency: 85, priority: 'critical' },
      { name: 'Financial Products', frequency: 80, priority: 'high' },
      { name: 'Advanced Excel', frequency: 75, priority: 'high' },
      { name: 'Financial Analysis', frequency: 72, priority: 'high' },
      { name: 'Compliance', frequency: 70, priority: 'high' },
      { name: 'MIS Reporting', frequency: 68, priority: 'medium' },
      { name: 'SQL', frequency: 55, priority: 'medium' },
      { name: 'Risk Management', frequency: 65, priority: 'medium' }
    ],
    topCertifications: [
      { name: 'B.Com', percentage: 65, yearsToComplete: 3 },
      { name: 'MBA', percentage: 40, yearsToComplete: 2 },
      { name: 'NISM', percentage: 35, yearsToComplete: 0.5 }
    ],
    salaryRange: { min: 250000, max: 600000, currency: 'INR' },
    experienceRequired: 0
  }
}

// Calculate skill learning difficulty and time
export const SKILL_LEARNING_DATA = {
  'GST': { difficulty: 'medium', hoursRequired: 40, resources: 'Online courses, tax authorities' },
  'Tally ERP': { difficulty: 'medium', hoursRequired: 60, resources: 'Tally tutorials, practice' },
  'Financial Modeling': { difficulty: 'hard', hoursRequired: 100, resources: 'Online courses, projects' },
  'Advanced Excel': { difficulty: 'medium', hoursRequired: 80, resources: 'YouTube, online courses' },
  'Python': { difficulty: 'hard', hoursRequired: 150, resources: 'Codecademy, DataCamp' },
  'SQL': { difficulty: 'medium', hoursRequired: 100, resources: 'LeetCode, SQLZoo' },
  'Power BI': { difficulty: 'medium', hoursRequired: 70, resources: 'Microsoft Learn, YouTube' },
  'Financial Analysis': { difficulty: 'hard', hoursRequired: 120, resources: 'Courses, real projects' },
  'Ratio Analysis': { difficulty: 'medium', hoursRequired: 50, resources: 'Online courses, practice' },
  'Auditing': { difficulty: 'hard', hoursRequired: 200, resources: 'CA courses, internships' },
  'Taxation': { difficulty: 'hard', hoursRequired: 180, resources: 'Tax authority resources, courses' },
  'SAP FICO': { difficulty: 'hard', hoursRequired: 120, resources: 'SAP training, tutorials' },
  'QuickBooks': { difficulty: 'easy', hoursRequired: 40, resources: 'Intuit tutorials, YouTube' },
  'Tableau': { difficulty: 'medium', hoursRequired: 60, resources: 'Tableau Public, tutorials' }
}

// Get benchmark for a specific role
export const getBenchmarkForRole = (role) => {
  return ROLE_BENCHMARKS[role] || null
}

// Calculate skill priority based on frequency and difficulty
export const calculateSkillPriority = (missingSkills, role) => {
  const benchmark = getBenchmarkForRole(role)
  if (!benchmark) return { prioritized: [], message: 'Role not found in benchmarks' }

  const prioritized = missingSkills
    .map(skill => {
      const roleSkill = benchmark.topSkills.find(s => s.name.toLowerCase() === skill.toLowerCase())
      const learningData = SKILL_LEARNING_DATA[skill]

      return {
        skill,
        priority: roleSkill?.priority || 'low',
        frequency: roleSkill?.frequency || 0,
        hoursRequired: learningData?.hoursRequired || 100,
        difficulty: learningData?.difficulty || 'medium',
        resources: learningData?.resources || 'Various online resources',
        score: (roleSkill?.frequency || 0) / (learningData?.hoursRequired || 100) // ROI score
      }
    })
    .sort((a, b) => b.score - a.score)

  return { prioritized }
}

// Get similar roles recommendation
export const getSimilarRoles = (role) => {
  const roles = Object.keys(ROLE_BENCHMARKS)
  return roles.filter(r => r !== role).slice(0, 3)
}

export default { ROLE_BENCHMARKS, SKILL_LEARNING_DATA, getBenchmarkForRole, calculateSkillPriority, getSimilarRoles }
