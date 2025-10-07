# 📧 Email OTP Authentication Setup

## 🎯 What's New

Your MySavrAI now has:
- ✅ **Email OTP Login** - Secure authentication via email
- ✅ **Fresh Start** - New users start with ₹0 balance
- ✅ **User Database** - All data saved per user email
- ✅ **Reset Dashboard** - Clean slate for each new user

## 🚀 Quick Setup

### 1. **Demo Mode (Works Immediately)**
```bash
# Start backend
cd MySavrAI_Backend
python api_server.py

# Start frontend  
cd MySavrAI_Frontend
npm start

# Open: http://localhost:3000
# Click "Login / Sign Up"
# Enter any email
# OTP will be shown in browser console and response
```

### 2. **Production Mode (Real Email)**
Edit `MySavrAI_Backend/.env`:
```env
EMAIL_USER=your_gmail@gmail.com
EMAIL_PASSWORD=your_app_password
```

**Get Gmail App Password:**
1. Gmail Settings → Security → 2-Step Verification
2. App Passwords → Generate new password
3. Use that password (not your regular Gmail password)

## 🔐 How Authentication Works

### **Step 1: Email Entry**
- User enters email on login page
- System generates 6-digit OTP
- OTP sent to email (or shown in console for demo)

### **Step 2: OTP Verification**
- User enters OTP
- System verifies OTP
- Creates new user account if first time
- Redirects to dashboard with fresh ₹0 balance

### **Step 3: User Session**
- Auth token stored in localStorage
- User data linked to email address
- All financial data saved per user

## 💰 Fresh User Experience

### **New Users Get:**
- ₹0 Current Balance
- ₹0 Total Income  
- ₹0 Total Expenses
- ₹0 Savings
- Empty transaction history
- Clean dashboard

### **Returning Users Get:**
- Their saved financial data
- Previous transactions
- Actual balances
- Personalized AI advice based on history

## 🧪 Testing the System

### **Test New User Flow:**
```bash
# 1. Start both servers
# 2. Go to http://localhost:3000
# 3. Click "Login / Sign Up"
# 4. Enter: newuser@test.com
# 5. Use OTP from console
# 6. See fresh dashboard with ₹0
```

### **Test Returning User:**
```bash
# 1. Login with same email again
# 2. Add some income/expenses
# 3. Logout and login again
# 4. Data should be preserved
```

## 📊 Database Structure

Each user email gets:
```json
{
  "user@email.com": {
    "email": "user@email.com",
    "name": "User Name",
    "profession": "Software Engineer",
    "income": 50000,
    "expenses": [
      {
        "category": "grocery",
        "amount": 5000,
        "item_name": "Weekly shopping",
        "date": "2024-01-15"
      }
    ],
    "added_money": [
      {
        "amount": 50000,
        "source": "salary",
        "date": "2024-01-01"
      }
    ],
    "created_at": "2024-01-01T00:00:00",
    "last_login": "2024-01-15T10:30:00"
  }
}
```

## 🔧 API Endpoints

### **Authentication:**
- `POST /auth/send-otp` - Send OTP to email
- `POST /auth/verify-otp` - Verify OTP and login

### **User Management:**
- `GET /users/{email}` - Get user profile
- `POST /users/{email}/expenses/` - Add expense
- `POST /users/{email}/money/` - Add income

## 🎭 User Experience Flow

1. **Landing Page** → Click "Login / Sign Up"
2. **Login Page** → Enter email → Get OTP
3. **OTP Verification** → Enter OTP → Login success
4. **Dashboard** → Fresh start (₹0) or saved data
5. **AI Chat** → Personalized advice based on user data

## 🔒 Security Features

- ✅ **OTP Expiry** - 10 minutes timeout
- ✅ **Attempt Limiting** - Max 3 OTP attempts
- ✅ **Email Validation** - Proper email format check
- ✅ **Session Management** - Secure token storage
- ✅ **Data Isolation** - Each user's data separate

## 🎉 Benefits

1. **No Passwords** - Secure OTP-based login
2. **Fresh Start** - New users see clean dashboard
3. **Data Persistence** - Returning users keep their data
4. **Personalized AI** - Advice based on actual user data
5. **Easy Setup** - Works in demo mode immediately

## 🚀 Ready to Use!

Your MySavrAI now provides:
- **Secure Authentication** via email OTP
- **Fresh User Experience** with ₹0 starting balance
- **Data Persistence** for returning users
- **Personalized AI Advice** based on user history

Start testing with any email address! 🎯