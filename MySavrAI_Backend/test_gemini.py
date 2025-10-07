#!/usr/bin/env python3
"""
Test script for Gemini AI integration
"""

import os
import asyncio
from dotenv import load_dotenv
import google.generativeai as genai

# Load environment variables
load_dotenv()

async def test_gemini():
    """Test Gemini AI integration"""
    
    print("🧪 Testing Gemini AI Integration...")
    print("=" * 50)
    
    # Check API key
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key or api_key == "your_gemini_api_key_here":
        print("❌ GEMINI_API_KEY not configured!")
        print("Please edit .env file with your actual API key")
        return False
    
    print(f"✅ API Key found: {api_key[:10]}...")
    
    try:
        # Configure Gemini
        genai.configure(api_key=api_key)
        model = genai.GenerativeModel('gemini-2.5-flash')
        
        # Test query
        test_prompt = """
        You are MySavrAI, a financial advisor. 
        
        USER PROFILE:
        - Income: ₹50,000
        - Expenses: ₹30,000
        - Savings: ₹20,000
        
        QUERY: Should I buy a laptop for ₹40,000?
        
        Provide brief logical and emotional analysis with recommendation.
        """
        
        print("🤖 Testing Gemini response...")
        response = model.generate_content(test_prompt)
        
        print("✅ Gemini AI Response:")
        print("-" * 30)
        print(response.text)
        print("-" * 30)
        
        print("\n🎉 Gemini AI integration working perfectly!")
        return True
        
    except Exception as e:
        print(f"❌ Error testing Gemini: {e}")
        print("Please check your API key and internet connection")
        return False

if __name__ == "__main__":
    asyncio.run(test_gemini())