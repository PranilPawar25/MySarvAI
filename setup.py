#!/usr/bin/env python3
"""
MySavrAI Setup Script
Automated setup for the AI-powered personal finance assistant
"""

import os
import subprocess
import sys
import platform

def run_command(command, cwd=None):
    """Run a command and return success status"""
    try:
        result = subprocess.run(command, shell=True, cwd=cwd, capture_output=True, text=True)
        if result.returncode == 0:
            print(f"✅ {command}")
            return True
        else:
            print(f"❌ {command}")
            print(f"Error: {result.stderr}")
            return False
    except Exception as e:
        print(f"❌ {command}")
        print(f"Error: {e}")
        return False

def check_python():
    """Check Python version"""
    version = sys.version_info
    if version.major >= 3 and version.minor >= 8:
        print(f"✅ Python {version.major}.{version.minor}.{version.micro}")
        return True
    else:
        print(f"❌ Python {version.major}.{version.minor}.{version.micro} (Need 3.8+)")
        return False

def check_node():
    """Check Node.js version"""
    try:
        result = subprocess.run(['node', '--version'], capture_output=True, text=True)
        if result.returncode == 0:
            version = result.stdout.strip()
            print(f"✅ Node.js {version}")
            return True
        else:
            print("❌ Node.js not found")
            return False
    except:
        print("❌ Node.js not found")
        return False

def setup_backend():
    """Setup Python backend"""
    print("\n🐍 Setting up Python Backend...")
    
    backend_dir = "MySavrAI_Backend"
    
    # Install Python dependencies
    if run_command("pip install -r requirements.txt", cwd=backend_dir):
        print("✅ Backend dependencies installed")
        return True
    else:
        print("❌ Failed to install backend dependencies")
        return False

def setup_frontend():
    """Setup Node.js frontend"""
    print("\n🌐 Setting up Node.js Frontend...")
    
    frontend_dir = "MySavrAI_Frontend"
    
    # Install Node.js dependencies
    if run_command("npm install", cwd=frontend_dir):
        print("✅ Frontend dependencies installed")
        return True
    else:
        print("❌ Failed to install frontend dependencies")
        return False

def create_env_file():
    """Create environment file if it doesn't exist"""
    env_file = "MySavrAI_Backend/.env"
    
    if not os.path.exists(env_file):
        print("\n📝 Creating environment file...")
        
        env_content = """# Google Gemini API Configuration (Optional)
GEMINI_API_KEY=your_gemini_api_key_here

# Email Configuration for OTP (Optional)
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_password

# Instructions:
# 1. Replace GEMINI_API_KEY with your actual Gemini API key from https://makersuite.google.com/app/apikey
# 2. Replace EMAIL_USER with your Gmail address
# 3. Replace EMAIL_PASSWORD with your Gmail App Password (not regular password)
# 4. App works perfectly without these configurations using intelligent fallbacks!
"""
        
        with open(env_file, 'w') as f:
            f.write(env_content)
        
        print("✅ Environment file created")
        print("📝 Edit MySavrAI_Backend/.env to configure optional features")
    else:
        print("✅ Environment file already exists")

def main():
    """Main setup function"""
    print("🏦 MySavrAI Setup")
    print("=" * 50)
    
    # Check system requirements
    print("\n🔍 Checking System Requirements...")
    
    python_ok = check_python()
    node_ok = check_node()
    
    if not python_ok:
        print("\n❌ Python 3.8+ is required")
        print("Please install Python 3.8+ and try again")
        return False
    
    if not node_ok:
        print("\n❌ Node.js is required")
        print("Please install Node.js 16+ and try again")
        return False
    
    # Setup backend
    backend_ok = setup_backend()
    
    # Setup frontend
    frontend_ok = setup_frontend()
    
    # Create environment file
    create_env_file()
    
    # Final status
    print("\n" + "=" * 50)
    
    if backend_ok and frontend_ok:
        print("🎉 MySavrAI Setup Complete!")
        print("\n🚀 Quick Start:")
        print("1. Backend: cd MySavrAI_Backend && python api_server.py")
        print("2. Frontend: cd MySavrAI_Frontend && npm start")
        print("3. Open: http://localhost:3000")
        print("\n📖 Read README.md for detailed instructions")
        return True
    else:
        print("❌ Setup failed. Please check the errors above.")
        return False

if __name__ == "__main__":
    success = main()
    sys.exit(0 if success else 1)