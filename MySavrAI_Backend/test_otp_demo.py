#!/usr/bin/env python3
"""
Test OTP demo functionality
"""

import requests
import json

def test_otp_demo():
    """Test the OTP demo system"""
    
    API_BASE = "http://localhost:8000"
    test_email = "test@example.com"
    
    print("🧪 Testing OTP Demo System")
    print("=" * 40)
    
    try:
        # Step 1: Send OTP
        print(f"📧 Sending OTP to: {test_email}")
        
        response = requests.post(f"{API_BASE}/auth/send-otp", 
                               json={"email": test_email})
        
        if response.status_code == 200:
            data = response.json()
            print("✅ OTP Request Success!")
            print(f"📝 Message: {data['message']}")
            
            if data.get('demo_otp'):
                demo_otp = data['demo_otp']
                print(f"🔐 Demo OTP: {demo_otp}")
                
                # Step 2: Verify OTP
                print(f"\n🔍 Verifying OTP: {demo_otp}")
                
                verify_response = requests.post(f"{API_BASE}/auth/verify-otp",
                                              json={"email": test_email, "otp": demo_otp})
                
                if verify_response.status_code == 200:
                    verify_data = verify_response.json()
                    print("✅ OTP Verification Success!")
                    print(f"👤 User: {verify_data['user']['name']}")
                    print(f"📧 Email: {verify_data['user']['email']}")
                    print(f"🆕 New User: {verify_data['user']['is_new_user']}")
                    print(f"🎫 Token: {verify_data['token'][:20]}...")
                else:
                    print(f"❌ Verification Failed: {verify_response.text}")
            else:
                print("⚠️ No demo OTP in response - email might be configured")
        else:
            print(f"❌ OTP Request Failed: {response.text}")
            
    except requests.exceptions.ConnectionError:
        print("❌ Connection Error: Make sure backend is running on http://localhost:8000")
    except Exception as e:
        print(f"❌ Error: {e}")
    
    print("\n" + "=" * 40)
    print("🎯 How to test in browser:")
    print("1. Open: http://localhost:3000")
    print("2. Click: 'Login / Sign Up'")
    print("3. Enter: any email address")
    print("4. See: OTP displayed on screen")
    print("5. Click: 'Verify & Login'")

if __name__ == "__main__":
    test_otp_demo()