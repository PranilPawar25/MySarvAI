#!/usr/bin/env python3
"""
Test Gemini with psychological models
"""

import asyncio
import sys
import os
sys.path.append(os.path.dirname(__file__))

from api_server import get_gemini_financial_advice

async def test_gemini_psychology():
    """Test Gemini with psychological insights"""
    
    user_data = {
        'income': 50000,
        'expenses': [
            {'amount': 15000, 'category': 'rent'},
            {'amount': 8000, 'category': 'grocery'}
        ]
    }
    
    test_queries = [
        "Should I buy a gaming laptop for ₹70,000? I saw it on sale and really want it!",
        "How are you?",
        "I want to save money but I keep spending on food delivery"
    ]
    
    print("🧠 Testing Gemini AI with Psychological Models")
    print("=" * 50)
    
    for i, query in enumerate(test_queries, 1):
        print(f"\n{i}. Query: '{query}'")
        print("-" * 30)
        try:
            response = await get_gemini_financial_advice(user_data, query, "chat")
            print("✅ Gemini Response:")
            print(response)
        except Exception as e:
            print(f"❌ Error: {e}")
        print("-" * 30)

if __name__ == "__main__":
    asyncio.run(test_gemini_psychology())