const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const path = require('path');
const { verifyGoogleToken } = require('./google-auth');

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// In-memory storage (replace with database in production)
const users = [];
const verificationCodes = new Map();

// Serve the main HTML file
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Serve the dashboard page
app.get('/dashboard.html', (req, res) => {
    try {
        res.sendFile(path.join(__dirname, 'dashboard.html'));
    } catch (error) {
        console.error('Error serving dashboard.html:', error);
        res.status(404).send('Dashboard page not found');
    }
});

// Serve the dashboard page without .html extension
app.get('/dashboard', (req, res) => {
    console.log('Dashboard route accessed');
    const dashboardPath = path.join(__dirname, 'dashboard.html');
    console.log('Dashboard file path:', dashboardPath);
    
    try {
        res.sendFile(dashboardPath);
    } catch (error) {
        console.error('Error serving dashboard:', error);
        res.status(404).send('Dashboard page not found');
    }
});

// Generate verification code
function generateVerificationCode() {
    return Math.floor(100000 + Math.random() * 900000).toString();
}

// Send verification email (mock function)
function sendVerificationEmail(email, code) {
    console.log(`Sending verification code ${code} to ${email}`);
    // In production, integrate with email service like SendGrid, Nodemailer, etc.
    return true;
}

// Send password reset email (mock function)
function sendPasswordResetEmail(email, resetLink) {
    console.log(`Sending password reset link to ${email}: ${resetLink}`);
    // In production, integrate with email service
    return true;
}

// Routes

// Sign up endpoint
app.post('/api/signup', async (req, res) => {
    try {
        const { firstName, email, password, confirmPassword } = req.body;

        // Validation
        if (!firstName || !email || !password || !confirmPassword) {
            return res.status(400).json({ 
                success: false, 
                message: 'All fields are required' 
            });
        }

        // First name validation
        if (firstName.length < 2) {
            return res.status(400).json({ 
                success: false, 
                message: 'First name must be at least 2 characters long' 
            });
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({ 
                success: false, 
                message: 'Please enter a valid email address' 
            });
        }

        // Password validation
        if (password.length < 8) {
            return res.status(400).json({ 
                success: false, 
                message: 'Password must be at least 8 characters long' 
            });
        }

        if (password !== confirmPassword) {
            return res.status(400).json({ 
                success: false, 
                message: 'Passwords do not match' 
            });
        }

        // Check if user already exists
        const existingUser = users.find(user => user.email === email);
        if (existingUser) {
            return res.status(400).json({ 
                success: false, 
                message: 'User with this email already exists' 
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Generate verification code
        const verificationCode = generateVerificationCode();
        
        // Store user temporarily (unverified)
        const newUser = {
            id: Date.now().toString(),
            firstName,
            email,
            password: hashedPassword,
            isVerified: false,
            createdAt: new Date()
        };

        users.push(newUser);
        verificationCodes.set(email, {
            code: verificationCode,
            expires: Date.now() + 10 * 60 * 1000 // 10 minutes
        });

        // Send verification email
        sendVerificationEmail(email, verificationCode);

        res.json({
            success: true,
            message: 'Account created successfully. Please check your email for verification code.',
            userId: newUser.id
        });

    } catch (error) {
        console.error('Signup error:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Internal server error' 
        });
    }
});

// Verify email endpoint
app.post('/api/verify-email', (req, res) => {
    try {
        const { email, code } = req.body;

        if (!email || !code) {
            return res.status(400).json({ 
                success: false, 
                message: 'Email and verification code are required' 
            });
        }

        const storedCode = verificationCodes.get(email);
        if (!storedCode) {
            return res.status(400).json({ 
                success: false, 
                message: 'No verification code found for this email' 
            });
        }

        if (Date.now() > storedCode.expires) {
            verificationCodes.delete(email);
            return res.status(400).json({ 
                success: false, 
                message: 'Verification code has expired' 
            });
        }

        if (storedCode.code !== code) {
            return res.status(400).json({ 
                success: false, 
                message: 'Invalid verification code' 
            });
        }

        // Mark user as verified
        const user = users.find(u => u.email === email);
        if (user) {
            user.isVerified = true;
            verificationCodes.delete(email);

            // Generate JWT token
            const token = jwt.sign(
                { userId: user.id, email: user.email },
                JWT_SECRET,
                { expiresIn: '24h' }
            );

            res.json({
                success: true,
                message: 'Email verified successfully',
                token,
                user: {
                    id: user.id,
                    firstName: user.firstName,
                    email: user.email,
                    isVerified: user.isVerified
                }
            });
        } else {
            res.status(400).json({ 
                success: false, 
                message: 'User not found' 
            });
        }

    } catch (error) {
        console.error('Verification error:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Internal server error' 
        });
    }
});

// Resend verification code
app.post('/api/resend-code', (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({ 
                success: false, 
                message: 'Email is required' 
            });
        }

        const user = users.find(u => u.email === email);
        if (!user) {
            return res.status(400).json({ 
                success: false, 
                message: 'User not found' 
            });
        }

        if (user.isVerified) {
            return res.status(400).json({ 
                success: false, 
                message: 'Email is already verified' 
            });
        }

        // Generate new verification code
        const verificationCode = generateVerificationCode();
        verificationCodes.set(email, {
            code: verificationCode,
            expires: Date.now() + 10 * 60 * 1000 // 10 minutes
        });

        // Send verification email
        sendVerificationEmail(email, verificationCode);

        res.json({
            success: true,
            message: 'Verification code sent successfully'
        });

    } catch (error) {
        console.error('Resend code error:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Internal server error' 
        });
    }
});

