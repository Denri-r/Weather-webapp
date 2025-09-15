@echo off
echo ========================================
echo Python Scripting Activity Runner
echo ========================================
echo.

echo Checking Python installation...
python --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Python is not installed or not in PATH
    echo Please install Python 3.7+ from https://python.org
    pause
    exit /b 1
)

echo Python found! Installing required packages...
pip install -r requirements.txt

echo.
echo ========================================
echo Running System Test...
echo ========================================
python test_system.py

echo.
echo ========================================
echo Running Main Activity...
echo ========================================
python PythonScriptingActivity.py

echo.
echo ========================================
echo Activity Complete!
echo ========================================
echo.
echo Next steps:
echo 1. Check generated QR codes in this folder
echo 2. Scan QR codes with Google Authenticator
echo 3. Test login functionality
echo 4. Take screenshots for submission
echo.
pause
