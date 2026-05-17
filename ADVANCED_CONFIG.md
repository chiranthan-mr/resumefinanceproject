# Advanced Configuration & Customization

## 1. Adding More Finance Keywords

Edit `backend/utils/textExtractor.js`:

```javascript
export const FINANCE_KEYWORDS = {
  accounting: [
    'GST', 'TDS', 'Taxation', 'Auditing', 'Financial Reporting',
    // Add more keywords here
  ],
  analysis: [
    'Financial Analysis', 'Financial Modeling', 'Ratio Analysis',
    // Add more keywords here
  ],
  software: [
    'Tally ERP', 'SAP FICO', 'QuickBooks',
    // Add more keywords here
  ],
  certifications: [
    'CA', 'CMA', 'CFA', 'CPA',
    // Add more keywords here
  ]
}
```

And also in `python-service/nlp_service.py`:

```python
FINANCE_SKILLS = {
    'accounting': [...],
    'analysis': [...],
    'software': [...],
    'certifications': [...]
}
```

## 2. Customizing Match Score Calculation

Edit `backend/controllers/analysisController.js`:

```javascript
// Current calculation: (matched_skills / total_job_skills) * 100

// Custom calculation with weights:
const calculateScore = (matched, missing, certs, keywords) => {
  const skillWeight = 0.4;    // 40% importance
  const certWeight = 0.3;     // 30% importance
  const keywordWeight = 0.3;  // 30% importance
  
  const skillScore = (matched.length / (matched.length + missing.length)) * 100;
  const certScore = (foundCerts.length / recommendedCerts.length) * 100;
  const keywordScore = (foundKeywords.length / totalKeywords.length) * 100;
  
  return Math.round(
    (skillScore * skillWeight) +
    (certScore * certWeight) +
    (keywordScore * keywordWeight)
  );
}
```

## 3. Adding Company-Specific Keywords

Create `backend/utils/companyKeywords.js`:

```javascript
export const COMPANY_SPECIFIC = {
  'banking': ['SWIFT', 'KYC', 'AML', 'Basel III'],
  'consulting': ['Six Sigma', 'Agile', 'Waterfall', 'P3O'],
  'insurance': ['Claims', 'Underwriting', 'Reinsurance', 'IRDA'],
  'healthcare': ['Pharma', 'Medtech', 'Healthcare Finance']
}
```

## 4. Customizing UI Theme

Edit `frontend/tailwind.config.js`:

```javascript
export default {
  theme: {
    extend: {
      colors: {
        finance: '#1e40af',      // Primary blue
        accent: '#f59e0b',       // Amber accent
        success: '#10b981',      // Green
        danger: '#ef4444',       // Red
        warning: '#f97316',      // Orange
        custom: '#yourcolor',    // Add custom colors
      },
      fontFamily: {
        custom: ['Your Font', 'sans-serif'],
      }
    },
  },
}
```

## 5. Database Optimization

### Add Indexes to MongoDB

```javascript
// In backend/models/Resume.js
resumeSchema.index({ fileName: 1 });
resumeSchema.index({ uploadedAt: -1 });
resumeSchema.index({ skills: 1 });

// In backend/models/Analysis.js
analysisSchema.index({ resumeId: 1 });
analysisSchema.index({ matchScore: 1 });
analysisSchema.index({ createdAt: -1 });
```

### Run Queries

```bash
# In MongoDB shell
db.resumes.createIndex({ skills: 1 })
db.analyses.createIndex({ matchScore: 1, createdAt: -1 })
```

## 6. Environment-Specific Configuration

Create `backend/config.production.js`:

```javascript
export default {
  port: process.env.PORT || 8080,
  mongoUri: process.env.MONGO_ATLAS_URI,
  pythonServiceUrl: process.env.PYTHON_SERVICE_URL,
  openaiApiKey: process.env.OPENAI_API_KEY,
  environment: 'production',
  cors: {
    origin: process.env.ALLOWED_ORIGINS.split(','),
    credentials: true
  }
}
```

