from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional, Dict
import json
import os
from datetime import datetime, timedelta
from transformers import pipeline
import uvicorn
import google.generativeai as genai
from dotenv import load_dotenv
import smtplib
import email.mime.text as mime_text
import email.mime.multipart as mime_multipart
import random
import string

# Load environment variables
load_dotenv()

# Email Configuration
EMAIL_HOST = "smtp.gmail.com"
EMAIL_PORT = 587
EMAIL_USER = os.getenv("EMAIL_USER", "your_email@gmail.com")
EMAIL_PASSWORD = os.getenv("EMAIL_PASSWORD", "your_app_password")

# OTP Storage (In production, use Redis or database)
otp_storage = {}

# Initialize FastAPI app
app = FastAPI(
    title="MySavrAI API",
    description="Personal Financial AI Advisor API",
    version="1.0.0"
)

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load sentiment analysis model
print("Loading AI model...")
sentiment_model = pipeline("sentiment-analysis")

# Configure Gemini AI with psychological models
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
if GEMINI_API_KEY and GEMINI_API_KEY != "your_gemini_api_key_here":
    genai.configure(api_key=GEMINI_API_KEY)
    gemini_model = genai.GenerativeModel('gemini-2.5-flash')
    print("✅ Gemini AI with Psychological Models configured successfully!")
else:
    gemini_model = None
    print("⚠️ Gemini API key not found. Using enhanced fallback responses.")

# Psychological Money Models & Behavioral Economics
PSYCHOLOGICAL_FRAMEWORKS = {
    "loss_aversion": "People feel losses twice as strongly as gains",
    "mental_accounting": "Money is treated differently based on its source or intended use",
    "anchoring_bias": "First price seen becomes reference point for all decisions",
    "present_bias": "Immediate rewards valued more than future benefits",
    "social_proof": "Decisions influenced by what others are doing",
    "scarcity_effect": "Limited availability increases perceived value",
    "endowment_effect": "We value things more once we own them"
}

# Data models
class User(BaseModel):
    name: str
    profession: str
    income: float

class Expense(BaseModel):
    category: str
    amount: float
    item_name: Optional[str] = None
    reason: Optional[str] = None

class MoneyAdd(BaseModel):
    amount: float
    source: str

class AIAdviceRequest(BaseModel):
    item: str
    price: float
    reason: str

class EmailLogin(BaseModel):
    email: str

class OTPVerification(BaseModel):
    email: str
    otp: str

class UserRegistration(BaseModel):
    email: str
    name: str
    profession: Optional[str] = "Not specified"

# Database functions
DATA_FILE = "database.json"

def load_data():
    try:
        with open(DATA_FILE, "r") as f:
            return json.load(f)
    except (FileNotFoundError, json.JSONDecodeError):
        return {}

def save_data(data):
    with open(DATA_FILE, "w") as f:
        json.dump(data, f, indent=4)

# Email and OTP Functions
def generate_otp():
    """Generate a 6-digit OTP"""
    return ''.join(random.choices(string.digits, k=6))

def send_otp_email(email: str, otp: str):
    """Send OTP via email"""
    try:
        msg = mime_multipart.MIMEMultipart()
        msg['From'] = EMAIL_USER
        msg['To'] = email
        msg['Subject'] = "MySavrAI - Your Login OTP"
        
        body = f"""
        <html>
        <body>
        <h2>MySavrAI Login Verification</h2>
        <p>Your OTP for login is: <strong style="font-size: 24px; color: #4CAF50;">{otp}</strong></p>
        <p>This OTP will expire in 10 minutes.</p>
        <p>If you didn't request this, please ignore this email.</p>
        <br>
        <p>Best regards,<br>MySavrAI Team</p>
        </body>
        </html>
        """
        
        msg.attach(mime_text.MIMEText(body, 'html'))
        
        server = smtplib.SMTP(EMAIL_HOST, EMAIL_PORT)
        server.starttls()
        server.login(EMAIL_USER, EMAIL_PASSWORD)
        text = msg.as_string()
        server.sendmail(EMAIL_USER, email, text)
        server.quit()
        
        return True
    except Exception as e:
        print(f"Email sending error: {e}")
        return False

