@echo off
REM Start Backend and Frontend together

echo.
echo ========================================
echo   IPOO - B2B Marketplace Startup
echo ========================================
echo.

REM Kill any existing processes on these ports
echo Cleaning up old processes...
for /f "tokens=5" %%a in ('netstat -ano ^| find ":3000"') do (
    taskkill /f /pid %%a >nul 2>&1
)
for /f "tokens=5" %%a in ('netstat -ano ^| find ":3001"') do (
    taskkill /f /pid %%a >nul 2>&1
)

echo.
echo ✓ Ports cleared
echo.

REM Start Backend in new window
echo Starting Backend Server (Port 3000)...
start cmd /k "cd /d %CD%\backend && npm start"

REM Wait for backend to start
timeout /t 3 /nobreak

REM Start Frontend in new window
echo Starting Frontend Server (Port 3001)...
start cmd /k "cd /d %CD%\frontend && npx http-server . -p 3001"

timeout /t 2 /nobreak

echo.
echo ========================================
echo ✓ Servers Starting!
echo ========================================
echo.
echo Frontend:  http://localhost:3001
echo Backend:   http://localhost:3000
echo.
echo Press any key to close this window...
pause >nul
