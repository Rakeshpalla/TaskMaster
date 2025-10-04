@echo off
REM GitHub Pages Deployment Script for Windows
REM AI Personal Workflow Assistant Deployment

echo 🚀 Deploying AI Personal Workflow Assistant to GitHub Pages
echo Repository: https://rakeshpalla364-byte.github.io/TaskMaster/
echo ==============================================================
echo.

REM Check if git is installed
git --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Git is not installed. Please install Git first.
    pause
    exit /b 1
)

echo ✅ Git detected
git --version

REM Check if we're in a git repository
if not exist ".git" (
    echo 📁 Initializing Git repository...
    git init
    git remote add origin https://github.com/rakeshpalla364-byte/TaskMaster.git
    echo ✅ Git repository initialized
) else (
    echo ✅ Git repository found
)

REM Check if npm is installed
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ npm is not installed. Please install Node.js first.
    pause
    exit /b 1
)

echo ✅ npm detected
npm --version

REM Install gh-pages package
echo 📦 Installing gh-pages package...
npm install gh-pages --save-dev
if %errorlevel% neq 0 (
    echo ❌ Failed to install gh-pages package
    pause
    exit /b 1
)
echo ✅ gh-pages package installed

REM Update package.json with deployment scripts
echo 🔧 Updating package.json with deployment configuration...

REM Create updated package.json
(
echo {
echo   "name": "ai-personal-workflow-assistant",
echo   "version": "2.0.0",
echo   "description": "AI-powered personal workflow assistant with intelligent task management, productivity insights, and natural language processing",
echo   "main": "ai-workflow-assistant.html",
echo   "homepage": "https://rakeshpalla364-byte.github.io/TaskMaster",
echo   "scripts": {
echo     "dev": "vite",
echo     "build": "vite build",
echo     "preview": "vite preview",
echo     "start": "vite",
echo     "serve": "python -m http.server 8000",
echo     "test": "jest",
echo     "lint": "eslint . --ext .js,.jsx,.ts,.tsx",
echo     "format": "prettier --write .",
echo     "predeploy": "npm run build",
echo     "deploy": "gh-pages -d ."
echo   },
echo   "dependencies": {
echo     "react": "^18.2.0",
echo     "react-dom": "^18.2.0",
echo     "react-router-dom": "^6.8.0",
echo     "framer-motion": "^10.0.0",
echo     "react-icons": "^4.7.0",
echo     "chart.js": "^4.4.0",
echo     "recharts": "^2.8.0",
echo     "axios": "^1.6.0",
echo     "date-fns": "^2.30.0",
echo     "lodash": "^4.17.21",
echo     "uuid": "^9.0.1"
echo   },
echo   "devDependencies": {
echo     "@types/react": "^18.0.27",
echo     "@types/react-dom": "^18.0.10",
echo     "@types/lodash": "^4.14.202",
echo     "@types/uuid": "^9.0.7",
echo     "@vitejs/plugin-react": "^3.1.0",
echo     "autoprefixer": "^10.4.13",
echo     "postcss": "^8.4.21",
echo     "tailwindcss": "^3.2.6",
echo     "vite": "^4.1.0",
echo     "eslint": "^8.55.0",
echo     "prettier": "^3.1.0",
echo     "jest": "^29.7.0",
echo     "@testing-library/jest-dom": "^6.1.5",
echo     "@testing-library/react": "^14.1.2",
echo     "gh-pages": "^6.0.0"
echo   },
echo   "keywords": [
echo     "ai",
echo     "workflow",
echo     "productivity",
echo     "task-management",
echo     "openai",
echo     "analytics",
echo     "personal-assistant",
echo     "natural-language-processing",
echo     "monetization",
echo     "subscription"
echo   ],
echo   "author": "AI Personal Workflow Assistant Team",
echo   "license": "MIT",
echo   "engines": {
echo     "node": ">=16.0.0",
echo     "npm": ">=8.0.0"
echo   },
echo   "repository": {
echo     "type": "git",
echo     "url": "https://github.com/rakeshpalla364-byte/TaskMaster.git"
echo   },
echo   "bugs": {
echo     "url": "https://github.com/rakeshpalla364-byte/TaskMaster/issues"
echo   },
echo   "homepage": "https://rakeshpalla364-byte.github.io/TaskMaster"
echo }
) > package.json

echo ✅ package.json updated with deployment configuration

REM Create .gitignore if it doesn't exist
if not exist ".gitignore" (
    echo 📝 Creating .gitignore file...
    (
    echo node_modules/
    echo .env
    echo *.log
    echo .DS_Store
    echo dist/
    echo build/
    echo coverage/
    echo .nyc_output/
    echo .cache/
    echo .parcel-cache/
    echo .next/
    echo .nuxt/
    echo .vuepress/dist
    echo .serverless/
    echo .fusebox/
    echo .dynamodb/
    echo .tern-port
    echo .vscode-test
    echo .yarn/cache
    echo .yarn/unplugged
    echo .yarn/build-state.yml
    echo .yarn/install-state.gz
    echo .pnp.*
    echo *.tmp
    echo package.json.tmp
    ) > .gitignore
    echo ✅ .gitignore file created
) else (
    echo ✅ .gitignore file already exists
)

REM Add all files to git
echo 📁 Adding files to Git...
git add .

REM Check if there are changes to commit
git diff --cached --quiet
if %errorlevel% equ 0 (
    echo ℹ️  No changes to commit
) else (
    echo 💾 Committing changes...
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
    echo ✅ Changes committed
)

REM Push to main branch
echo 📤 Pushing to main branch...
git push origin main
if %errorlevel% neq 0 (
    echo ❌ Failed to push to main branch
    echo 💡 You may need to set up authentication or check your repository URL
    pause
    exit /b 1
)
echo ✅ Pushed to main branch

REM Deploy to GitHub Pages
echo 🌐 Deploying to GitHub Pages...
npm run deploy
if %errorlevel% neq 0 (
    echo ❌ Failed to deploy to GitHub Pages
    echo 💡 Make sure you have push access to the repository
    pause
    exit /b 1
)

echo.
echo 🎉 Deployment completed successfully!
echo.
echo Your AI Personal Workflow Assistant is now live at:
echo 🔗 https://rakeshpalla364-byte.github.io/TaskMaster/
echo.
echo 📋 Next steps:
echo 1. Visit the live URL to test your app
echo 2. Share the link with users
echo 3. Monitor usage and feedback
echo 4. Consider adding a demo API key for testing
echo.
echo 🔧 Manual setup if needed:
echo 1. Go to repository settings
echo 2. Navigate to 'Pages' section
echo 3. Select 'Deploy from a branch'
echo 4. Choose 'gh-pages' branch
echo 5. Save settings
echo.
echo Happy coding! 🚀
pause