def create_new_user(email: str, name: str, profession: str = "Not specified"):
    """Create a new user with fresh data"""
    return {
        "email": email,
        "name": name,
        "profession": profession,
        "income": 0,
        "expenses": [],
        "added_money": [],
        "created_at": datetime.now().isoformat(),
        "last_login": datetime.now().isoformat()
    }

# Advanced AI Analysis with Gemini
async def get_gemini_financial_advice(user_data: dict, query: str, analysis_type: str = "purchase") -> str:
    """Get advanced financial advice using Gemini AI with psychological models and behavioral economics"""
    
    if not gemini_model:
        return get_fallback_advice(user_data, query, analysis_type)
    
    try:
        # Prepare user context
        income = user_data.get('income', 0)
        expenses = user_data.get('expenses', [])
        total_spent = sum(exp.get('amount', 0) for exp in expenses)
        savings_rate = ((income - total_spent) / income * 100) if income > 0 else 0
        
        # Get detailed analysis if available
        detailed_analysis = user_data.get("detailed_analysis", "")
        insights = user_data.get("insights", {})
        
        # Enhanced prompt with transaction analysis and psychological models
        prompt = f"""
You are MySavrAI, a friendly financial advisor who understands both money and human psychology. 

USER FINANCIAL PROFILE:
{detailed_analysis}

USER QUERY: {query}

PSYCHOLOGICAL FRAMEWORK:
- Loss Aversion: People hate losing money 2x more than gaining it
- Mental Accounting: We treat money differently based on its source  
- Present Bias: We prefer immediate rewards over future benefits
- Anchoring: First price becomes our reference point
- Social Proof: We follow what others do
- Scarcity Effect: Limited time/quantity increases desire

RESPONSE INSTRUCTIONS:
1. Respond like a caring friend who knows their spending habits
2. Reference their actual transactions and patterns when relevant
3. Use their spending data to give personalized advice
4. Give advice in conversational "packages" (short chunks)
5. Use emojis and casual language
6. Ask follow-up questions about their specific spending patterns
7. Keep under 150 words, use ₹ for amounts

EXAMPLES OF PERSONALIZED RESPONSES:
- "I see you spent ₹X on [category] recently..."
- "Your [top spending category] expenses are quite high..."
- "Based on your ₹X savings rate..."
- "Looking at your recent [specific transaction]..."

Respond as a friend who has been tracking their finances and cares about their wellbeing.
"""

        response = gemini_model.generate_content(prompt)
        # Post-process response to make it more conversational
        processed_response = make_response_conversational(response.text, query)
        return processed_response
        
    except Exception as e:
        error_msg = str(e)
        print(f"Gemini API error: {error_msg}")
        
        # Handle specific quota exceeded error
        if "429" in error_msg or "quota" in error_msg.lower():
            return get_enhanced_fallback_advice(user_data, query, analysis_type, "quota_exceeded")
        else:
            return get_fallback_advice(user_data, query, analysis_type)

def make_response_conversational(response: str, original_query: str) -> str:
    """Make Gemini responses more conversational and add follow-up questions"""
    
    # Add conversational follow-ups based on query type
    query_lower = original_query.lower()
    
    follow_ups = []
    
    if "buy" in query_lower or "purchase" in query_lower:
        follow_ups = [
            "What's making you want this right now? 🤔",
            "Have you been thinking about this for a while or just saw it?",
            "Is there a specific reason you need it this month?"
        ]
    elif "save" in query_lower:
        follow_ups = [
            "What's your biggest money goal right now?",
            "What usually tempts you to spend? 😅",
            "Want to try a fun savings challenge?"
        ]
    elif "budget" in query_lower:
        follow_ups = [
            "What's your biggest expense that surprises you?",
            "Are you more of a spender or saver naturally?",
            "Want help tracking expenses for a week?"
        ]
    
    # Add a random follow-up to keep conversation going
    if follow_ups:
        import random
        follow_up = random.choice(follow_ups)
        response += f"\n\n{follow_up}"
    
    return response

