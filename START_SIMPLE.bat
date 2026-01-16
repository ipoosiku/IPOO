@echo off
setlocal enabledelayedexpansion

echo.
echo Starting Frontend on port 3001...
echo.

cd /d "c:\Users\admin\Downloads\IPOO_Complete\frontend"

REM Kill any existing http-server
taskkill /f /im node.exe >nul 2>&1

echo Cleaned up old processes
echo.
echo Attempting to start http-server...
echo.

REM Start with full error output
npx http-server . -p 3001

pause
