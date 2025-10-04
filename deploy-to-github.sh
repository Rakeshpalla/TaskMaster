#!/bin/bash

# GitHub Pages Deployment Script for AI Personal Workflow Assistant
# This script automates the deployment to GitHub Pages

echo "🚀 Deploying AI Personal Workflow Assistant to GitHub Pages"
echo "Repository: https://rakeshpalla364-byte.github.io/TaskMaster/"
echo "=============================================================="
echo ""

# Check if git is installed
if ! command -v git &> /dev/null; then
    echo "❌ Git is not installed. Please install Git first."
    exit 1
fi

echo "✅ Git detected: $(git --version)"

# Check if we're in a git repository
if [ ! -d ".git" ]; then
    echo "📁 Initializing Git repository..."
    git init
    git remote add origin https://github.com/rakeshpalla364-byte/TaskMaster.git
    echo "✅ Git repository initialized"
else
    echo "✅ Git repository found"
fi

# Check if gh-pages package is installed
if ! npm list gh-pages &> /dev/null; then
    echo "📦 Installing gh-pages package..."
    npm install gh-pages --save-dev
    if [ $? -ne 0 ]; then
        echo "❌ Failed to install gh-pages package"
        exit 1
    fi
    echo "✅ gh-pages package installed"
else
    echo "✅ gh-pages package already installed"
fi

# Update package.json with deployment scripts
echo "🔧 Updating package.json with deployment configuration..."

# Create a temporary package.json with deployment scripts
cat > package.json.tmp << 'EOF'
{
  "name": "ai-personal-workflow-assistant",
  "version": "2.0.0",
  "description": "AI-powered personal workflow assistant with intelligent task management, productivity insights, and natural language processing",
  "main": "ai-workflow-assistant.html",
  "homepage": "https://rakeshpalla364-byte.github.io/TaskMaster",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "start": "vite",
    "serve": "python -m http.server 8000",
    "test": "jest",
    "lint": "eslint . --ext .js,.jsx,.ts,.tsx",
    "format": "prettier --write .",
    "predeploy": "npm run build",
    "deploy": "gh-pages -d ."
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.8.0",
    "framer-motion": "^10.0.0",
    "react-icons": "^4.7.0",
    "chart.js": "^4.4.0",
    "recharts": "^2.8.0",
    "axios": "^1.6.0",
    "date-fns": "^2.30.0",
    "lodash": "^4.17.21",
    "uuid": "^9.0.1"
  },
  "devDependencies": {
    "@types/react": "^18.0.27",
    "@types/react-dom": "^18.0.10",
    "@types/lodash": "^4.14.202",
    "@types/uuid": "^9.0.7",
    "@vitejs/plugin-react": "^3.1.0",
    "autoprefixer": "^10.4.13",
    "postcss": "^8.4.21",
    "tailwindcss": "^3.2.6",
    "vite": "^4.1.0",
    "eslint": "^8.55.0",
    "prettier": "^3.1.0",
    "jest": "^29.7.0",
    "@testing-library/jest-dom": "^6.1.5",
    "@testing-library/react": "^14.1.2",
    "gh-pages": "^6.0.0"
  },
  "keywords": [
    "ai",
    "workflow",
    "productivity",
    "task-management",
    "openai",
    "analytics",
    "personal-assistant",
    "natural-language-processing",
    "monetization",
    "subscription"
  ],
  "author": "AI Personal Workflow Assistant Team",
  "license": "MIT",
  "engines": {
    "node": ">=16.0.0",
    "npm": ">=8.0.0"
  },
  "repository": {
    "type": "git",
    "url": "https://github.com/rakeshpalla364-byte/TaskMaster.git"
  },
  "bugs": {
    "url": "https://github.com/rakeshpalla364-byte/TaskMaster/issues"
  },
  "homepage": "https://rakeshpalla364-byte.github.io/TaskMaster"
}
EOF

# Replace package.json
mv package.json.tmp package.json
echo "✅ package.json updated with deployment configuration"

# Create .gitignore if it doesn't exist
if [ ! -f ".gitignore" ]; then
    echo "📝 Creating .gitignore file..."
    cat > .gitignore << 'EOF'
node_modules/
.env
*.log
.DS_Store
dist/
build/
coverage/
.nyc_output/
.cache/
.parcel-cache/
.next/
.nuxt/
.vuepress/dist
.serverless/
.fusebox/
.dynamodb/
.tern-port
.vscode-test
.yarn/cache
.yarn/unplugged
.yarn/build-state.yml
.yarn/install-state.gz
.pnp.*
*.tmp
package.json.tmp
EOF
    echo "✅ .gitignore file created"
else
    echo "✅ .gitignore file already exists"
fi

# Add all files to git
echo "📁 Adding files to Git..."
git add .

# Check if there are changes to commit
if git diff --cached --quiet; then
    echo "ℹ️  No changes to commit"
else
    echo "💾 Committing changes..."
    git commit -m "Deploy AI Personal Workflow Assistant

🚀 Features:
- Natural language task creation with OpenAI
- AI-powered task prioritization
- Daily and weekly planning automation
- Comprehensive analytics dashboard
- Monetization layer with subscription plans
- Smart productivity insights
- Export functionality for reports
- Responsive design with dark theme
- Cross-device synchronization

🎯 Ready for production deployment!"
    echo "✅ Changes committed"
fi

# Push to main branch
echo "📤 Pushing to main branch..."
git push origin main
if [ $? -ne 0 ]; then
    echo "❌ Failed to push to main branch"
    echo "💡 You may need to set up authentication or check your repository URL"
    exit 1
fi
echo "✅ Pushed to main branch"

# Deploy to GitHub Pages
echo "🌐 Deploying to GitHub Pages..."
npm run deploy
if [ $? -ne 0 ]; then
    echo "❌ Failed to deploy to GitHub Pages"
    echo "💡 Make sure you have push access to the repository"
    exit 1
fi

echo ""
echo "🎉 Deployment completed successfully!"
echo ""
echo "Your AI Personal Workflow Assistant is now live at:"
echo "🔗 https://rakeshpalla364-byte.github.io/TaskMaster/"
echo ""
echo "📋 Next steps:"
echo "1. Visit the live URL to test your app"
echo "2. Share the link with users"
echo "3. Monitor usage and feedback"
echo "4. Consider adding a demo API key for testing"
echo ""
echo "🔧 Manual setup if needed:"
echo "1. Go to repository settings"
echo "2. Navigate to 'Pages' section"
echo "3. Select 'Deploy from a branch'"
echo "4. Choose 'gh-pages' branch"
echo "5. Save settings"
echo ""
echo "Happy coding! 🚀"