def get_enhanced_fallback_advice(user_data: dict, query: str, analysis_type: str, reason: str = "general") -> str:
    """Enhanced fallback advice with transaction analysis"""
    income = user_data.get('income', 0)
    expenses = user_data.get('expenses', [])
    total_spent = sum(exp.get('amount', 0) for exp in expenses)
    available_budget = income - total_spent
    savings_rate = ((available_budget) / income * 100) if income > 0 else 0
    
    # Get transaction insights if available
    insights = user_data.get('insights', {})
    detailed_analysis = user_data.get('detailed_analysis', '')
    
    # Handle different types of queries
    query_lower = query.lower()
    
    # Add more natural conversation patterns
    if any(word in query_lower for word in ["thanks", "thank you", "awesome", "great", "cool"]):
        return "You're welcome! 😊 Happy to help! Got any other money questions? I'm all ears!"
    
    if any(word in query_lower for word in ["boring", "complicated", "difficult", "hard"]):
        return "I get it - money stuff can be overwhelming! 😅 Let's keep it simple. What's one thing about your finances that's bugging you right now? We'll tackle it together!"
    
    if "help" in query_lower and "money" in query_lower:
        return "Absolutely! Money help is what I do best 💪 Are you looking to save more, spend less, or make a big purchase decision? Just tell me what's going on!"
    
    if any(word in query_lower for word in ["broke", "poor", "no money", "tight"]):
        return "I feel you! 😔 Money can be tight sometimes. Let's see what we can do - even small changes can make a big difference. What's your biggest expense right now?"
    
    if "rich" in query_lower or "wealthy" in query_lower:
        return "Haha, we all want to be rich! 💰 The secret? Start small, be consistent, and don't try to get rich quick. What's your current financial goal?"
    
    if any(word in query_lower for word in ["confused", "lost", "don't know", "clueless"]):
        return "No worries, we've all been there! 🤗 Money stuff can be confusing. Let's start simple - what's one financial thing that's been on your mind lately?"
    
    # Spending analysis queries
    if any(word in query_lower for word in ["spending", "spend", "where", "analysis", "patterns"]):
        if insights and insights.get('top_spending_categories'):
            top_categories = insights['top_spending_categories'][:3]
            response = f"Looking at your spending patterns... 📊\n\nYour top expenses:\n"
            for i, (category, amount) in enumerate(top_categories, 1):
                percentage = (amount / total_spent * 100) if total_spent > 0 else 0
                response += f"{i}. {category.title()}: ₹{amount:,.0f} ({percentage:.0f}%)\n"
            
            if insights.get('financial_health'):
                response += f"\n{insights['financial_health']}"
            
            response += f"\nWhat would you like to focus on improving? 🎯"
            return response
        else:
            return f"I'd love to analyze your spending! Add some transactions first, then I can give you personalized insights about where your money goes. What did you spend on recently? 📝"
    
    # How am I doing queries
    if any(phrase in query_lower for phrase in ["how am i doing", "how's my", "my progress", "financial health"]):
        if insights:
            return f"Let me check your financial health! 🏥\n\n💰 You're earning ₹{insights['total_income']:,.0f} and spending ₹{insights['total_expenses']:,.0f}\n📈 Savings rate: {insights['savings_rate']}%\n🛒 Average transaction: ₹{insights['avg_transaction']:,.0f}\n\n{insights['financial_health']}\n\nWant specific advice on any area? 🤔"
        else:
            return f"I'd love to assess your financial health! Add some income and expenses first, then I can give you a detailed analysis. How much do you typically earn and spend? 💭"
    
    if "how are you" in query_lower or "hello" in query_lower or "hi" in query_lower:
        if income == 0:
            return "Hey there! I'm doing great, thanks for asking! 😊 I'm MySavrAI, your personal finance buddy. I noticed you haven't set up your financial profile yet - would you like to tell me about your income and expenses so I can give you better advice? Or just ask me anything about money!"
        else:
            return f"Hi! I'm doing awesome, thanks! 😊 I see you're earning ₹{income:,.0f} and spending around ₹{total_spent:,.0f}. That's a {savings_rate:.0f}% savings rate - not bad! What's on your mind today? Need help with any financial decisions?"
    
    elif "buy" in query_lower or "purchase" in query_lower:
        # Extract price if mentioned
        import re
        price_match = re.search(r'₹?(\d+(?:,\d+)*)', query)
        estimated_price = int(price_match.group(1).replace(',', '')) if price_match else 0
        
        if estimated_price > 0:
            affordability_ratio = (estimated_price / income * 100) if income > 0 else 100
            
            if affordability_ratio > 50:
                recommendation = "⚠️ **WAIT & SAVE**"
                advice = f"This purchase represents {affordability_ratio:.1f}% of your income. Consider saving for a few months first."
            elif affordability_ratio > 25:
                recommendation = "🤔 **PLAN CAREFULLY**"
                advice = f"This is manageable but requires planning. Ensure you maintain emergency savings."
            else:
                recommendation = "✅ **LOOKS GOOD**"
                advice = f"You can afford this comfortably! It's only {affordability_ratio:.1f}% of your income."
            
            if affordability_ratio > 50:
                return f"Whoa! ₹{estimated_price:,.0f} is {affordability_ratio:.0f}% of your income! 😅\n\nHere's the psychology: our brains hate losing money twice as much as we love gaining it. Right now you're feeling the excitement, but imagine the stress if this messes up your budget.\n\nSleep on it for a week? If you still want it after saving more, go for it! What's the rush? 🤔"
            elif affordability_ratio > 25:
                return f"₹{estimated_price:,.0f} is {affordability_ratio:.0f}% of your income - not terrible, but... 🤷‍♂️\n\nWe tend to justify purchases when we 'can afford them' (mental accounting bias). But can you COMFORTABLY afford it?\n\nImagine you bought it - how would you feel in 3 months? Trust that gut feeling! What do you think?"
            else:
                return f"Nice! ₹{estimated_price:,.0f} is only {affordability_ratio:.0f}% of your income! 👍\n\nQuick psychology check: need it or want it because it's trending? (Scarcity effect tricks!)\n\nIf it's genuine and you've thought about it, go for it! What's making you want this? 😉"
        
        return f"I'd love to help you with that purchase decision! Just tell me what you're thinking of buying and how much it costs. Like 'Should I buy a new phone for ₹25,000?' - then I can give you my honest opinion based on your ₹{income:,.0f} income. What's caught your eye? 👀"
    
    elif "save" in query_lower or "saving" in query_lower:
        # Use transaction insights for personalized advice
        if insights and insights.get('top_spending_categories'):
            top_category, top_amount = insights['top_spending_categories'][0]
            percentage = (top_amount / total_spent * 100) if total_spent > 0 else 0
            
            if savings_rate > 20:
                return f"You're crushing it with {savings_rate:.0f}% savings! 🎉 I see you spend most on {top_category} (₹{top_amount:,.0f}). Maybe try the 'pay yourself first' rule - save before you spend. What's your biggest savings goal?"
            elif savings_rate > 10:
                return f"Decent {savings_rate:.0f}% savings rate! 👍 Looking at your spending, {top_category} takes ₹{top_amount:,.0f} ({percentage:.0f}%). Could you cut that by 10%? That's ₹{top_amount*0.1:,.0f} more savings right there!"
            else:
                return f"Let's boost those savings! 💪 You're spending ₹{top_amount:,.0f} on {top_category} - that's {percentage:.0f}% of your expenses. Even saving ₹500 from that category would help. What's one small change you could make?"
        else:
            if savings_rate > 20:
                return f"You're already doing great! Saving {savings_rate:.0f}% is awesome 🎉 Want to level up? Try the envelope method or automate your savings!"
            elif savings_rate > 10:
                return f"Not bad! You're saving {savings_rate:.0f}% which is better than most people. Want to hit that sweet 20% target?"
            else:
                return f"Let's be honest - saving is tough! 😅 But you're earning ₹{income:,.0f}, so let's start small. Can you save just ₹1,000 this month?"
    
    elif "budget" in query_lower:
        needs_budget = income * 0.5
        wants_budget = income * 0.3
        savings_budget = income * 0.2
        
        return f"Budgeting time! 💪 Here's the deal - with your ₹{income:,.0f} income, try this: ₹{needs_budget:,.0f} for essentials (rent, food, bills), ₹{wants_budget:,.0f} for fun stuff (movies, eating out), and ₹{savings_budget:,.0f} for savings. Right now you're spending ₹{total_spent:,.0f} - how does that sound? Realistic or need some tweaking?"
    
    # Default friendly response
    if income == 0:
        return "Hey! I'm MySavrAI, your friendly financial advisor 😊 I'm here to chat about money stuff - budgeting, saving, whether you should buy that thing you've been eyeing... What's on your mind?"
    else:
        return f"I'm here to help with your money questions! I see you're earning ₹{income:,.0f} - want to chat about saving more, spending smarter, or just need someone to talk you out of an impulse purchase? 😄 What's up?"

