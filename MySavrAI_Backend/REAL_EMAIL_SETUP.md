# 📧 Real Email Setup Guide

## 🎯 Setup Gmail for OTP Sending

### Step 1: Enable 2-Factor Authentication
1. Go to [Google Account Settings](https://myaccount.google.com/)
2. Click **Security** → **2-Step Verification**
3. Follow the setup process

### Step 2: Generate App Password
1. In Security settings, find **App passwords**
2. Click **Generate app password**
3. Select **Mail** as the app
4. Copy the 16-character password (like: `abcd efgh ijkl mnop`)

### Step 3: Update .env File
Edit `MySavrAI_Backend/.env`:
```env
EMAIL_USER=your_actual_email@gmail.com
EMAIL_PASSWORD=abcd efgh ijkl mnop
```

### Step 4: Test Email
```bash
# Restart backend
python api_server.py

# Try login with your email
# OTP will be sent to your actual email
```

## 🔧 Alternative: Use Demo Mode

The system works perfectly in demo mode:
- OTP shown in browser
- OTP printed in backend console  
- Auto-filled for easy testing
- No email setup required

## 🚀 Quick Test

1. **Start Backend**: `python api_server.py`
2. **Start Frontend**: `npm start` 
3. **Open**: `http://localhost:3000`
4. **Click**: "Login / Sign Up"
5. **Enter**: any email (like `test@example.com`)
6. **See**: OTP displayed prominently on screen
7. **Login**: OTP auto-filled, just click verify!

Demo mode is perfect for development and testing! 🎉