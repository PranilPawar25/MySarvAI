#!/usr/bin/env python3
"""
Test psychological models in financial advice
"""

import asyncio
import sys
import os
sys.path.append(os.path.dirname(__file__))

from api_server import get_enhanced_fallback_advice

async def test_psychological_responses():
    """Test psychological insights in responses"""
    
    # Sample user data
    user_data = {
        'income': 60000,
        'expenses': [
            {'amount': 20000, 'category': 'rent'},
            {'amount': 10000, 'category': 'grocery'},
            {'amount': 8000, 'category': 'transport'}
        ]
    }
    
    test_scenarios = [
        ("Should I buy an iPhone for ₹80,000?", "High-cost impulse test"),
        ("Should I buy a laptop for ₹25,000?", "Medium-cost decision"),
        ("Should I buy headphones for ₹5,000?", "Low-cost purchase"),
        ("How can I save more money?", "Savings psychology"),
        ("I want to be rich!", "Wealth mindset"),
        ("I'm confused about money", "Decision paralysis"),
    ]
    
    print("🧠 Testing Psychological Financial Advice")
    print("=" * 60)
    
    for i, (query, scenario) in enumerate(test_scenarios, 1):
        print(f"\n{i}. Scenario: {scenario}")
        print(f"Query: '{query}'")
        print("-" * 40)
        response = get_enhanced_fallback_advice(user_data, query, "chat")
        print(response)
        print("-" * 40)

if __name__ == "__main__":
    asyncio.run(test_psychological_responses())