def get_fallback_advice(user_data: dict, query: str, analysis_type: str) -> str:
    """Basic fallback advice when Gemini is not available"""
    return get_enhanced_fallback_advice(user_data, query, analysis_type, "general")

# Categories
CATEGORIES = [
    "home", "grocery", "bills", "health", "other", "car", "clothes",
    "communication", "eating out", "entertainment", "food", "sports",
    "pets", "taxi", "transport", "toiletry"
]

# API Endpoints

@app.get("/")
async def root():
    return {"message": "MySavrAI API is running!", "version": "1.0.0"}

# Authentication Endpoints
@app.post("/auth/send-otp")
async def send_login_otp(email_data: EmailLogin):
    """Send OTP to email for login"""
    try:
        email = email_data.email.lower().strip()
        
        # Generate OTP
        otp = generate_otp()
        
        # Store OTP with expiration (10 minutes)
        otp_storage[email] = {
            "otp": otp,
            "expires_at": datetime.now() + timedelta(minutes=10),
            "attempts": 0
        }
        
        # Send email (if configured)
        if EMAIL_USER != "your_email@gmail.com" and EMAIL_PASSWORD != "your_app_password":
            email_sent = send_otp_email(email, otp)
            if not email_sent:
                return {"success": False, "message": "Failed to send email. Please try again."}
            return {
                "success": True, 
                "message": "OTP sent to your email! Check your inbox.",
                "demo_otp": None
            }
        else:
            # Demo mode - show OTP in multiple places
            print(f"\n🔐 DEMO OTP for {email}: {otp}")
            print(f"📧 Email not configured - using demo mode")
            print(f"⏰ OTP expires in 10 minutes\n")
            
            return {
                "success": True, 
                "message": "Demo Mode: Email not configured. OTP shown below and in console.",
                "demo_otp": otp,
                "demo_mode": True
            }
        
    except Exception as e:
        print(f"Send OTP error: {e}")
        raise HTTPException(status_code=500, detail="Failed to send OTP")

