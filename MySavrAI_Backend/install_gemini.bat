@echo off
echo Installing Gemini AI dependencies...
echo.

pip install google-generativeai==0.3.2
pip install python-dotenv==1.0.0

echo.
echo ✅ Gemini AI dependencies installed successfully!
echo.
echo Next steps:
echo 1. Get your Gemini API key from: https://makersuite.google.com/app/apikey
echo 2. Edit .env file and replace 'your_gemini_api_key_here' with your actual API key
echo 3. Restart the backend server
echo.
pause