#!/usr/bin/env python3
"""
Script to start the MySavrAI Python backend API server
"""

import subprocess
import sys
import os
from pathlib import Path

def install_requirements():
    """Install Python requirements for the backend"""
    backend_path = Path(__file__).parent.parent / "MySavrAI_Backend"
    requirements_file = backend_path / "requirements.txt"
    
    if requirements_file.exists():
        print("Installing Python requirements...")
        try:
            subprocess.run([
                sys.executable, "-m", "pip", "install", "-r", str(requirements_file)
            ], check=True)
            print("✅ Requirements installed successfully!")
        except subprocess.CalledProcessError as e:
            print(f"❌ Error installing requirements: {e}")
            return False
    else:
        print("⚠️ No requirements.txt found, skipping installation")
    
    return True

def start_backend_server():
    """Start the FastAPI backend server"""
    backend_path = Path(__file__).parent.parent / "MySavrAI_Backend"
    api_server_file = backend_path / "api_server.py"
    
    if not api_server_file.exists():
        print(f"❌ Backend API server not found at {api_server_file}")
        return False
    
    print("🚀 Starting MySavrAI Backend API Server...")
    print("📍 Backend will run on: http://localhost:8000")
    print("📍 Frontend should run on: http://localhost:3000")
    print("🔄 Press Ctrl+C to stop the server")
    print("-" * 50)
    
    try:
        # Change to backend directory and run the server
        os.chdir(backend_path)
        subprocess.run([sys.executable, "api_server.py"], check=True)
    except subprocess.CalledProcessError as e:
        print(f"❌ Error starting backend server: {e}")
        return False
    except KeyboardInterrupt:
        print("\n🛑 Backend server stopped by user")
        return True
    
    return True

def main():
    """Main function"""
    print("🤖 MySavrAI Backend Startup Script")
    print("=" * 40)
    
    # Install requirements
    if not install_requirements():
        print("❌ Failed to install requirements")
        sys.exit(1)
    
    # Start backend server
    if not start_backend_server():
        print("❌ Failed to start backend server")
        sys.exit(1)
    
    print("✅ Backend startup completed successfully!")

if __name__ == "__main__":
    main()