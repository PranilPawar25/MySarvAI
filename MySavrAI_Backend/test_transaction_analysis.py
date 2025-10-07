#!/usr/bin/env python3
"""
Test transaction analysis for AI chatbot
"""

import asyncio
import sys
import os
sys.path.append(os.path.dirname(__file__))

from api_server import analyze_user_transactions, get_gemini_financial_advice

async def test_transaction_analysis():
    """Test transaction analysis functionality"""
    
    # Sample user data with transactions
    user_data = {
        "email": "test@example.com",
        "name": "Test User",
        "income": 50000,
        "expenses": [
            {"category": "grocery", "amount": 8000, "item_name": "Weekly groceries", "date": "2024-01-15"},
            {"category": "dining", "amount": 3000, "item_name": "Restaurant dinner", "date": "2024-01-14"},
            {"category": "transport", "amount": 2000, "item_name": "Uber rides", "date": "2024-01-13"},
            {"category": "shopping", "amount": 5000, "item_name": "New clothes", "date": "2024-01-12"},
            {"category": "grocery", "amount": 4000, "item_name": "Monthly supplies", "date": "2024-01-10"},
        ],
        "added_money": [
            {"amount": 50000, "source": "salary", "date": "2024-01-01"}
        ]
    }
    
    print("🧪 Testing Transaction Analysis for AI Chatbot")
    print("=" * 60)
    
    # Test 1: Analyze transactions
    print("\n1. 📊 Analyzing User Transactions...")
    enhanced_data = analyze_user_transactions(user_data)
    insights = enhanced_data.get("insights", {})
    
    print(f"✅ Total Income: ₹{insights['total_income']:,.0f}")
    print(f"✅ Total Expenses: ₹{insights['total_expenses']:,.0f}")
    print(f"✅ Current Savings: ₹{insights['current_savings']:,.0f}")
    print(f"✅ Savings Rate: {insights['savings_rate']}%")
    print(f"✅ Transaction Count: {insights['transaction_count']}")
    print(f"✅ Average Transaction: ₹{insights['avg_transaction']:,.0f}")
    
    print(f"\n📈 Top Spending Categories:")
    for category, amount in insights['top_spending_categories']:
        percentage = (amount / insights['total_expenses']) * 100
        print(f"  - {category}: ₹{amount:,.0f} ({percentage:.0f}%)")
    
    print(f"\n💡 Spending Analysis: {insights['spending_analysis']}")
    print(f"🏥 Financial Health: {insights['financial_health']}")
    
    # Test 2: AI Chat with transaction context
    print(f"\n2. 🤖 Testing AI Chat with Transaction Analysis...")
    
    test_queries = [
        "How am I doing with my spending?",
        "Should I buy a laptop for ₹40,000?",
        "Where am I spending too much money?",
        "Help me save more money based on my spending patterns"
    ]
    
    for i, query in enumerate(test_queries, 1):
        print(f"\n{i}. Query: '{query}'")
        print("-" * 40)
        
        try:
            response = await get_gemini_financial_advice(enhanced_data, query, "chat")
            print(f"🤖 AI Response: {response}")
        except Exception as e:
            print(f"❌ Error: {e}")
        
        print("-" * 40)

if __name__ == "__main__":
    asyncio.run(test_transaction_analysis())