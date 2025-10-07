@echo off
echo 🏦 Push MySavrAI to pranu030105-star Account
echo =============================================
echo.

echo 🔧 Setting up for pranu030105-star account...
git remote remove origin 2>nul
git remote add origin https://github.com/pranu030105-star/MySarvAI.git
echo ✅ Remote set to pranu030105-star/MySarvAI
echo.

echo 🔐 AUTHENTICATION REQUIRED
echo You need to authenticate as pranu030105-star
echo.
echo 💡 SOLUTION 1: Personal Access Token (Recommended)
echo 1. Go to: https://github.com/settings/tokens
echo 2. Click "Generate new token (classic)"
echo 3. Select scope: "repo" (Full control of private repositories)
echo 4. Copy the generated token
echo 5. When prompted for password below, paste the token
echo.

set /p continue="Press Enter to continue with push (make sure you have the token ready)..."
echo.

echo 🚀 Pushing to GitHub...
echo Username: pranu030105-star
echo Password: [Paste your Personal Access Token]
git push -u origin main

if %errorlevel% equ 0 (
    echo.
    echo 🎉 SUCCESS! MySavrAI pushed to pranu030105-star/MySarvAI!
    echo 📱 Repository: https://github.com/pranu030105-star/MySarvAI
    echo.
    echo ✨ Your AI-powered finance app is now on GitHub!
) else (
    echo.
    echo ❌ Push failed. Possible solutions:
    echo.
    echo 💡 SOLUTION 2: SSH Key (Alternative)
    echo 1. Generate SSH key: ssh-keygen -t ed25519 -C "your_email@example.com"
    echo 2. Add to GitHub: Settings ^> SSH and GPG keys ^> New SSH key
    echo 3. Change remote: git remote set-url origin git@github.com:pranu030105-star/MySarvAI.git
    echo 4. Push: git push -u origin main
    echo.
    echo 💡 SOLUTION 3: GitHub CLI (Easiest)
    echo 1. Install GitHub CLI: winget install GitHub.cli
    echo 2. Login: gh auth login
    echo 3. Push: git push -u origin main
)

echo.
pause