@echo off
REM IPOO Complete System - Setup Script for Windows

echo 🚀 IPOO Setup Script
echo ===================

REM Check prerequisites
echo 📦 Checking prerequisites...

where node >nul 2>nul
if errorlevel 1 (
    echo ❌ Node.js not found. Please install Node.js v18+
    exit /b 1
)

where psql >nul 2>nul
if errorlevel 1 (
    echo ⚠️  PostgreSQL not found in PATH. Make sure it's installed.
)

where npm >nul 2>nul
if errorlevel 1 (
    echo ❌ npm not found. Please install npm v9+
    exit /b 1
)

echo ✅ Prerequisites OK

REM Setup Backend
echo.
echo 🔧 Setting up Backend...
cd backend

REM Install dependencies
echo 📥 Installing dependencies...
call npm install

REM Create .env if doesn't exist
if not exist .env (
    echo 📝 Creating .env file...
    copy .env.example .env
    echo ⚠️  Please edit backend\.env with your PostgreSQL credentials
    exit /b 1
)

REM Setup Frontend
echo.
echo 🎨 Setting up Frontend...
cd ..\frontend

REM Install dependencies
echo 📥 Installing dependencies...
call npm install

echo.
echo ✅ Setup Complete!
echo.
echo 📝 Next steps:
echo 1. Edit backend\.env with your PostgreSQL credentials
echo 2. Create PostgreSQL database:
echo    - createdb -U postgres ipoo_db
echo    - psql -U postgres ipoo_db ^< database\schema.sql
echo 3. Start backend: cd backend && npm run dev
echo 4. Start frontend: cd frontend && npm start
echo.
echo 🌐 Backend: http://localhost:3000
echo 📱 Frontend: http://localhost:19006 ^(after starting Expo^)

pause
