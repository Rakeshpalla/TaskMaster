#!/bin/bash

# AI Personal Workflow Assistant - Setup Script
# This script helps you set up the AI Personal Workflow Assistant

echo "🚀 AI Personal Workflow Assistant Setup"
echo "======================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 16+ first."
    echo "   Visit: https://nodejs.org/"
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 16 ]; then
    echo "❌ Node.js version 16+ is required. Current version: $(node -v)"
    exit 1
fi

echo "✅ Node.js $(node -v) detected"

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

echo "✅ npm $(npm -v) detected"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo "✅ Dependencies installed successfully"
echo ""

# Create environment file if it doesn't exist
if [ ! -f .env ]; then
    echo "🔧 Creating environment file..."
    cat > .env << EOF
# OpenAI API Configuration
OPENAI_API_KEY=your_openai_api_key_here

# Application Configuration
NODE_ENV=development
DEBUG_MODE=true

# Optional: Custom Configuration
# CUSTOM_MODEL=gpt-3.5-turbo
# MAX_TOKENS=1000
# TEMPERATURE=0.7
EOF
    echo "✅ Environment file created (.env)"
    echo "   Please edit .env and add your OpenAI API key"
else
    echo "✅ Environment file already exists"
fi

echo ""

# Create necessary directories
echo "📁 Creating directories..."
mkdir -p logs
mkdir -p exports
mkdir -p backups
echo "✅ Directories created"

echo ""

# Set up file permissions
echo "🔐 Setting up file permissions..."
chmod +x setup.sh
chmod 644 *.js *.html *.css *.json
echo "✅ File permissions set"

echo ""

# Display setup completion message
echo "🎉 Setup completed successfully!"
echo ""
echo "Next steps:"
echo "1. Get your OpenAI API key from https://platform.openai.com/"
echo "2. Edit .env file and add your API key"
echo "3. Run: npm run dev"
echo "4. Open http://localhost:3000 in your browser"
echo ""
echo "For static hosting (without Node.js):"
echo "1. Open ai-workflow-assistant.html in your browser"
echo "2. Enter your OpenAI API key when prompted"
echo ""
echo "Documentation: README.md"
echo "Support: GitHub Issues"
echo ""
echo "Happy productivity! 🚀"