@app.post("/auth/verify-otp")
async def verify_login_otp(verification: OTPVerification):
    """Verify OTP and login user"""
    try:
        email = verification.email.lower().strip()
        otp = verification.otp.strip()
        
        # Check if OTP exists
        if email not in otp_storage:
            raise HTTPException(status_code=400, detail="OTP not found or expired")
        
        stored_otp_data = otp_storage[email]
        
        # Check if OTP expired
        if datetime.now() > stored_otp_data["expires_at"]:
            del otp_storage[email]
            raise HTTPException(status_code=400, detail="OTP expired. Please request a new one.")
        
        # Check attempts
        if stored_otp_data["attempts"] >= 3:
            del otp_storage[email]
            raise HTTPException(status_code=400, detail="Too many attempts. Please request a new OTP.")
        
        # Verify OTP
        if otp != stored_otp_data["otp"]:
            stored_otp_data["attempts"] += 1
            raise HTTPException(status_code=400, detail="Invalid OTP")
        
        # OTP verified successfully
        del otp_storage[email]
        
        # Load or create user
        data = load_data()
        
        if email not in data:
            # Create new user with fresh data
            user_name = email.split('@')[0].title()
            data[email] = create_new_user(email, user_name)
            save_data(data)
            is_new_user = True
        else:
            # Update last login
            data[email]["last_login"] = datetime.now().isoformat()
            save_data(data)
            is_new_user = False
        
        user_data = data[email]
        
        return {
            "success": True,
            "message": "Login successful",
            "user": {
                "email": user_data["email"],
                "name": user_data["name"],
                "profession": user_data["profession"],
                "is_new_user": is_new_user
            },
            "token": f"token_{email}_{datetime.now().timestamp()}"
        }
        
    except HTTPException:
        raise
    except Exception as e:
        print(f"Verify OTP error: {e}")
        raise HTTPException(status_code=500, detail="Login failed")

@app.get("/categories")
async def get_categories():
    """Get all available expense categories"""
    return {"categories": CATEGORIES}

