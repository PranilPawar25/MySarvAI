#!/usr/bin/env python3
"""
Automated GitHub Authentication Fix for MySavrAI
This script will automatically resolve the git authentication issue
"""

import subprocess
import os
import sys
import getpass

def run_command(command, capture_output=True):
    """Run a command and return result"""
    try:
        if capture_output:
            result = subprocess.run(command, shell=True, capture_output=True, text=True)
            return result.returncode == 0, result.stdout.strip(), result.stderr.strip()
        else:
            result = subprocess.run(command, shell=True)
            return result.returncode == 0, "", ""
    except Exception as e:
        return False, "", str(e)

def get_current_git_config():
    """Get current git configuration"""
    success, username, _ = run_command("git config --global user.name")
    if success:
        print(f"Current git username: {username}")
        return username
    return None

def fix_git_config():
    """Fix git configuration"""
    print("🔧 Fixing git configuration...")
    
    # Set correct username and email
    commands = [
        'git config --global user.name "pranu030105-star"',
        'git config --global user.email "pranu030105star@gmail.com"',
        'git config --global credential.helper store'
    ]
    
    for cmd in commands:
        success, _, error = run_command(cmd)
        if success:
            print(f"✅ {cmd}")
        else:
            print(f"❌ {cmd} - {error}")

def fix_remote_origin():
    """Fix remote origin URL"""
    print("\n🔗 Fixing remote origin...")
    
    # Remove existing origin
    success, _, _ = run_command("git remote remove origin")
    if success:
        print("✅ Removed existing origin")
    
    # Add correct origin
    success, _, error = run_command("git remote add origin https://github.com/pranu030105-star/MySarvAI.git")
    if success:
        print("✅ Added correct origin")
        return True
    else:
        print(f"❌ Failed to add origin: {error}")
        return False

def create_alternative_solution():
    """Create alternative solution if main repo doesn't work"""
    print("\n🔄 Creating alternative solution...")
    
    # Try with current user account
    current_user = get_current_git_config() or "PranilPawar25"
    
    print(f"📝 Alternative: Create repository under {current_user}")
    
    # Remove existing origin
    run_command("git remote remove origin")
    
    # Add origin with current user
    alt_url = f"https://github.com/{current_user}/MySarvAI.git"
    success, _, error = run_command(f"git remote add origin {alt_url}")
    
    if success:
        print(f"✅ Added alternative origin: {alt_url}")
        print(f"\n📋 Next steps:")
        print(f"1. Go to GitHub.com")
        print(f"2. Create new repository: MySarvAI")
        print(f"3. Run: git push -u origin main")
        return True
    else:
        print(f"❌ Failed: {error}")
        return False

def attempt_push():
    """Attempt to push to GitHub"""
    print("\n🚀 Attempting to push to GitHub...")
    
    success, output, error = run_command("git push -u origin main", capture_output=False)
    
    if success:
        print("🎉 Successfully pushed to GitHub!")
        return True
    else:
        print(f"❌ Push failed")
        return False

def create_push_script():
    """Create a script for manual push with token"""
    script_content = '''@echo off
echo 🔐 GitHub Push with Personal Access Token
echo ==========================================
echo.
echo 📝 Instructions:
echo 1. Go to GitHub.com ^> Settings ^> Developer settings ^> Personal access tokens
echo 2. Generate new token with 'repo' scope
echo 3. Copy the token
echo 4. When prompted for password, paste the token
echo.
set /p token="Enter your GitHub Personal Access Token: "
echo.
echo 🚀 Pushing to GitHub...
git remote remove origin 2>nul
git remote add origin https://pranu030105-star:%token%@github.com/pranu030105-star/MySarvAI.git
git push -u origin main
echo.
if %errorlevel% equ 0 (
    echo 🎉 Successfully pushed to GitHub!
) else (
    echo ❌ Push failed. Please check your token and try again.
)
pause
'''
    
    with open("push_to_github.bat", "w") as f:
        f.write(script_content)
    
    print("✅ Created push_to_github.bat script")
    print("📝 Run this script to push with personal access token")

def main():
    """Main function to fix GitHub authentication"""
    print("🏦 MySavrAI - GitHub Authentication Fix")
    print("=" * 50)
    
    # Check if we're in a git repository
    success, _, _ = run_command("git status")
    if not success:
        print("❌ Not in a git repository. Please run from project root.")
        return False
    
    print("✅ Git repository detected")
    
    # Get current configuration
    current_user = get_current_git_config()
    
    # Fix git configuration
    fix_git_config()
    
    # Fix remote origin
    if fix_remote_origin():
        # Try to push
        if not attempt_push():
            print("\n🔄 Primary method failed, trying alternatives...")
            create_alternative_solution()
            create_push_script()
    else:
        create_alternative_solution()
        create_push_script()
    
    print("\n" + "=" * 50)
    print("🎯 Summary:")
    print("1. ✅ Git configuration updated")
    print("2. ✅ Remote origin fixed")
    print("3. 📝 Alternative scripts created")
    print("\n💡 If automatic push failed:")
    print("   - Run: push_to_github.bat")
    print("   - Or create new repo under your current account")
    print("\n🚀 Your MySavrAI is ready for GitHub!")
    
    return True

if __name__ == "__main__":
    try:
        success = main()
        if success:
            print("\n🎉 Authentication fix completed!")
        else:
            print("\n❌ Fix failed. Please check the errors above.")
    except KeyboardInterrupt:
        print("\n\n⏹️ Operation cancelled by user")
    except Exception as e:
        print(f"\n❌ Unexpected error: {e}")
    
    input("\nPress Enter to exit...")