// Sign in endpoint
app.post('/api/signin', async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ 
                success: false, 
                message: 'Email and password are required' 
            });
        }

        // Find user
        const user = users.find(u => u.email === email);
        if (!user) {
            return res.status(400).json({ 
                success: false, 
                message: 'Invalid email or password' 
            });
        }

        // Check password
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(400).json({ 
                success: false, 
                message: 'Invalid email or password' 
            });
        }

        // Check if email is verified
        if (!user.isVerified) {
            return res.status(400).json({ 
                success: false, 
                message: 'Please verify your email before signing in' 
            });
        }

        // Generate JWT token
        const token = jwt.sign(
            { userId: user.id, email: user.email },
            JWT_SECRET,
            { expiresIn: '24h' }
        );

        res.json({
            success: true,
            message: 'Signed in successfully',
            token,
            user: {
                id: user.id,
                firstName: user.firstName,
                email: user.email,
                isVerified: user.isVerified
            }
        });

    } catch (error) {
        console.error('Signin error:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Internal server error' 
        });
    }
});

// Forgot password endpoint
app.post('/api/forgot-password', (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({ 
                success: false, 
                message: 'Email is required' 
            });
        }

        const user = users.find(u => u.email === email);
        if (!user) {
            // Don't reveal if email exists or not for security
            return res.json({
                success: true,
                message: 'If an account with this email exists, you will receive a password reset link.'
            });
        }

        // Generate reset token
        const resetToken = jwt.sign(
            { userId: user.id, email: user.email, type: 'password-reset' },
            JWT_SECRET,
            { expiresIn: '1h' }
        );

        const resetLink = `${req.protocol}://${req.get('host')}/reset-password?token=${resetToken}`;
        
        // Send password reset email
        sendPasswordResetEmail(email, resetLink);

        res.json({
            success: true,
            message: 'If an account with this email exists, you will receive a password reset link.'
        });

    } catch (error) {
        console.error('Forgot password error:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Internal server error' 
        });
    }
});

// Google Sign-In endpoint
app.post('/api/google-signin', async (req, res) => {
    try {
        const { credential } = req.body;

        if (!credential) {
            return res.status(400).json({ 
                success: false, 
                message: 'Google credential is required' 
            });
        }

        // Verify Google token securely
        const verificationResult = await verifyGoogleToken(credential);
        
        if (!verificationResult.success) {
            return res.status(400).json({ 
                success: false, 
                message: verificationResult.error || 'Invalid Google token' 
            });
        }
        
        const { email, name, picture, googleId } = verificationResult.user;
            
            if (!email) {
                return res.status(400).json({ 
                    success: false, 
                    message: 'Unable to get email from Google account' 
                });
            }

            // Check if user already exists
            let user = users.find(u => u.email === email);
            
            if (!user) {
                // Create new user from Google account
                user = {
                    id: Date.now().toString(),
                    email,
                    name,
                    picture,
                    googleId,
                    isVerified: true, // Google accounts are pre-verified
                    isGoogleUser: true,
                    createdAt: new Date()
                };
                users.push(user);
            } else {
                // Update existing user with Google info
                user.name = name;
                user.picture = picture;
                user.googleId = googleId;
                user.isGoogleUser = true;
                user.isVerified = true;
            }

            // Generate JWT token
            const token = jwt.sign(
                { userId: user.id, email: user.email },
                JWT_SECRET,
                { expiresIn: '24h' }
            );

            res.json({
                success: true,
                message: 'Signed in with Google successfully',
                token,
                user: {
                    id: user.id,
                    email: user.email,
                    name: user.name,
                    picture: user.picture,
                    isVerified: user.isVerified,
                    isGoogleUser: user.isGoogleUser
                }
            });



    } catch (error) {
        console.error('Google signin error:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Internal server error' 
        });
    }
});

