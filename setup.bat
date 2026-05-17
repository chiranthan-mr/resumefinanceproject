echo "=== Resume Analyzer Setup ==="
echo.

echo "Step 1: Setting up Backend..."
cd backend
call npm install
copy .env.example .env
echo Backend setup complete!
echo.

cd ..

echo "Step 2: Setting up Python NLP Service..."
cd python-service
call setup.bat
echo Python service setup complete!
echo.

cd ..

echo "Step 3: Setting up Frontend..."
cd frontend
call npm install
copy .env.example .env
echo Frontend setup complete!
echo.

cd ..

echo "=== Setup Complete! ==="
echo.
echo "To start the application:"
echo   1. Terminal 1: cd backend && npm run dev
echo   2. Terminal 2: cd python-service && python nlp_service.py
echo   3. Terminal 3: cd frontend && npm run dev
echo.
echo "Then open http://localhost:3000 in your browser"
pause
