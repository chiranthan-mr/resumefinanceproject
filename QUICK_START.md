# Quick Start Guide

## Prerequisites
- Node.js 16+
- Python 3.8+
- MongoDB
- npm/yarn

## 🚀 Quick Setup (5 minutes)

### Option 1: Manual Setup

#### Backend
```bash
cd backend
npm install
# Create .env file
echo PORT=5000 > .env
echo MONGO_URI=mongodb://localhost:27017/resume-analyzer >> .env
npm run dev
```

#### Python Service
```bash
cd python-service
pip install -r requirements.txt
python -m spacy download en_core_web_sm
python nlp_service.py
```

#### Frontend
```bash
cd frontend
npm install
npm run dev
```

### Option 2: Docker Compose
```bash
docker-compose up -d
```

## 📖 Features Overview

### 1️⃣ Upload Resume
- Supports PDF and DOCX formats
- Automatic text extraction
- Skill and certification detection

### 2️⃣ Input Job Description
- Paste target job requirements
- Automatic skill extraction
- Requirement analysis

### 3️⃣ Get Analysis Results
- **ATS Match Score** (0-100%)
- **Skill Gap Analysis**
- **Missing Certifications**
- **Finance Keywords** highlighting
- **Smart Suggestions** for improvement

## 🧪 Test It Out

### Sample Finance Resume
```
Financial Analyst with 5 years experience in:
- GST and TDS compliance management
- Financial Modeling using Advanced Excel
- Ratio Analysis and EBITDA calculations
- P&L and Balance Sheet preparation
- Tally ERP and SAP FICO implementation
- CA qualification (pursuing CMA)
```

### Sample Job Description
```
Senior Financial Analyst
Required Skills:
- GST/TDS compliance
- Financial Modeling
- Power BI and Advanced Excel
- SAP FICO or Tally ERP
- CA/CMA or CFA certification
- ROI and financial forecasting
- Python programming (preferred)
```

Expected Match: 70-75%

## 🎯 Key Finance Keywords Detected

**Accounting**: GST, TDS, Taxation, Auditing, Bookkeeping, Budgeting
**Analysis**: Financial Modeling, Ratio Analysis, ROI, EBITDA, P&L
**Software**: Tally ERP, SAP FICO, QuickBooks, Excel, Power BI
**Certs**: CA, CMA, CFA, CPA, MBA, ACCA

## 🔗 API Endpoints

```bash
# Upload Resume
POST http://localhost:5000/api/upload
Body: FormData with 'resume' file

# Analyze Resume
POST http://localhost:5000/api/analyze
Body: {
  "resumeText": "...",
  "jobDescription": "..."
}

# Python NLP Services
POST http://localhost:8000/extract-skills
POST http://localhost:8000/similarity-score
POST http://localhost:8000/resume-quality
```

## 📊 Dashboard Sections

1. **Resume Upload** - Drop or select resume file
2. **Job Description** - Paste job requirements
3. **Analysis Results**:
   - Match score visualization
   - Skill matching cards
   - Certification analysis
   - Finance keywords highlighting
   - Improvement suggestions

## 🛠️ Troubleshooting

### MongoDB not connecting
```bash
# Start MongoDB
mongod

# Or use MongoDB Atlas
# Update MONGO_URI in backend/.env
```

### Python service won't start
```bash
# Install spaCy model
python -m spacy download en_core_web_sm

# Check port 8000 is free
netstat -ano | findstr :8000
```

### Frontend can't reach backend
```
Ensure backend is running on port 5000
Check proxy settings in vite.config.js
Verify CORS is enabled
```

## 📚 Project Structure

```
resume-analyzer/
├── frontend/          # React + Tailwind (port 3000)
├── backend/           # Express + MongoDB (port 5000)
├── python-service/    # Flask + spaCy (port 8000)
└── README.md
```

## 🎓 Learning Resources

- React: https://react.dev
- Express: https://expressjs.com
- spaCy: https://spacy.io
- Tailwind: https://tailwindcss.com
- MongoDB: https://mongodb.com

## 📝 Next Steps

1. ✅ Set up all three services
2. ✅ Test with sample resume and job description
3. ✅ Explore the analysis results
4. ✅ Customize finance keywords if needed
5. ✅ Deploy to cloud platform (Vercel + Render)

## 💡 Tips

- Keep MongoDB running in background
- Use Postman to test API endpoints
- Check browser console for errors
- Review backend/python service logs for debugging
- Sample resumes are available in `/samples` (to be created)

---

**Happy Resume Analyzing! 🎉**
