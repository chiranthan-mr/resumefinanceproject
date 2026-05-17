# Deployment Guide

## 🚀 Deploying Resume Analyzer

### Prerequisites for Deployment
- GitHub account
- Vercel account (Frontend)
- Render or AWS account (Backend)
- Heroku or Render account (Python Service)
- MongoDB Atlas account
- SendGrid account (for emails, optional)

---

## 📱 Step 1: Frontend Deployment (Vercel)

### Option 1: Deploy from Git

1. Push code to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git push origin main
```

2. Go to [Vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your Git repository
5. Set environment variables:
```
VITE_API_URL=https://your-backend-url.com/api
VITE_PYTHON_SERVICE_URL=https://your-python-service.com
```
6. Click "Deploy"

### Option 2: CLI Deployment
```bash
npm install -g vercel
cd frontend
vercel
```

---

## 🔧 Step 2: Backend Deployment (Render)

### Using Git

1. Go to [Render.com](https://render.com)
2. Click "New +" → "Web Service"
3. Connect GitHub repository
4. Configure:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
5. Add environment variables:
```
PORT=5000
MONGO_URI=mongodb+srv://user:password@cluster.mongodb.net/resume-analyzer
NODE_ENV=production
PYTHON_SERVICE_URL=https://your-python-service.com
```
6. Click "Create Web Service"

### Manual Deployment

```bash
# Create requirements file
cat > requirements-backend.txt << EOF
node
npm
EOF

# Deploy to Heroku
heroku create resume-analyzer-backend
git push heroku main
```

---

## 🐍 Step 3: Python Service Deployment

### Option 1: Render

1. Go to [Render.com](https://render.com)
2. Click "New +" → "Web Service"
3. Create new repository with Dockerfile
4. Configure:
   - **Build Command:** `pip install -r requirements.txt && python -m spacy download en_core_web_sm`
   - **Start Command:** `python nlp_service.py`
5. Add environment variables:
```
FLASK_ENV=production
FLASK_DEBUG=0
```
6. Deploy

### Option 2: Heroku

```bash
cd python-service

# Create Procfile
echo "web: python nlp_service.py" > Procfile

# Deploy
heroku create resume-analyzer-nlp
git push heroku main
```

### Option 3: Docker Hub

```bash
# Build image
docker build -t username/resume-nlp:latest .

# Push to Docker Hub
docker push username/resume-nlp:latest

# Deploy to any container platform
# (AWS ECS, Google Cloud Run, etc.)
```

---

## 📊 Step 4: Database Setup (MongoDB Atlas)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create Free Cluster
3. Create database: `resume-analyzer`
4. Create user with strong password
5. Whitelist IPs (or 0.0.0.0 for testing)
6. Get connection string:
```
mongodb+srv://username:password@cluster.mongodb.net/resume-analyzer?retryWrites=true&w=majority
```
7. Add to backend `.env`:
```
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/resume-analyzer
```

---

## 🔗 Step 5: Connect All Services

Update your deployed services with correct URLs:

### Frontend (Vercel environment variables)
```
VITE_API_URL=https://resume-analyzer-backend.onrender.com/api
VITE_PYTHON_SERVICE_URL=https://resume-nlp.onrender.com
```

### Backend (Render environment variables)
```
PYTHON_SERVICE_URL=https://resume-nlp.onrender.com
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/resume-analyzer
```

---

## 🔒 Security Checklist

- [ ] Enable HTTPS everywhere
- [ ] Set strong MongoDB passwords
- [ ] Use environment variables for all secrets
- [ ] Enable CORS only for your domain
- [ ] Set file upload size limits
- [ ] Validate all user inputs
- [ ] Use rate limiting
- [ ] Enable database backups
- [ ] Monitor error logs
- [ ] Set up security headers

### CORS Configuration (backend/server.js)
```javascript
app.use(cors({
  origin: process.env.ALLOWED_ORIGINS.split(','),
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}))
```

---

## 📈 Performance Optimization

### Frontend
```bash
# Build optimization
npm run build

