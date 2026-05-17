# 🎓 Resume Analyzer for Finance & Business Roles

A comprehensive AI-powered ATS (Applicant Tracking System) Resume Analyzer designed specifically for finance and commerce-related careers.

## 📋 Features

### Core Functionality
- **Resume Upload**: Support for PDF and DOCX formats
- **AI-Powered Analysis**: NLP-based resume and job description matching
- **Finance-Specific Intelligence**: Detects finance keywords, certifications, and skills
- **ATS Match Score**: Generates 0-100% compatibility score
- **Skill Gap Analysis**: Identifies missing and available skills
- **Smart Recommendations**: Actionable suggestions for resume improvement

### Finance Skills Detection
- **Accounting**: GST, TDS, Taxation, Auditing, Financial Reporting
- **Analysis**: Financial Modeling, Ratio Analysis, ROI, EBITDA, P&L
- **Software**: Tally ERP, SAP FICO, QuickBooks, Advanced Excel, Power BI
- **Certifications**: CA, CMA, CFA, CPA, MBA, ACCA, ICWA

### Supported Roles
- Accountant
- Financial Analyst
- Auditor
- Tax Consultant
- Business Analyst
- Investment Analyst
- Banking Associate

## 🏗️ Project Structure

```
resume-analyzer/
├── frontend/                 # React.js application
│   ├── src/
│   │   ├── components/      # Reusable React components
│   │   ├── pages/           # Page components
│   │   ├── services/        # API services
│   │   └── index.css        # Tailwind CSS
│   ├── package.json
│   └── vite.config.js
│
├── backend/                  # Express.js API
│   ├── controllers/         # Business logic
│   ├── models/              # MongoDB schemas
│   ├── routes/              # API routes
│   ├── utils/               # Utility functions
│   ├── uploads/             # Uploaded files
│   ├── package.json
│   └── server.js
│
├── python-service/          # NLP service
│   ├── nlp_service.py       # Flask + spaCy service
│   └── requirements.txt
│
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- Python (v3.8 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### 1. Backend Setup

```bash
cd backend
npm install

# Create .env file
cp .env.example .env

# Update MongoDB URI in .env
# MONGO_URI=mongodb://localhost:27017/resume-analyzer

npm run dev
```

### 2. Python NLP Service Setup

```bash
cd python-service

# On Windows
setup.bat

# On Linux/Mac
pip install -r requirements.txt
python -m spacy download en_core_web_sm
python nlp_service.py
```

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The application will be available at `http://localhost:3000`

## 📊 Technology Stack

### Frontend
- **React.js** - UI library
- **Tailwind CSS** - Styling
- **Axios** - HTTP client
- **Vite** - Build tool

### Backend
- **Node.js** - Runtime
- **Express.js** - Web framework
- **MongoDB** - Database
- **Multer** - File upload
- **Mongoose** - ODM

### AI/NLP
- **Python** - Language
- **spaCy** - NLP processing
- **NLTK** - Natural Language Toolkit
- **Flask** - Web service

## 🔧 API Endpoints

### Resume Analysis
- `POST /api/upload` - Upload resume (PDF/DOCX)
- `POST /api/analyze` - Analyze resume against job description

### Python NLP Service
- `GET /health` - Health check
- `POST /extract-entities` - Extract named entities
- `POST /extract-skills` - Extract finance skills
- `POST /similarity-score` - Calculate resume-job similarity
- `POST /keyword-analysis` - Analyze keyword frequency
- `POST /resume-quality` - Assess resume quality

## 📈 Analysis Output

The analyzer provides:

1. **Match Score** (0-100%)
   - 80-100: Excellent match
   - 60-79: Good match
   - 40-59: Fair match
   - <40: Poor match

2. **Skill Analysis**
   - Matched skills (found in both resume and job)
   - Missing skills (in job description but not resume)
   - Finance-specific competencies

3. **Certification Analysis**
   - Certifications found in resume
   - Recommended certifications based on job

