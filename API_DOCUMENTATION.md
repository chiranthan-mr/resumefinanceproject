## API Documentation

### Backend API (Express.js - Port 5000)

#### 1. Upload Resume
**Endpoint:** `POST /api/upload`

**Description:** Upload a resume file (PDF or DOCX format)

**Request:**
```bash
curl -X POST http://localhost:5000/api/upload \
  -F "resume=@path/to/resume.pdf"
```

**Response:**
```json
{
  "message": "Resume uploaded successfully",
  "resumeId": "507f1f77bcf86cd799439011",
  "fileName": "resume.pdf",
  "skills": ["Financial Analysis", "GST", "Tally ERP"],
  "certifications": ["CA", "CMA"],
  "extractedText": "..."
}
```

**Status Codes:**
- `200` - Success
- `400` - No file provided
- `500` - Upload error

---

#### 2. Analyze Resume
**Endpoint:** `POST /api/analyze`

**Description:** Analyze resume against job description

**Request:**
```json
{
  "resumeText": "Full resume text...",
  "jobDescription": "Full job description text..."
}
```

**Response:**
```json
{
  "matchScore": 78,
  "scoreInterpretation": "Good match! Consider adding some recommended skills.",
  "matchedSkills": ["GST", "Financial Analysis", "Tally ERP"],
  "missingSkills": ["Power BI", "Python", "SQL"],
  "foundCertifications": ["CA", "CMA"],
  "recommendedCertifications": ["CFA"],
  "foundKeywords": ["GST", "TDS", "EBITDA", "ROI"],
  "missingKeywords": ["Power BI", "Tableau"],
  "suggestedKeywords": ["Python", "SQL", "Auditing"],
  "strengths": [
    "Strong financial analysis background",
    "Excellent compliance knowledge"
  ],
  "weaknesses": [
    "Power BI skills only mentioned as Basic",
    "No Python/SQL programming"
  ],
  "suggestions": [
    "Add finance-specific keywords: Power BI, Python, SQL",
    "Include measurable achievements with specific numbers",
    "Mention accounting software proficiency prominently",
    "Consider pursuing or mentioning: CFA",
    "Improve resume formatting for ATS - use standard fonts"
  ]
}
```

**Status Codes:**
- `200` - Success
- `400` - Missing parameters
- `500` - Analysis error

---

### Python NLP Service API (Flask - Port 8000)

#### 1. Health Check
**Endpoint:** `GET /health`

**Response:**
```json
{
  "status": "Python NLP service is running"
}
```

---

#### 2. Extract Named Entities
**Endpoint:** `POST /extract-entities`

**Request:**
```json
{
  "text": "John Smith worked at ABC Finance from 2020 to 2023..."
}
```

**Response:**
```json
{
  "persons": ["John Smith"],
  "organizations": ["ABC Finance"],
  "locations": ["Delhi"],
  "dates": ["2020", "2023"]
}
```

---

#### 3. Extract Finance Skills
**Endpoint:** `POST /extract-skills`

**Request:**
```json
{
  "resume_text": "Experienced in GST, TDS, Financial Modeling...",
  "job_text": "Required: GST, Power BI, Python, Financial Modeling..."
}
```

**Response:**
```json
{
  "resume_skills": ["GST", "TDS", "Financial Modeling"],
  "job_skills": ["GST", "Power BI", "Python", "Financial Modeling"],
  "matched_skills": ["GST", "Financial Modeling"],
  "missing_skills": ["Power BI", "Python"],
  "match_percentage": 50
}
```

---

#### 4. Calculate Similarity Score
**Endpoint:** `POST /similarity-score`

**Request:**
```json
{
  "resume_text": "Financial analyst with 5+ years...",
  "job_text": "Senior Financial Analyst required with 5+ years..."
}
```

**Response:**
```json
{
  "similarity_score": 75.32,
  "interpretation": "Excellent match - resume aligns well with job"
}
```

**Similarity Levels:**
- 70-100: Excellent match
- 50-69: Good match
- 30-49: Fair match
- 0-29: Poor match

---

#### 5. Keyword Analysis
**Endpoint:** `POST /keyword-analysis`

**Request:**
```json
{
  "text": "Professional summary with various finance keywords..."
}
```

**Response:**
```json
{
  "keyword_frequency": {
    "financial": 5,
    "analysis": 3,
    "modeling": 2,
    "gst": 2
  },
  "total_unique_keywords": 24,
  "top_keywords": ["financial", "analysis", "modeling", "gst", "tally"]
}
```

---

#### 6. Resume Quality Assessment
**Endpoint:** `POST /resume-quality`

**Request:**
```json
{
  "text": "Resume content here..."
}
```

**Response:**
```json
{
  "quality_score": 75,
  "feedback": [
    "Add professional certifications to strengthen the resume",
    "Mention accounting or finance software proficiency"
  ],
  "rating": "Good"
}
```

**Quality Ratings:**
- 80-100: Excellent
- 60-79: Good
- 40-59: Fair
- 0-39: Poor

---

## Request/Response Examples

### Complete Flow Example

**Step 1: Upload Resume**
```bash
curl -X POST http://localhost:5000/api/upload \
  -F "resume=@john_smith_resume.pdf"
```

Response includes resumeId, extracted skills, certifications.

**Step 2: Get Resume Text**
After upload, the resume text is available.

**Step 3: Analyze Against Job Description**
```bash
curl -X POST http://localhost:5000/api/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "resumeText": "[Extracted resume text]",
    "jobDescription": "[Job description text]"
  }'
```

Gets comprehensive analysis with match score and suggestions.

**Step 4: Get Advanced NLP Analysis (Optional)**
```bash
curl -X POST http://localhost:8000/extract-skills \
  -H "Content-Type: application/json" \
  -d '{
    "resume_text": "[Resume text]",
    "job_text": "[Job text]"
  }'
```

Gets detailed skill matching and comparison.

---

## Error Handling

### Common Error Responses

```json
{
  "message": "Please upload a PDF or DOCX file",
  "code": "INVALID_FILE_TYPE"
}
```

```json
{
  "message": "Resume text and job description required",
  "code": "MISSING_PARAMETERS"
}
```

```json
{
  "message": "No file uploaded",
  "code": "NO_FILE"
}
```

---

## Rate Limiting

- No rate limiting in development
- Production: 100 requests per minute per IP
- File upload size limit: 50MB

---

## Content Types

### Supported Resume Formats
- `application/pdf` - PDF files
- `application/vnd.openxmlformats-officedocument.wordprocessingml.document` - DOCX files

### Request Headers
```
Content-Type: application/json
Accept: application/json
```

---

## Testing with Postman

1. Create new Collection: "Resume Analyzer"
2. Add requests:
   - POST `/upload` - Form-data with resume file
   - POST `/analyze` - JSON with resume and job text
   - POST `/extract-skills` - JSON with texts

---

## Webhooks & Notifications

Currently not implemented. Can be added for:
- Email notifications on analysis completion
- Slack notifications for new resumes
- Database webhooks for real-time updates