## 7. Authentication (Optional)

Add JWT authentication:

```javascript
// backend/middleware/auth.js
import jwt from 'jsonwebtoken'

export const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1]
  if (!token) return res.status(401).json({ message: 'No token' })
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    req.user = decoded
    next()
  } catch (err) {
    res.status(401).json({ message: 'Invalid token' })
  }
}
```

## 8. Caching Results

Add Redis caching:

```bash
npm install redis
```

```javascript
// backend/utils/cache.js
import redis from 'redis'

const client = redis.createClient()

export const getCache = async (key) => {
  return await client.get(key)
}

export const setCache = async (key, value, expiry = 3600) => {
  await client.setex(key, expiry, JSON.stringify(value))
}
```

## 9. Logging & Monitoring

Add Winston for logging:

```bash
npm install winston
```

```javascript
// backend/utils/logger.js
import winston from 'winston'

export const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
})
```

## 10. File Size Limits

Configure in `backend/routes/analysis.js`:

```javascript
const upload = multer({
  storage: storage,
  limits: {
    fileSize: 10 * 1024 * 1024 // 10MB
  },
  fileFilter: (req, file, cb) => {
    // ... validation
  }
})
```

## 11. Performance Optimization

### Frontend
```javascript
// src/services/api.js
import axios from 'axios'

const api = axios.create({
  baseURL: process.env.VITE_API_URL,
  timeout: 30000
})

api.interceptors.response.use(
  response => response,
  error => {
    if (error.response?.status === 401) {
      // Handle auth error
    }
    return Promise.reject(error)
  }
)
```

### Backend
```javascript
// server.js
app.use((req, res, next) => {
  res.header('Cache-Control', 'private, max-age=3600')
  next()
})
```

## 12. OpenAI Integration (Optional)

For advanced analysis:

```javascript
// backend/utils/aiAnalysis.js
import { Configuration, OpenAIApi } from 'openai'

const openai = new OpenAIApi(
  new Configuration({ apiKey: process.env.OPENAI_API_KEY })
)

export const generateSuggestions = async (resumeText, jobText) => {
  const response = await openai.createChatCompletion({
    model: 'gpt-3.5-turbo',
    messages: [{
      role: 'user',
      content: `Analyze this resume for the job: ${jobText}`
    }]
  })
  return response.data.choices[0].message.content
}
```

## 13. Email Notifications

Add Nodemailer:

```bash
npm install nodemailer
```

```javascript
// backend/utils/email.js
import nodemailer from 'nodemailer'

export const sendAnalysisEmail = async (email, results) => {
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  })

  await transporter.sendMail({
    to: email,
    subject: 'Resume Analysis Complete',
    html: `<h2>Match Score: ${results.matchScore}%</h2>...`
  })
}
```

## 14. Analytics Dashboard

Create `backend/routes/analytics.js`:

```javascript
export const getAnalytics = async (req, res) => {
  const totalResumes = await Resume.countDocuments()
  const avgScore = await Analysis.aggregate([
    { $group: { _id: null, avg: { $avg: '$matchScore' } } }
  ])
  
  res.json({
    totalResumes,
    averageScore: avgScore[0]?.avg || 0,
    totalAnalyses: await Analysis.countDocuments()
  })
}
```

## 15. Testing

Add Jest for testing:

```bash
npm install --save-dev jest @testing-library/react
```

Create `frontend/src/__tests__/AnalysisResults.test.jsx`:

```javascript
import { render, screen } from '@testing-library/react'
import AnalysisResults from '../components/AnalysisResults'

test('displays match score', () => {
  const analysis = { matchScore: 75 }
  render(<AnalysisResults analysis={analysis} />)
  expect(screen.getByText('75%')).toBeInTheDocument()
})
```

---

**Remember to test all configurations thoroughly before deploying to production!**