4. **Keyword Intelligence**
   - Finance keywords found
   - Missing important keywords
   - Suggested keywords to add

5. **Smart Recommendations**
   - Prioritized improvement suggestions
   - Certification recommendations
   - Resume formatting tips
   - Keyword enhancement suggestions

## 🎯 Sample Finance Resume Keywords

**Accounting**: GST, TDS, Taxation, Auditing, Bookkeeping, Budgeting, Cost Accounting
**Analysis**: Financial Modeling, Ratio Analysis, ROI, EBITDA, Forecasting
**Software**: Tally ERP, SAP FICO, QuickBooks, Advanced Excel, Power BI
**Certifications**: CA, CMA, CFA, CPA, MBA, ACCA, ICWA

## 📝 Sample Job Description

```
Role: Senior Financial Analyst
Requirements:
- 5+ years financial analysis experience
- Advanced Excel and Power BI proficiency
- Knowledge of GST and Tax compliance
- SAP FICO or Tally ERP experience
- CA/CMA or pursuing CFA
- Strong financial modeling skills
- ROI and EBITDA analysis expertise
```

## 🔐 Environment Variables

Create `.env` files:

**backend/.env**
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/resume-analyzer
NODE_ENV=development
PYTHON_SERVICE_URL=http://localhost:8000
```

**python-service/.env**
```
FLASK_ENV=development
FLASK_DEBUG=1
```

## 💾 Database Schema

### Resume Collection
```javascript
{
  _id: ObjectId,
  fileName: String,
  fileType: String,
  uploadedAt: Date,
  extractedText: String,
  skills: [String],
  certifications: [String]
}
```

### Analysis Collection
```javascript
{
  _id: ObjectId,
  resumeId: ObjectId,
  jobDescription: String,
  matchScore: Number,
  matchedSkills: [String],
  missingSkills: [String],
  suggestions: [String],
  createdAt: Date
}
```

## 🧪 Testing

### Test Resume
- Include: GST, TDS, Financial Modeling, Tally ERP, CA
- Missing: Power BI, Python, CFA

### Test Job Description
- Requires: GST, Power BI, SAP FICO, CFA, Financial Modeling, Python

## 📞 API Examples

### Upload Resume
```bash
curl -X POST http://localhost:5000/api/upload \
  -F "resume=@resume.pdf"
```

### Analyze Resume
```bash
curl -X POST http://localhost:5000/api/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "resumeText": "...",
    "jobDescription": "..."
  }'
```

### Extract Skills (Python Service)
```bash
curl -X POST http://localhost:8000/extract-skills \
  -H "Content-Type: application/json" \
  -d '{
    "resume_text": "...",
    "job_text": "..."
  }'
```

## 🚢 Deployment

### Frontend (Vercel)
```bash
cd frontend
npm run build
# Deploy to Vercel
```

### Backend (Render/AWS)
```bash
cd backend
# Set environment variables in platform
npm start
```

### Python Service (Heroku/Render)
```bash
cd python-service
# Deploy with Procfile
web: python nlp_service.py
```

## 📚 Documentation

- **API Docs**: See API Endpoints section
- **Component Structure**: Frontend components are modular and self-contained
- **Database**: MongoDB Atlas or local MongoDB instance

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📄 License

MIT License - feel free to use this project

## 🎓 Learning Resources

- [spaCy Documentation](https://spacy.io/)
- [NLTK Documentation](https://www.nltk.org/)
- [React.js Guide](https://react.dev/)
- [Express.js API](https://expressjs.com/)
- [MongoDB Tutorial](https://docs.mongodb.com/)

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running: `mongod`
- Check connection string in .env
- Verify database name

### Python Service Errors
- Install spaCy model: `python -m spacy download en_core_web_sm`
- Check Flask port (8000) is available
- Verify NLTK data is downloaded

### File Upload Issues
- Check file format (PDF/DOCX only)
- Verify file size limits
- Ensure uploads directory exists

## 📞 Support

For issues and questions, please open an issue in the repository.

---

**Made with ❤️ for Finance Professionals**