@app.post("/users/")
async def create_user(user: User):
    """Create a new user profile"""
    data = load_data()
    
    if user.name in data:
        return {"message": f"Welcome back, {user.name}!", "exists": True}
    
    data[user.name] = {
        "profession": user.profession,
        "income": user.income,
        "expenses": [],
        "added_money": [],
        "created_at": datetime.now().isoformat()
    }
    
    save_data(data)
    return {"message": f"User profile for {user.name} created successfully!", "exists": False}

@app.get("/users/{name}")
async def get_user(name: str):
    """Get user profile and summary"""
    data = load_data()
    
    if name not in data:
        raise HTTPException(status_code=404, detail="User not found")
    
    user_data = data[name]
    
    # Calculate summary
    total_expenses = sum(e["amount"] for e in user_data["expenses"])
    total_added = sum(m["amount"] for m in user_data["added_money"])
    current_income = user_data["income"] + total_added
    savings = current_income - total_expenses
    
    return {
        "name": name,
        "profession": user_data["profession"],
        "income": current_income,
        "total_expenses": total_expenses,
        "savings": savings,
        "expense_count": len(user_data["expenses"])
    }

@app.post("/users/{name}/expenses/")
async def add_expense(name: str, expense: Expense):
    """Add an expense for a user"""
    data = load_data()
    
    if name not in data:
        raise HTTPException(status_code=404, detail="User not found")
    
    if expense.category not in CATEGORIES:
        raise HTTPException(status_code=400, detail="Invalid category")
    
    expense_entry = {
        "date": datetime.now().strftime("%Y-%m-%d"),
        "category_type": expense.category,
        "amount": expense.amount,
        "item_name": expense.item_name or "",
        "reason": expense.reason or "",
        "timestamp": datetime.now().isoformat()
    }
    
    data[name]["expenses"].append(expense_entry)
    save_data(data)
    
    return {"message": f"Added ₹{expense.amount} expense to '{expense.category}' for {name}"}

@app.post("/users/{name}/money/")
async def add_money(name: str, money: MoneyAdd):
    """Add money to user's account"""
    data = load_data()
    
    if name not in data:
        raise HTTPException(status_code=404, detail="User not found")
    
    money_entry = {
        "date": datetime.now().strftime("%Y-%m-%d"),
        "amount": money.amount,
        "source": money.source,
        "timestamp": datetime.now().isoformat()
    }
    
    data[name]["added_money"].append(money_entry)
    save_data(data)
    
    new_total = data[name]["income"] + sum(m["amount"] for m in data[name]["added_money"])
    
    return {"message": f"₹{money.amount} added from '{money.source}'. Total income now: ₹{new_total:.0f}"}

@app.get("/users/{name}/summary")
async def get_monthly_summary(name: str, month: Optional[str] = None):
    """Get monthly financial summary"""
    data = load_data()
    
    if name not in data:
        raise HTTPException(status_code=404, detail="User not found")
    
    if not month:
        month = datetime.now().strftime("%Y-%m")
    
    user_data = data[name]
    monthly_expenses = [e for e in user_data["expenses"] if e["date"].startswith(month)]
    
    total_spent = sum(e["amount"] for e in monthly_expenses)
    total_income = user_data["income"] + sum(m["amount"] for m in user_data["added_money"])
    savings = total_income - total_spent
    
    # Category breakdown
    category_breakdown = {}
    for expense in monthly_expenses:
        cat = expense["category_type"]
        category_breakdown[cat] = category_breakdown.get(cat, 0) + expense["amount"]
    
    return {
        "month": month,
        "income": total_income,
        "expenses": total_spent,
        "savings": savings,
        "category_breakdown": category_breakdown,
        "expense_count": len(monthly_expenses)
    }

@app.get("/users/{name}/expenses")
async def get_expenses(name: str, limit: Optional[int] = 50):
    """Get user's expense history"""
    data = load_data()
    
    if name not in data:
        raise HTTPException(status_code=404, detail="User not found")
    
    expenses = data[name]["expenses"]
    
    # Sort by date (newest first) and limit
    sorted_expenses = sorted(expenses, key=lambda x: x.get("timestamp", x["date"]), reverse=True)
    
    return {
        "expenses": sorted_expenses[:limit],
        "total_count": len(expenses)
    }

