#!/usr/bin/env python3
"""
Test enhanced fallback responses
"""

import asyncio
import sys
import os
sys.path.append(os.path.dirname(__file__))

from api_server import get_enhanced_fallback_advice

async def test_responses():
    """Test different types of queries"""
    
    # Sample user data
    user_data = {
        'income': 50000,
        'expenses': [
            {'amount': 15000, 'category': 'rent'},
            {'amount': 8000, 'category': 'grocery'},
            {'amount': 5000, 'category': 'transport'}
        ]
    }
    
    test_queries = [
        "How are you?",
        "Should I buy a laptop for ₹40,000?",
        "How can I save more money?",
        "Help me create a budget",
        "Hello, what can you do?"
    ]
    
    print("🧪 Testing Enhanced Fallback Responses")
    print("=" * 50)
    
    for i, query in enumerate(test_queries, 1):
        print(f"\n{i}. Query: '{query}'")
        print("-" * 30)
        response = get_enhanced_fallback_advice(user_data, query, "chat")
        print(response)
        print("-" * 30)

if __name__ == "__main__":
    asyncio.run(test_responses())