@echo off
echo 🏦 MySavrAI - AI-Powered Personal Finance Assistant
echo ================================================
echo.

echo 🔍 Checking if setup is complete...
if not exist "MySavrAI_Backend\requirements.txt" (
    echo ❌ Backend not found. Please run setup first.
    pause
    exit /b 1
)

if not exist "MySavrAI_Frontend\package.json" (
    echo ❌ Frontend not found. Please run setup first.
    pause
    exit /b 1
)

echo ✅ MySavrAI found!
echo.

echo 🐍 Starting Python Backend...
start "MySavrAI Backend" cmd /k "cd MySavrAI_Backend && python api_server.py"

echo ⏳ Waiting for backend to start...
timeout /t 5 /nobreak > nul

echo 🌐 Starting Node.js Frontend...
start "MySavrAI Frontend" cmd /k "cd MySavrAI_Frontend && npm start"

echo ⏳ Waiting for frontend to start...
timeout /t 3 /nobreak > nul

echo.
echo 🎉 MySavrAI is starting up!
echo.
echo 📱 Your app will be available at:
echo    http://localhost:3000
echo.
echo 💡 Tips:
echo    - Backend runs on http://localhost:8000
echo    - Frontend runs on http://localhost:3000
echo    - Use any email for login (OTP shown in console)
echo    - Check README.md for detailed instructions
echo.
echo 🔧 To stop the servers, close both terminal windows
echo.

pause