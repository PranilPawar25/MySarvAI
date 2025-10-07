# 🔐 How to Get GitHub Personal Access Token

## Step-by-Step Guide

### 1. Go to GitHub Settings
- Open: https://github.com/settings/tokens
- Or: GitHub.com → Profile Picture → Settings → Developer settings → Personal access tokens → Tokens (classic)

### 2. Generate New Token
- Click **"Generate new token (classic)"**
- Give it a name: `MySavrAI Push Token`
- Set expiration: `90 days` (or longer)

### 3. Select Scopes
- ✅ **repo** (Full control of private repositories)
  - This includes: repo:status, repo_deployment, public_repo, repo:invite, security_events

### 4. Generate Token
- Click **"Generate token"**
- **IMPORTANT**: Copy the token immediately (you won't see it again!)
- Token looks like: `ghp_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx`

### 5. Use Token for Authentication
When running the push command:
- **Username**: `pranu030105-star`
- **Password**: `[paste your token here]`

## 🚀 Quick Commands

```bash
# Set remote to pranu030105-star
git remote remove origin
git remote add origin https://github.com/pranu030105-star/MySarvAI.git

# Push (you'll be prompted for credentials)
git push -u origin main
```

## 💡 Pro Tips

1. **Save the token securely** - you'll need it for future pushes
2. **Don't share the token** - it gives full access to your repositories
3. **Set expiration wisely** - longer is more convenient, shorter is more secure
4. **Use token as password** - not your GitHub account password

## 🔄 Alternative: GitHub CLI (Easiest)

```bash
# Install GitHub CLI
winget install GitHub.cli

# Login (opens browser for authentication)
gh auth login

# Push normally
git push -u origin main
```

## ✅ After Successful Push

Your MySavrAI will be available at:
**https://github.com/pranu030105-star/MySarvAI**

🎉 **Your AI-powered personal finance assistant is now on GitHub!**