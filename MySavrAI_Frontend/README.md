# MySavrAI Frontend & Backend

A complete authentication system for MySavrAI with frontend and backend integration.

## Features

### Frontend
- Responsive design with mobile support
- Modal-based authentication system
- Form validation with real-time feedback
- Password strength indicator
- Email verification flow
- Smooth scrolling navigation
- Professional UI/UX design

### Backend
- RESTful API with Express.js
- User registration and authentication
- Email verification system
- Password reset functionality
- JWT token-based authentication
- Password hashing with bcrypt
- Input validation and sanitization

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```
   
   Or for production:
   ```bash
   npm start
   ```

3. **Open your browser:**
   Navigate to `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/signup` - Create new user account
- `POST /api/signin` - Sign in existing user
- `POST /api/verify-email` - Verify email with code
- `POST /api/resend-code` - Resend verification code
- `POST /api/forgot-password` - Request password reset
- `POST /api/google-signin` - Google Sign-In (placeholder)

### Request/Response Examples

#### Sign Up
```javascript
// Request
POST /api/signup
{
  "email": "user@example.com",
  "password": "securepassword123",
  "confirmPassword": "securepassword123"
}

// Response
{
  "success": true,
  "message": "Account created successfully. Please check your email for verification code.",
  "userId": "1234567890"
}
```

#### Email Verification
```javascript
// Request
POST /api/verify-email
{
  "email": "user@example.com",
  "code": "123456"
}

// Response
{
  "success": true,
  "message": "Email verified successfully",
  "token": "jwt-token-here",
  "user": {
    "id": "1234567890",
    "email": "user@example.com",
    "isVerified": true
  }
}
```

## Frontend Features

### Form Validation
- **Email validation:** Proper email format checking
- **Password requirements:** Minimum 8 characters
- **Password matching:** Confirm password must match
- **Real-time feedback:** Instant validation messages
- **Password strength:** Visual strength indicator

### User Experience
- **Loading states:** Button states during API calls
- **Error handling:** User-friendly error messages
- **Success feedback:** Confirmation messages
- **Smooth animations:** Professional transitions
- **Responsive design:** Works on all devices

### Navigation
- **Smooth scrolling:** Header buttons scroll to sections
- **Active states:** Visual feedback for navigation
- **Mobile menu:** Hamburger menu for mobile devices

## Security Features

### Backend Security
- **Password hashing:** bcrypt with salt rounds
- **JWT tokens:** Secure authentication tokens
- **Input validation:** Server-side validation
- **Rate limiting:** (Recommended for production)
- **CORS protection:** Cross-origin request handling

### Frontend Security
- **Client-side validation:** First line of defense
- **Token storage:** localStorage for auth tokens
- **Secure forms:** Proper form handling
- **XSS protection:** Input sanitization

## Production Considerations

### Environment Variables
Create a `.env` file with:
```
JWT_SECRET=your-super-secret-jwt-key
PORT=3000
DATABASE_URL=your-database-connection-string
EMAIL_SERVICE_API_KEY=your-email-service-key
GOOGLE_CLIENT_ID=your-google-client-id
```

### Database Integration
Replace the in-memory storage with a proper database:
- MongoDB with Mongoose
- PostgreSQL with Sequelize
- MySQL with Sequelize

### Email Service Integration
Integrate with email services:
- SendGrid
- Mailgun
- AWS SES
- Nodemailer with SMTP

### Google Sign-In Integration

#### Setup Steps:
1. **Create Google OAuth 2.0 credentials:**
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Create a new project or select existing one
   - Enable Google+ API
   - Create OAuth 2.0 credentials
   - Add your domain to authorized origins

2. **Configure environment variables:**
   ```bash
   cp .env.example .env
   # Edit .env with your Google credentials
   GOOGLE_CLIENT_ID=your-client-id.apps.googleusercontent.com
   GOOGLE_CLIENT_SECRET=your-client-secret
   ```

3. **Update frontend client ID:**
   - Edit `script.js` line with your actual Google Client ID
   - Replace the placeholder client ID in `initializeGoogleSignIn()`

4. **Test Google Sign-In:**
   - Click "Continue with Google" button
   - Complete Google authentication
   - User will be automatically signed in or registered

## File Structure

```
MySavrAI_Frontend/
├── index.html          # Main HTML file
├── style.css           # Styles and responsive design
├── script.js           # Frontend JavaScript logic
├── server.js           # Backend Express server
├── package.json        # Dependencies and scripts
├── README.md           # This file
└── res/               # Resources folder
    ├── bg_logo.png    # Logo with background
    └── logo.png       # Main logo
```

## Development Tips

### Testing the Application
1. **Sign Up Flow:**
   - Fill out registration form
   - Check console for verification code
   - Enter code to verify email

2. **Sign In Flow:**
   - Use verified account credentials
   - Check localStorage for auth token

3. **Password Reset:**
   - Enter email address
   - Check console for reset link

### Debugging
- Check browser console for errors
- Monitor network tab for API calls
- Check server console for backend logs

## 🤖 AI Backend Integration

### **Backend Connection:**
The frontend now connects to the Python FastAPI backend for AI responses:
- **Backend API:** `http://localhost:8000`
- **Frontend:** `http://localhost:3000`
- **AI Endpoint:** `/api/chat` (proxies to Python backend)

### **Starting the Full Application:**

#### **Option 1: Automatic Startup (Recommended)**
```bash
# Windows
start_app.bat

# Or using Python directly
python start_full_app.py
```

#### **Option 2: Manual Startup**
```bash
# Terminal 1: Start Python Backend
cd ../MySavrAI_Backend
pip install -r requirements.txt
python api_server.py

# Terminal 2: Start Node.js Frontend
cd MySavrAI_Frontend
npm install
npm start
```

### **AI Features:**
- **Real-time Chat:** Connect to Python AI backend
- **Financial Analysis:** Personalized spending insights
- **Smart Recommendations:** AI-powered savings advice
- **Contextual Responses:** Based on user's financial data
- **Fallback System:** Works even if backend is offline

### **Backend API Endpoints:**
- `GET /` - API status
- `POST /users/{name}/chat/` - AI chat endpoint
- `GET /users/{name}/summary` - Financial summary
- `POST /users/{name}/advice/` - AI financial advice
- `GET /docs` - Interactive API documentation

## Next Steps

1. **AI Enhancement:** Integrate more sophisticated AI models
2. **Database Integration:** Replace in-memory storage with persistent database
3. **Email Service:** Set up real email sending
4. **Google OAuth:** Complete Google Sign-In integration
5. **Advanced Analytics:** More detailed financial insights
6. **Security Enhancements:** Rate limiting, HTTPS
7. **Testing:** Unit and integration tests
8. **Deployment:** Production deployment setup

## Support

For questions or issues:
1. Check console logs in both frontend and backend
2. Ensure all dependencies are properly installed
3. Verify both servers are running on correct ports
4. Check the API documentation at `http://localhost:8000/docs`