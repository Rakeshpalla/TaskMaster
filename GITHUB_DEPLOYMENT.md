# GitHub Pages Deployment Script

This script will help you deploy your AI Personal Workflow Assistant to GitHub Pages.

## Prerequisites

1. Git installed on your system
2. GitHub account with repository access
3. Node.js and npm installed

## Step-by-Step Deployment

### 1. Initialize Git Repository (if not already done)

```bash
# Navigate to your project directory
cd "C:\RAKESH\AI\VIBE CODING\CURSOR\FIRST_PROJECT"

# Initialize git if not already done
git init

# Add your GitHub repository as remote
git remote add origin https://github.com/rakeshpalla364-byte/TaskMaster.git
```

### 2. Install GitHub Pages Deployment Package

```bash
npm install gh-pages --save-dev
```

### 3. Update package.json

Add these scripts to your package.json:

```json
{
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d .",
    "build": "echo 'Building for production...' && echo 'Build complete!'"
  },
  "homepage": "https://rakeshpalla364-byte.github.io/TaskMaster"
}
```

### 4. Create .gitignore file

```bash
# Create .gitignore file
echo "node_modules/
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
.pnp.*" > .gitignore
```

### 5. Stage and Commit Files

```bash
# Add all files to git
git add .

# Commit changes
git commit -m "Add AI Personal Workflow Assistant with OpenAI integration

- Natural language task creation
- AI-powered prioritization
- Daily and weekly planning
- Analytics dashboard with Chart.js
- Monetization layer with subscription plans
- Comprehensive productivity insights
- Export functionality
- Responsive design with dark theme"

# Push to main branch
git push -u origin main
```

### 6. Deploy to GitHub Pages

```bash
# Deploy to GitHub Pages
npm run deploy
```

### 7. Verify Deployment

After deployment, your app will be available at:
https://rakeshpalla364-byte.github.io/TaskMaster/

## Alternative: Manual Deployment

If you prefer manual deployment:

1. **Create gh-pages branch:**
```bash
git checkout -b gh-pages
```

2. **Copy all files to gh-pages branch:**
```bash
# Ensure all files are in the root directory
git add .
git commit -m "Deploy AI Personal Workflow Assistant to GitHub Pages"
git push origin gh-pages
```

3. **Enable GitHub Pages:**
   - Go to your repository settings
   - Navigate to "Pages" section
   - Select "Deploy from a branch"
   - Choose "gh-pages" branch
   - Save settings

## Troubleshooting

### Common Issues:

1. **404 Error:**
   - Ensure `ai-workflow-assistant.html` is in the root directory
   - Check GitHub Pages settings

2. **Script Loading Issues:**
   - Verify all JavaScript files are uploaded
   - Check browser console for errors

3. **API Key Issues:**
   - Users will need to enter their own OpenAI API key
   - Consider adding setup instructions

### File Structure for GitHub Pages:

```
TaskMaster/
├── ai-workflow-assistant.html    # Main app (rename from index.html if needed)
├── config.js
├── enhanced-task-manager.js
├── ai-service.js
├── ai-workflow-assistant.js
├── analytics-dashboard.js
├── monetization-manager.js
├── integration.js
├── package.json
├── README.md
├── DEPLOYMENT.md
└── setup.sh
```

## Security Notes

- Never commit API keys to the repository
- Users will enter their own OpenAI API keys
- Consider adding environment variable support

## Next Steps After Deployment

1. **Test the deployed app**
2. **Update README.md** with live demo link
3. **Add setup instructions** for users
4. **Consider adding a demo API key** for testing

Your AI Personal Workflow Assistant will be live at:
**https://rakeshpalla364-byte.github.io/TaskMaster/**
