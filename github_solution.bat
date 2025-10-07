@echo off
echo 🏦 MySavrAI - GitHub Setup Solution
echo ====================================
echo.

echo 🔧 Step 1: Fixing Git Configuration
git config --global user.name "pranu030105-star"
git config --global user.email "pranu030105star@gmail.com"
echo ✅ Git config updated
echo.

echo 🔗 Step 2: Fixing Remote Origin
git remote remove origin 2>nul
git remote add origin https://github.com/pranu030105-star/MySarvAI.git
echo ✅ Remote origin updated
echo.

echo 🚀 Step 3: Attempting Push
echo Note: You may be prompted for GitHub credentials
git push -u origin main

if %errorlevel% equ 0 (
    echo.
    echo 🎉 SUCCESS! MySavrAI pushed to GitHub!
    echo 📱 Your repository: https://github.com/pranu030105-star/MySarvAI
) else (
    echo.
    echo ❌ Push failed due to authentication
    echo.
    echo 💡 SOLUTION: Use Personal Access Token
    echo 1. Go to: https://github.com/settings/tokens
    echo 2. Generate new token (classic)
    echo 3. Select 'repo' scope
    echo 4. Copy the token
    echo 5. Run: git push -u origin main
    echo 6. When prompted for password, paste the token
    echo.
    echo 🔄 Alternative: Create repo under PranilPawar25
    git remote remove origin
    git remote add origin https://github.com/PranilPawar25/MySarvAI.git
    echo ✅ Alternative remote set
    echo Now create repository 'MySarvAI' under PranilPawar25 and run:
    echo git push -u origin main
)

echo.
pause