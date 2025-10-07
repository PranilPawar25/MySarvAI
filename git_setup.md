# 🚀 Git Setup Commands for MySavrAI

## Option 1: Create New Repository (Recommended)

```bash
# Initialize git repository
git init

# Add all files
git add .

# Create initial commit
git commit -m "🎉 Initial commit: MySavrAI - AI-Powered Personal Finance Assistant

✨ Features:
- 🤖 AI chatbot with psychological insights
- 📊 Dynamic charts and expense tracking  
- 🔐 Secure email OTP authentication
- 💰 Personalized financial advice
- 🧠 Behavioral economics integration"

# Set main branch
git branch -M main

# Add remote repository
git remote add origin https://github.com/pranu030105-star/MySarvAI.git

# Push to GitHub
git push -u origin main
```

## Option 2: Push Existing Repository

```bash
# Add remote repository
git remote add origin https://github.com/pranu030105-star/MySarvAI.git

# Set main branch
git branch -M main

# Push to GitHub
git push -u origin main
```

## 📝 Commit Message Templates

### For Features:
```bash
git commit -m "✨ Add [feature]: [description]"
```

### For Bug Fixes:
```bash
git commit -m "🐛 Fix [issue]: [description]"
```

### For Documentation:
```bash
git commit -m "📝 Update [docs]: [description]"
```

### For Performance:
```bash
git commit -m "⚡ Improve [performance]: [description]"
```

## 🔧 Useful Git Commands

```bash
# Check status
git status

# Add specific files
git add filename.py

# Add all files
git add .

# Commit with message
git commit -m "Your message"

# Push changes
git push

# Pull latest changes
git pull

# Create new branch
git checkout -b feature/new-feature

# Switch branches
git checkout main
```

## 📋 Pre-commit Checklist

Before committing, make sure:
- [ ] Code is tested and working
- [ ] No sensitive data (API keys, passwords) in commits
- [ ] README.md is updated if needed
- [ ] .gitignore excludes unnecessary files
- [ ] Commit message is descriptive

## 🎯 Repository Structure

```
MySarvAI/
├── README.md                  # Main documentation
├── .gitignore                # Git ignore rules
├── setup.py                  # Automated setup script
├── start_mysavrai.bat        # Quick start script
├── MySavrAI_Backend/         # Python backend
│   ├── api_server.py         # Main API server
│   ├── requirements.txt      # Python dependencies
│   └── .env                  # Environment config
├── MySavrAI_Frontend/        # Node.js frontend
│   ├── server.js             # Express server
│   ├── package.json          # Node dependencies
│   └── *.html, *.js, *.css   # Frontend files
└── docs/                     # Documentation
```

## 🚀 After Pushing to GitHub

1. **Add Repository Description**: "AI-powered personal finance assistant with psychological insights"

2. **Add Topics**: 
   - `artificial-intelligence`
   - `personal-finance`
   - `fastapi`
   - `nodejs`
   - `behavioral-economics`
   - `expense-tracker`
   - `financial-advisor`

3. **Enable GitHub Pages** (optional):
   - Settings → Pages → Source: Deploy from branch
   - Branch: main, folder: / (root)

4. **Create Issues/Projects** for future development

5. **Add License**: MIT License (already configured)

## 🎉 You're All Set!

Your MySavrAI repository is now ready for the world! 🌟