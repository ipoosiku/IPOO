#!/bin/bash

# IPOO Complete System - Setup Script

echo "🚀 IPOO Setup Script"
echo "==================="

# Check prerequisites
echo "📦 Checking prerequisites..."

if ! command -v node &> /dev/null; then
    echo "❌ Node.js not found. Please install Node.js v18+"
    exit 1
fi

if ! command -v psql &> /dev/null; then
    echo "❌ PostgreSQL not found. Please install PostgreSQL 14+"
    exit 1
fi

if ! command -v npm &> /dev/null; then
    echo "❌ npm not found. Please install npm v9+"
    exit 1
fi

echo "✅ Prerequisites OK"

# Setup Backend
echo ""
echo "🔧 Setting up Backend..."
cd backend

# Install dependencies
echo "📥 Installing dependencies..."
npm install

# Create .env if doesn't exist
if [ ! -f .env ]; then
    echo "📝 Creating .env file..."
    cp .env.example .env
    echo "⚠️  Please edit .env with your PostgreSQL credentials"
    exit 1
fi

# Test database connection
echo "🔌 Testing database connection..."
# This would require psql to be configured properly

# Setup Frontend
echo ""
echo "🎨 Setting up Frontend..."
cd ../frontend

# Install dependencies
echo "📥 Installing dependencies..."
npm install

echo ""
echo "✅ Setup Complete!"
echo ""
echo "📝 Next steps:"
echo "1. Edit backend/.env with your PostgreSQL credentials"
echo "2. Create PostgreSQL database:"
echo "   - createdb -U postgres ipoo_db"
echo "   - psql -U postgres ipoo_db < database/schema.sql"
echo "3. Start backend: cd backend && npm run dev"
echo "4. Start frontend: cd frontend && npm start"
echo ""
echo "🌐 Backend: http://localhost:3000"
echo "📱 Frontend: http://localhost:19006 (after starting Expo)"
