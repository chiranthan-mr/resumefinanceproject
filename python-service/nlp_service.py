import os
from flask import Flask, request, jsonify
from flask_cors import CORS
import nltk
from nltk.tokenize import word_tokenize, sent_tokenize
from nltk.corpus import stopwords
import re
from dotenv import load_dotenv
from difflib import SequenceMatcher

load_dotenv()

app = Flask(__name__)
CORS(app)

# Download NLTK data
try:
    nltk.data.find('tokenizers/punkt')
except LookupError:
    nltk.download('punkt')

try:
    nltk.data.find('corpora/stopwords')
except LookupError:
    nltk.download('stopwords')

# Finance-specific keywords and patterns
FINANCE_SKILLS = {
    'accounting': ['accounting', 'gst', 'tds', 'taxation', 'auditing', 'bookkeeping', 'tax compliance', 'financial reporting'],
    'analysis': ['financial analysis', 'financial modeling', 'ratio analysis', 'roi', 'ebitda', 'p&l', 'balance sheet', 'forecasting', 'variance analysis'],
    'software': ['tally', 'sap fico', 'quickbooks', 'excel', 'power bi', 'python', 'sql', 'vba', 'oracle', 'netsuite'],
    'certifications': ['ca', 'cma', 'cfa', 'cpa', 'mba', 'acca', 'icwa', 'cs', 'b.com']
}

@app.route('/health', methods=['GET'])
def health():
    return jsonify({'status': 'Python NLP service is running'})

@app.route('/extract-entities', methods=['POST'])
def extract_entities():
    """Extract named entities using regex patterns"""
    try:
        data = request.json
        text = data.get('text', '')
        
        # Simple regex patterns for entity extraction
        email_pattern = r'[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}'
        phone_pattern = r'\+?[\d\s\-()]{10,}'
        date_pattern = r'\d{1,2}[-/]\d{1,2}[-/]\d{2,4}|\d{4}[-/]\d{1,2}[-/]\d{1,2}'
        
        entities = {
            'emails': list(set(re.findall(email_pattern, text))),
            'phones': list(set(re.findall(phone_pattern, text))),
            'dates': list(set(re.findall(date_pattern, text))),
            'numbers': list(set(re.findall(r'\d+%|\$[\d,]+|\d+[\+years]+', text)))
        }
        
        return jsonify(entities)
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/extract-skills', methods=['POST'])
def extract_skills():
    """Extract finance-specific skills from resume and job description"""
    try:
        data = request.json
        resume_text = data.get('resume_text', '').lower()
        job_text = data.get('job_text', '').lower()
        
        resume_skills = []
        job_skills = []
        
        for category, skills in FINANCE_SKILLS.items():
            for skill in skills:
                if skill in resume_text:
                    resume_skills.append(skill)
                if skill in job_text:
                    job_skills.append(skill)
        
        # Remove duplicates
        resume_skills = list(set(resume_skills))
        job_skills = list(set(job_skills))
        
        matched = [s for s in resume_skills if s in job_skills]
        missing = [s for s in job_skills if s not in resume_skills]
        
        return jsonify({
            'resume_skills': resume_skills,
            'job_skills': job_skills,
            'matched_skills': matched,
            'missing_skills': missing,
            'match_percentage': round((len(matched) / len(job_skills) * 100) if job_skills else 0)
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/similarity-score', methods=['POST'])
def similarity_score():
    """Calculate similarity between resume and job description"""
    try:
        data = request.json
        resume_text = data.get('resume_text', '').lower()
        job_text = data.get('job_text', '').lower()
        
        # Simple similarity using common words
        resume_words = set(word_tokenize(resume_text))
        job_words = set(word_tokenize(job_text))
        
        # Calculate Jaccard similarity
        intersection = resume_words & job_words
        union = resume_words | job_words
        
        similarity = len(intersection) / len(union) if union else 0
        similarity_percent = round(similarity * 100, 2)
        
        return jsonify({
            'similarity_score': similarity_percent,
            'interpretation': get_similarity_interpretation(similarity)
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/keyword-analysis', methods=['POST'])
def keyword_analysis():
    """Analyze keyword frequency and suggestions"""
    try:
        data = request.json
        text = data.get('text', '').lower()
        
        # Tokenize
        tokens = word_tokenize(text)
        stop_words = set(stopwords.words('english'))
        filtered_tokens = [t for t in tokens if t.isalnum() and t not in stop_words]
        
        # Count finance keywords
        keyword_count = {}
        for category, keywords in FINANCE_SKILLS.items():
            for keyword in keywords:
                count = len(re.findall(r'\b' + keyword + r'\b', text))
                if count > 0:
                    keyword_count[keyword] = count
        
        # Sort by frequency
        sorted_keywords = sorted(keyword_count.items(), key=lambda x: x[1], reverse=True)
        
        return jsonify({
            'keyword_frequency': dict(sorted_keywords),
            'total_unique_keywords': len(keyword_count),
            'top_keywords': [k[0] for k in sorted_keywords[:10]]
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/resume-quality', methods=['POST'])
def resume_quality():
    """Assess overall resume quality"""
    try:
        data = request.json
        text = data.get('text', '')
        
        score = 0
        feedback = []
        
        # Check length
        word_count = len(text.split())
        if 200 <= word_count <= 600:
            score += 20
        else:
            feedback.append('Resume should be 200-600 words for ATS optimization')
        
        # Check for certifications
        if any(cert in text.lower() for cert in FINANCE_SKILLS['certifications']):
            score += 15
        else:
            feedback.append('Add professional certifications to strengthen the resume')
        
        # Check for metrics/numbers
        if re.search(r'\d+%|\$\d+|decreased|increased|improved', text):
            score += 20
        else:
            feedback.append('Add quantified achievements (percentages, dollar amounts, improvements)')
        
        # Check for software skills
        if any(soft in text.lower() for soft in FINANCE_SKILLS['software']):
            score += 15
        else:
            feedback.append('Mention accounting or finance software proficiency')
        
        # Check for action verbs
        action_verbs = ['managed', 'analyzed', 'implemented', 'developed', 'improved', 'achieved', 'created']
        if any(verb in text.lower() for verb in action_verbs):
            score += 15
        else:
            feedback.append('Use strong action verbs (managed, analyzed, implemented)')
        
        # Check for formatting (basic check for sections)
        sections = ['experience', 'skills', 'education', 'certification']
        sections_found = sum(1 for s in sections if s in text.lower())
        if sections_found >= 3:
            score += 15
        else:
            feedback.append('Ensure all standard resume sections are present')
        
        return jsonify({
            'quality_score': score,
            'feedback': feedback,
            'rating': 'Excellent' if score >= 80 else 'Good' if score >= 60 else 'Fair' if score >= 40 else 'Poor'
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

def get_similarity_interpretation(score):
    if score >= 0.7:
        return "Excellent match - resume aligns well with job"
    elif score >= 0.5:
        return "Good match - resume has relevant content"
    elif score >= 0.3:
        return "Fair match - some relevant content"
    else:
        return "Poor match - limited relevant content"

if __name__ == '__main__':
    app.run(debug=True, port=8000)