// AI Chat endpoint - proxy to Python backend
app.post('/api/chat', async (req, res) => {
    try {
        const { message, userName, userEmail } = req.body;
        
        if (!message) {
            return res.status(400).json({ 
                success: false, 
                message: 'Message is required' 
            });
        }
        
        // Use email if available, otherwise fall back to userName or demo
        const userIdentifier = userEmail || userName || 'demo';
        
        try {
            // Try to call Python backend first
            const fetch = require('node-fetch');
            const backendResponse = await fetch(`http://localhost:8000/users/${encodeURIComponent(userIdentifier)}/chat/`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    message: message
                })
            });
            
            if (backendResponse.ok) {
                const backendData = await backendResponse.json();
                return res.json({
                    success: true,
                    response: backendData.ai_response,
                    timestamp: backendData.timestamp,
                    source: 'backend'
                });
            }
        } catch (backendError) {
            console.log('Backend not available, using fallback response');
        }
        
        // Fallback to mock responses if backend is not available
        const aiResponse = generateAIResponse(message, userName);
        
        res.json({
            success: true,
            response: aiResponse,
            timestamp: new Date().toISOString(),
            source: 'fallback'
        });
        
    } catch (error) {
        console.error('Chat API error:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Internal server error' 
        });
    }
});

// Mock AI response function (replace with actual Python backend call)
function generateAIResponse(message, userName = 'User') {
    const lowerMessage = message.toLowerCase();
    
    // Financial analysis responses
    if (lowerMessage.includes('spending') || lowerMessage.includes('expense')) {
        return `📊 Based on your current data, you've spent $2,749.25 this month. Your largest expense categories are:
        
        • Groceries: $1,099.70 (40%)
        • Dining: $687.31 (25%)
        • Transportation: $549.85 (20%)
        
        Would you like tips on reducing expenses in any of these areas?`;
    }
    
    if (lowerMessage.includes('save') || lowerMessage.includes('saving')) {
        return `💰 Great question! You're currently saving $450.75 per month (8.7% of your income).
        
        Here are some personalized tips:
        • Try the 50/30/20 rule: 50% needs, 30% wants, 20% savings
        • Set up automatic transfers to savings
        • Review subscriptions and cancel unused ones
        • Cook at home more often to reduce dining expenses
        
        Would you like me to help you set a specific savings goal?`;
    }
    
    if (lowerMessage.includes('budget') || lowerMessage.includes('plan')) {
        return `📋 Let's create a budget plan! Based on your income of $5,200.00, here's a suggested breakdown:
        
        🏠 Needs (50%): $2,600.00
        🎯 Wants (30%): $1,560.00
        💰 Savings (20%): $1,040.00
        
        You're currently spending $2,749.25. Would you like help adjusting your spending to meet these targets?`;
    }
    
    if (lowerMessage.includes('goal') || lowerMessage.includes('target')) {
        return `🎯 Setting financial goals is smart! Here are some goal ideas based on your current situation:
        
        📅 Short-term (1-3 months):
        • Build an emergency fund of $8,247.75
        
        📅 Medium-term (6-12 months):
        • Save $31,200.00 for major purchases
        
        📅 Long-term (1+ years):
        • Investment portfolio or retirement savings
        
        Which type of goal interests you most?`;
    }
    
    if (lowerMessage.includes('income') || lowerMessage.includes('earn')) {
        return `💵 Your current monthly income is $5,200.00. Here are some ways to potentially increase it:
        
        • Freelance or side gigs in your spare time
        • Skill development for career advancement
        • Passive income through investments
        • Selling items you no longer need
        
        Would you like specific suggestions based on your skills or interests?`;
    }
    
    // Default responses
    const responses = [
        `Hi ${userName}! I'm here to help you make smarter financial decisions. Your current balance is $2,450.75. What would you like to know about your finances?`,
        
        `Looking at your financial data, you're doing well with $450.75 in savings this month! How can I help you optimize your finances further?`,
        
        `I can help you analyze your spending patterns, create budgets, or set savings goals. Your total expenses this month are $2,749.25. What specific area would you like to focus on?`,
        
        `Based on your transaction history, I notice you spend most on groceries and dining. Would you like tips on managing these expenses or advice on other financial topics?`,
        
        `Your financial health looks good! You have $2,450.75 available. I can help with budgeting, saving strategies, or expense analysis. What interests you most?`
    ];
    
    return responses[Math.floor(Math.random() * responses.length)];
}

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log('Available routes:');
    console.log('- GET / (Home page)');
    console.log('- GET /dashboard (Dashboard page)');
    console.log('- GET /dashboard.html (Dashboard page)');
    console.log('- POST /api/chat (AI Chat endpoint)');
});