@app.post("/users/{name}/advice/")
async def get_ai_advice(name: str, advice_request: AIAdviceRequest):
    """Get advanced AI financial advice using Gemini with logical and emotional analysis"""
    data = load_data()
    
    if name not in data:
        raise HTTPException(status_code=404, detail="User not found")
    
    user_data = data[name]
    
    # Prepare query for Gemini
    query = f"Should I buy {advice_request.item} for ₹{advice_request.price:,.0f}? My reason: {advice_request.reason}"
    
    # Get advanced AI advice
    ai_advice = await get_gemini_financial_advice(user_data, query, "purchase")
    
    # Calculate basic financial metrics for additional context
    total_expenses = sum(e["amount"] for e in user_data["expenses"])
    total_income = user_data["income"] + sum(m["amount"] for m in user_data["added_money"])
    current_savings = total_income - total_expenses
    affordability_ratio = (advice_request.price / total_income) * 100 if total_income > 0 else 100
    
    # Sentiment analysis for emotional context
    emotion_result = sentiment_model(advice_request.reason)[0]
    
    return {
        "item": advice_request.item,
        "price": advice_request.price,
        "user_income": total_income,
        "current_savings": current_savings,
        "affordability_ratio": round(affordability_ratio, 2),
        "ai_advice": ai_advice,
        "emotional_analysis": {
            "emotion": emotion_result['label'],
            "confidence": round(emotion_result['score'], 2)
        },
        "powered_by": "Gemini AI" if gemini_model else "Fallback AI"
    }

@app.post("/users/{name}/chat/")
async def chat_with_ai(name: str, message: dict):
    """Advanced AI chat endpoint with transaction analysis and Gemini integration"""
    user_message = message.get("message", "")
    data = load_data()
    
    # Get user data if available (support both name and email)
    user_data = data.get(name, {})
    if not user_data:
        # Try to find by email if name lookup fails
        for email, user_info in data.items():
            if email == name or user_info.get('name', '').lower() == name.lower():
                user_data = user_info
                break
    
    # Enhance user data with transaction analysis
    enhanced_user_data = analyze_user_transactions(user_data)
    
    # Get AI response using Gemini with enhanced data
    ai_response = await get_gemini_financial_advice(enhanced_user_data, user_message, "chat")
    
    return {
        "user_message": user_message,
        "ai_response": ai_response,
        "timestamp": datetime.now().isoformat(),
        "transaction_insights": enhanced_user_data.get("insights", {})
    }

def analyze_user_transactions(user_data):
    """Analyze user transactions to provide insights for AI"""
    if not user_data:
        return {"insights": {"message": "No user data available"}}
    
    expenses = user_data.get("expenses", [])
    added_money = user_data.get("added_money", [])
    base_income = user_data.get("income", 0)
    
    # Calculate totals
    total_expenses = sum(e.get("amount", 0) for e in expenses)
    total_added_income = sum(m.get("amount", 0) for m in added_money)
    total_income = base_income + total_added_income
    current_savings = total_income - total_expenses
    
    # Analyze spending patterns
    category_spending = {}
    recent_transactions = []
    monthly_trend = []
    
    for expense in expenses:
        category = expense.get("category", "other")
        amount = expense.get("amount", 0)
        
        if category not in category_spending:
            category_spending[category] = 0
        category_spending[category] += amount
        
        # Add to recent transactions with more details
        recent_transactions.append({
            "category": category,
            "amount": amount,
            "item": expense.get("item_name", "Unknown"),
            "reason": expense.get("reason", ""),
            "date": expense.get("date", "Unknown")
        })
    
    # Find top spending categories
    top_categories = sorted(category_spending.items(), key=lambda x: x[1], reverse=True)[:3]
    
    # Calculate spending habits
    avg_transaction = total_expenses / len(expenses) if expenses else 0
    savings_rate = (current_savings / total_income * 100) if total_income > 0 else 0
    
    # Generate insights
    insights = {
        "total_income": total_income,
        "total_expenses": total_expenses,
        "current_savings": current_savings,
        "savings_rate": round(savings_rate, 1),
        "transaction_count": len(expenses),
        "avg_transaction": round(avg_transaction, 2),
        "top_spending_categories": top_categories,
        "recent_transactions": recent_transactions[-5:],  # Last 5 transactions
        "spending_analysis": generate_spending_insights(category_spending, total_expenses),
        "financial_health": assess_financial_health(savings_rate, total_income, total_expenses)
    }
    
    # Add insights to user data
    enhanced_data = user_data.copy()
    enhanced_data["insights"] = insights
    enhanced_data["detailed_analysis"] = create_detailed_analysis(insights)
    
    return enhanced_data