# Serve with gzip
npm install -g serve
serve -s dist -l 3000 --gzip
```

### Backend
```javascript
// Add compression
import compression from 'compression'
app.use(compression())

// Add caching
app.set('etag', false)
```

### Database
```javascript
// Create indexes
db.resumes.createIndex({ uploadedAt: -1 })
db.analyses.createIndex({ matchScore: 1, createdAt: -1 })
```

---

## 📊 Monitoring & Logging

### Sentry for Error Tracking
```bash
npm install @sentry/react
```

### Vercel Analytics
- Built-in to Vercel
- View performance metrics in dashboard

### Render Logs
- Available in Render dashboard
- Automatic error notifications

---

## 🔄 CI/CD Pipeline

### GitHub Actions (.github/workflows/deploy.yml)
```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v2
      
      - name: Deploy Frontend
        run: |
          npm install
          npm run build
          # Deploy to Vercel
      
      - name: Deploy Backend
        run: |
          # Deploy to Render
```

---

## 🧪 Post-Deployment Testing

1. **Test API Endpoints**
```bash
# Health checks
curl https://your-frontend.com
curl https://your-backend.com/health
curl https://your-python-service.com/health

# Test resume upload
curl -X POST https://your-backend.com/api/upload \
  -F "resume=@test.pdf"

# Test analysis
curl -X POST https://your-backend.com/api/analyze \
  -H "Content-Type: application/json" \
  -d '{"resumeText":"...", "jobDescription":"..."}'
```

2. **Performance Testing**
```bash
npm install -g artillery

# Create load test
artillery quick --count 100 --num 10 https://your-backend.com/health
```

3. **Security Scanning**
```bash
npm install -g snyk
snyk test
```

---

## 💾 Backups

### MongoDB Atlas Auto Backups
- Enable in Atlas console
- Automatic daily snapshots
- 35-day retention

### Manual Backup
```bash
mongodump --uri "mongodb+srv://user:pass@cluster.mongodb.net/resume-analyzer" \
  --out ./backups/$(date +%Y%m%d)
```

---

## 📱 Mobile Optimization

### For React App
```javascript
// Add viewport meta tag in index.html
<meta name="viewport" content="width=device-width, initial-scale=1.0">

// Use responsive images
<img srcSet="small.jpg 480w, large.jpg 1024w" />
```

---

## 🌍 Domain Setup

### Connect Custom Domain to Vercel
1. Go to Vercel project settings
2. Add domain
3. Update DNS records:
```
CNAME  www  cname.vercel.com
```

---

## 🆘 Troubleshooting Deployment

### Backend not connecting to database
```bash
# Test connection
mongosh "mongodb+srv://user:pass@cluster.mongodb.net/"

# Check whitelist IPs in MongoDB Atlas
```

### Python service returning 502
```bash
# Check logs in Render
# Restart service
# Check spaCy model is downloaded
```

### Frontend showing blank page
```bash
# Check console for errors
# Verify API URL in environment variables
# Check CORS settings
```

---

## 📊 Monitoring Dashboard

Set up uptime monitoring:

### Uptime Robot
- Monitor API endpoints
- Get alerts if service goes down
- Free tier available

### LogRocket (Frontend)
```javascript
import LogRocket from 'logrocket'
LogRocket.init('app-id')
```

---

## 🚀 Scaling for Production

### When to scale:
- Traffic > 1000 requests/day
- Database > 1GB
- Need 99.9% uptime

### Scaling options:
1. **Horizontal** - Add more servers
2. **Vertical** - Upgrade server resources
3. **Database** - Use read replicas
4. **Cache** - Add Redis layer

---

## 📞 Support & Maintenance

### Regular Tasks
- Monitor error logs daily
- Update dependencies monthly
- Review security alerts weekly
- Backup database daily
- Check performance metrics weekly

### Emergency Contacts
- Render support
- MongoDB Atlas support
- Vercel support

---

**Deployment Complete! 🎉**

Your Resume Analyzer is now live and accessible to users worldwide.

