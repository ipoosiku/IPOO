@echo off
setlocal
cd /d "%~dp0"

REM Kill any running processes
taskkill /F /IM node.exe 2>nul
timeout /t 1 /nobreak >nul

REM Check Node.js
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js not installed
    echo Download from: https://nodejs.org
    pause
    exit /b 1
)

REM Install http-server globally
npm list -g http-server >nul 2>&1
if errorlevel 1 (
    echo Installing http-server...
    call npm install -g http-server --silent
)

REM Start frontend
echo.
echo Starting IPOO Portal on http://localhost:8080
echo Press Ctrl+C to stop
echo.

cd /d "%~dp0frontend"
http-server . -p 8080 -c-1

endlocal
