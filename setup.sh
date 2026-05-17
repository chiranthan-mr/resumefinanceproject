#!/bin/bash

echo "=== Resume Analyzer Setup ==="
echo

echo "Step 1: Setting up Backend..."
cd backend
npm install
cp .env.example .env
echo "Backend setup complete!"
echo

cd ..

echo "Step 2: Setting up Python NLP Service..."
cd python-service
pip install -r requirements.txt
python -m spacy download en_core_web_sm
echo "Python service setup complete!"
echo

cd ..

echo "Step 3: Setting up Frontend..."
cd frontend
npm install
cp .env.example .env
echo "Frontend setup complete!"
echo

cd ..

echo "=== Setup Complete! ==="
echo
echo "To start the application:"
echo "  1. Terminal 1: cd backend && npm run dev"
echo "  2. Terminal 2: cd python-service && python nlp_service.py"
echo "  3. Terminal 3: cd frontend && npm run dev"
echo
echo "Then open http://localhost:3000 in your browser"
