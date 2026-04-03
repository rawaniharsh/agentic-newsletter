#!/bin/bash

# Agentic AI Project Setup Script
# This script automates the initial setup of the entire project

set -e

echo "═════════════════════════════════════════════════════════"
echo "🤖 Agentic AI Newsletter System - Setup Script"
echo "═════════════════════════════════════════════════════════"
echo ""

# Color codes
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check prerequisites
echo -e "${BLUE}📋 Checking prerequisites...${NC}"
echo ""

# Check Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js not found. Please install Node.js 16+"
    exit 1
fi
echo "✅ Node.js $(node --version) found"

# Check Python
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 not found. Please install Python 3.9+"
    exit 1
fi
echo "✅ Python $(python3 --version) found"

# Check MongoDB
if command -v mongosh &> /dev/null; then
    echo "✅ MongoDB client found"
else
    echo "⚠️  MongoDB client not found (optional for now)"
fi

echo ""
echo "═════════════════════════════════════════════════════════"
echo ""

# Setup Backend
echo -e "${BLUE}📦 Setting up Backend...${NC}"
cd backend
echo "Copying .env.example to .env"
if [ ! -f .env ]; then
    cp .env.example .env
    echo "✅ Backend .env created"
else
    echo "⚠️  Backend .env already exists"
fi

echo "Installing Node dependencies..."
npm install > /dev/null 2>&1
echo "✅ Backend dependencies installed"
cd ..
echo ""

# Setup Python Agents
echo -e "${BLUE}🐍 Setting up Python Agents...${NC}"
cd agents
echo "Copying .env.example to .env"
if [ ! -f .env ]; then
    cp .env.example .env
    echo "✅ Agents .env created"
else
    echo "⚠️  Agents .env already exists"
fi

echo "Creating Python virtual environment..."
if [ ! -d "venv" ]; then
    python3 -m venv venv
    echo "✅ Virtual environment created"
else
    echo "⚠️  Virtual environment already exists"
fi

echo "Activating virtual environment and installing dependencies..."
source venv/bin/activate
pip install -r requirements.txt > /dev/null 2>&1
echo "✅ Python dependencies installed"
deactivate
cd ..
echo ""

# Setup Frontend
echo -e "${BLUE}⚛️  Setting up Frontend...${NC}"
cd frontend
echo "Copying .env.example to .env"
if [ ! -f .env ]; then
    cp .env.example .env
    echo "✅ Frontend .env created"
else
    echo "⚠️  Frontend .env already exists"
fi

echo "Installing React dependencies..."
npm install > /dev/null 2>&1
echo "✅ Frontend dependencies installed"
cd ..
echo ""

# Create logs directory
echo -e "${BLUE}📁 Creating directories...${NC}"
mkdir -p logs
echo "✅ Logs directory created"
echo ""

# Display next steps
echo "═════════════════════════════════════════════════════════"
echo -e "${GREEN}✅ Setup Complete!${NC}"
echo "═════════════════════════════════════════════════════════"
echo ""
echo -e "${YELLOW}🚀 Next Steps:${NC}"
echo ""
echo "1. Start MongoDB (if not running):"
echo "   brew services start mongodb-community"
echo ""
echo "2. Start Ollama with Llama 2:"
echo "   ollama serve"
echo ""
echo "3. In separate terminals, start the three services:"
echo ""
echo "   Terminal 1 - Backend:"
echo "   cd backend"
echo "   npm run dev"
echo ""
echo "   Terminal 2 - Frontend:"
echo "   cd frontend"
echo "   npm start"
echo ""
echo "   Terminal 3 - Agents (optional for testing):"
echo "   cd agents"
echo "   source venv/bin/activate"
echo "   python3 src/main.py '{\"topics\": [\"AI\"]}'  # To test"
echo ""
echo "4. Open in browser:"
echo "   Frontend: http://localhost:3000"
echo "   Backend: http://localhost:5000/health"
echo ""
echo "5. Generate first newsletter:"
echo "   Use the frontend or run:"
echo "   curl -X POST http://localhost:5000/api/generate \\"
echo "     -H \"Content-Type: application/json\" \\"
echo "     -d '{\"topics\": [\"AI\", \"ML\"]}'"
echo ""
echo "📚 Documentation:"
echo "   - Quick Start: QUICKSTART.md"
echo "   - Full Docs: README.md"
echo "   - Architecture: STRUCTURE.md"
echo "   - API Reference: API_REFERENCE.md"
echo ""
echo "═════════════════════════════════════════════════════════"
echo ""
