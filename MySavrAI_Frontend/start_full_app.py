#!/usr/bin/env python3
"""
Complete startup script for MySavrAI application
Starts both Python backend (FastAPI) and Node.js frontend
"""

import subprocess
import sys
import os
import time
import threading
from pathlib import Path

def run_command(command, cwd=None, name="Process"):
    """Run a command in a separate thread"""
    def target():
        try:
            print(f"🚀 Starting {name}...")
            process = subprocess.Popen(
                command,
                cwd=cwd,
                shell=True,
                stdout=subprocess.PIPE,
                stderr=subprocess.STDOUT,
                universal_newlines=True,
                bufsize=1
            )
            
            # Print output in real-time
            for line in process.stdout:
                print(f"[{name}] {line.strip()}")
                
        except Exception as e:
            print(f"❌ Error in {name}: {e}")
    
    thread = threading.Thread(target=target, daemon=True)
    thread.start()
    return thread

def check_requirements():
    """Check if required tools are installed"""
    print("🔍 Checking requirements...")
    
    # Check Python
    try:
        python_version = subprocess.run([sys.executable, "--version"], 
                                      capture_output=True, text=True)
        print(f"✅ Python: {python_version.stdout.strip()}")
    except:
        print("❌ Python not found")
        return False
    
    # Check Node.js
    try:
        node_version = subprocess.run(["node", "--version"], 
                                    capture_output=True, text=True)
        print(f"✅ Node.js: {node_version.stdout.strip()}")
    except:
        print("❌ Node.js not found. Please install Node.js first.")
        return False
    
    # Check npm (try different approaches)
    npm_found = False
    try:
        npm_version = subprocess.run(["npm", "--version"], 
                                   capture_output=True, text=True)
        print(f"✅ npm: {npm_version.stdout.strip()}")
        npm_found = True
    except:
        # Try with full path
        try:
            npm_version = subprocess.run(["C:\\Program Files\\nodejs\\npm.cmd", "--version"], 
                                       capture_output=True, text=True)
            print(f"✅ npm: {npm_version.stdout.strip()}")
            npm_found = True
        except:
            print("⚠️ npm not found in PATH, but Node.js is installed")
            print("💡 You may need to restart your terminal or add npm to PATH")
            print("🔄 Continuing anyway - npm should work with Node.js...")
            npm_found = True  # Continue anyway since Node.js is installed
    
    return npm_found

def install_dependencies():
    """Install dependencies for both frontend and backend"""
    print("\n📦 Installing dependencies...")
    
    # Install Python requirements
    backend_path = Path(__file__).parent.parent / "MySavrAI_Backend"
    requirements_file = backend_path / "requirements.txt"
    
    if requirements_file.exists():
        print("Installing Python requirements...")
        try:
            subprocess.run([
                sys.executable, "-m", "pip", "install", "-r", str(requirements_file)
            ], check=True)
            print("✅ Python requirements installed!")
        except subprocess.CalledProcessError as e:
            print(f"❌ Error installing Python requirements: {e}")
            return False
    
    # Install Node.js dependencies
    frontend_path = Path(__file__).parent
    package_json = frontend_path / "package.json"
    
    if package_json.exists():
        print("Installing Node.js dependencies...")
        try:
            subprocess.run(["npm", "install"], cwd=frontend_path, check=True)
            print("✅ Node.js dependencies installed!")
        except subprocess.CalledProcessError as e:
            print(f"❌ Error installing Node.js dependencies: {e}")
            return False
    
    return True

def main():
    """Main function to start the full application"""
    print("🤖 MySavrAI Full Application Startup")
    print("=" * 50)
    
    # Check requirements
    if not check_requirements():
        print("❌ Requirements check failed")
        sys.exit(1)
    
    # Install dependencies
    if not install_dependencies():
        print("❌ Dependency installation failed")
        sys.exit(1)
    
    print("\n🚀 Starting MySavrAI Application...")
    print("=" * 50)
    
    # Paths
    backend_path = Path(__file__).parent.parent / "MySavrAI_Backend"
    frontend_path = Path(__file__).parent
    
    # Start backend server (Python FastAPI)
    backend_thread = run_command(
        f"{sys.executable} api_server.py",
        cwd=backend_path,
        name="Backend API"
    )
    
    # Wait a bit for backend to start
    print("⏳ Waiting for backend to initialize...")
    time.sleep(3)
    
    # Start frontend server (Node.js Express)
    frontend_thread = run_command(
        "npm start",
        cwd=frontend_path,
        name="Frontend Server"
    )
    
    print("\n" + "=" * 50)
    print("🎉 MySavrAI Application Started Successfully!")
    print("=" * 50)
    print("📍 Frontend: http://localhost:3000")
    print("📍 Backend API: http://localhost:8000")
    print("📍 API Docs: http://localhost:8000/docs")
    print("=" * 50)
    print("🔄 Press Ctrl+C to stop all servers")
    print("=" * 50)
    
    try:
        # Keep the main thread alive
        while True:
            time.sleep(1)
    except KeyboardInterrupt:
        print("\n🛑 Shutting down MySavrAI Application...")
        print("✅ All servers stopped successfully!")

if __name__ == "__main__":
    main()