def generate_spending_insights(category_spending, total_expenses):
    """Generate insights about spending patterns"""
    if not category_spending or total_expenses == 0:
        return "No spending data available"
    
    insights = []
    
    # Find highest spending category
    top_category = max(category_spending.items(), key=lambda x: x[1])
    percentage = (top_category[1] / total_expenses) * 100
    insights.append(f"Highest spending: {top_category[0]} (₹{top_category[1]:,.0f}, {percentage:.0f}%)")
    
    # Check for concerning patterns
    if percentage > 50:
        insights.append(f"⚠️ Over 50% spent on {top_category[0]} - consider diversifying expenses")
    
    # Food spending analysis
    food_categories = ['grocery', 'groceries', 'eating out', 'food', 'dining']
    food_spending = sum(amount for cat, amount in category_spending.items() if cat.lower() in food_categories)
    if food_spending > 0:
        food_percentage = (food_spending / total_expenses) * 100
        insights.append(f"Food expenses: ₹{food_spending:,.0f} ({food_percentage:.0f}%)")
    
    return " | ".join(insights)

def assess_financial_health(savings_rate, income, expenses):
    """Assess user's financial health"""
    if income == 0:
        return "No income data available"
    
    if savings_rate >= 20:
        return "Excellent! Saving 20%+ is fantastic 🎉"
    elif savings_rate >= 10:
        return "Good savings rate! Try to reach 20% 👍"
    elif savings_rate >= 0:
        return "You're saving something, but could improve 💪"
    else:
        return "⚠️ Spending more than earning - need budget review"

def create_detailed_analysis(insights):
    """Create detailed analysis text for AI"""
    analysis = f"""
FINANCIAL OVERVIEW:
- Monthly Income: ₹{insights['total_income']:,.0f}
- Total Expenses: ₹{insights['total_expenses']:,.0f}
- Current Savings: ₹{insights['current_savings']:,.0f}
- Savings Rate: {insights['savings_rate']}%
- Transaction Count: {insights['transaction_count']}
- Average Transaction: ₹{insights['avg_transaction']:,.0f}

SPENDING PATTERNS:
{insights['spending_analysis']}

FINANCIAL HEALTH:
{insights['financial_health']}

RECENT ACTIVITY:
"""
    
    for transaction in insights['recent_transactions']:
        analysis += f"- {transaction['category']}: ₹{transaction['amount']:,.0f} ({transaction['item']})\n"
    
    return analysis

@app.get("/users/{name}/analytics")
async def get_analytics(name: str):
    """Get detailed analytics for the user"""
    data = load_data()
    
    if name not in data:
        raise HTTPException(status_code=404, detail="User not found")
    
    user_data = data[name]
    expenses = user_data["expenses"]
    
    if not expenses:
        return {"message": "No expenses found for analytics"}
    
    # Category analysis
    category_totals = {}
    monthly_spending = {}
    
    for expense in expenses:
        # Category totals
        cat = expense["category_type"]
        category_totals[cat] = category_totals.get(cat, 0) + expense["amount"]
        
        # Monthly spending
        month = expense["date"][:7]  # YYYY-MM
        monthly_spending[month] = monthly_spending.get(month, 0) + expense["amount"]
    
    # Find top categories
    top_categories = sorted(category_totals.items(), key=lambda x: x[1], reverse=True)[:5]
    
    # Calculate averages
    total_spent = sum(category_totals.values())
    avg_per_category = total_spent / len(category_totals) if category_totals else 0
    avg_monthly = sum(monthly_spending.values()) / len(monthly_spending) if monthly_spending else 0
    
    return {
        "total_spent": total_spent,
        "category_breakdown": category_totals,
        "top_categories": dict(top_categories),
        "monthly_spending": monthly_spending,
        "averages": {
            "per_category": round(avg_per_category, 2),
            "monthly": round(avg_monthly, 2)
        },
        "insights": {
            "highest_category": top_categories[0][0] if top_categories else None,
            "expense_count": len(expenses),
            "active_months": len(monthly_spending)
        }
    }

# Run the server
if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)