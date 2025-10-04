# 🚨 Google OAuth Setup Checklist

**Current Error**: "You can't sign in to this app because it doesn't comply with Google's OAuth 2.0 policy for keeping apps secure."

## ✅ **Complete This Checklist to Fix the Error**

### **Phase 1: Google Cloud Console Setup**
- [ ] **Create Google Cloud Project**
  - [ ] Go to [Google Cloud Console](https://console.cloud.google.com/)
  - [ ] Click "Select a project" → "New Project"
  - [ ] Name: `Daily Task Manager`
  - [ ] Click "Create"

- [ ] **Enable Google+ API**
  - [ ] Go to "APIs & Services" → "Library"
  - [ ] Search for "Google+ API"
  - [ ] Click "Enable"

- [ ] **Configure OAuth Consent Screen**
  - [ ] Go to "APIs & Services" → "OAuth consent screen"
  - [ ] Choose "External" user type
  - [ ] Fill required fields:
    - [ ] App name: `Daily Task Manager`
    - [ ] User support email: [Your Email]
    - [ ] Developer contact: [Your Email]
    - [ ] App domain: [Your Domain]
  - [ ] Add scopes: `email`, `profile`, `openid`
  - [ ] Add test users: [Your Email]
  - [ ] Click "Save and Continue"
  - [ ] Review and publish

### **Phase 2: Create OAuth Credentials**
- [ ] **Create OAuth 2.0 Client ID**
  - [ ] Go to "APIs & Services" → "Credentials"
  - [ ] Click "Create Credentials" → "OAuth 2.0 Client IDs"
  - [ ] Choose "Web application"
  - [ ] Name: `Daily Task Manager Web Client`

- [ ] **Add Authorized JavaScript Origins**
  - [ ] `http://localhost:3000`
  - [ ] `http://localhost:5000`
  - [ ] `http://localhost:8080`
  - [ ] `https://yourdomain.com` (your actual domain)

- [ ] **Add Authorized Redirect URIs**
  - [ ] `http://localhost:3000/`
  - [ ] `http://localhost:5000/`
  - [ ] `http://localhost:8080/`
  - [ ] `https://yourdomain.com/` (your actual domain)

- [ ] **Get Your Client ID**
  - [ ] Click "Create"
  - [ ] Copy the Client ID (looks like: `123456789-abcdefghijklmnop.apps.googleusercontent.com`)

### **Phase 3: Update Your Application**
- [ ] **Update config.js**
  - [ ] Open `config.js`
  - [ ] Find: `CLIENT_ID: 'YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com'`
  - [ ] Replace with your real Client ID
  - [ ] Also update the development override

- [ ] **Test Configuration**
  - [ ] Refresh your webpage
  - [ ] Check browser console for errors
  - [ ] Run: `setup.checkCurrentConfig()`
  - [ ] Run: `setup.validateSetup()`

### **Phase 4: Test the Integration**
- [ ] **Test Google Sign-In**
  - [ ] Click "Sign in with Google"
  - [ ] Complete Google sign-in process
  - [ ] Verify user data loads correctly
  - [ ] Check for any remaining errors

## 🎯 **Quick Commands (Run in Browser Console)**

```javascript
// Open Google Cloud Console
setup.openGoogleConsole()

// Check your current configuration
setup.checkCurrentConfig()

// Validate your setup
setup.validateSetup()

// Show complete setup guide
setup.showSetupGuide()

// Show quick fix for your error
setup.showQuickFix()
```

## 🚨 **Common Issues & Solutions**

### **Issue 1: Still using placeholder Client ID**
- **Solution**: Update `config.js` with your real Client ID from Google Cloud Console

### **Issue 2: Domain not in authorized origins**
- **Solution**: Add your exact domain to "Authorized JavaScript origins" in Google Cloud Console

### **Issue 3: OAuth consent screen not configured**
- **Solution**: Complete the OAuth consent screen setup with all required fields

### **Issue 4: API not enabled**
- **Solution**: Enable Google+ API in your Google Cloud project

## 📞 **Need Help?**

1. Check browser console for specific error messages
2. Run `setup.showQuickFix()` for targeted guidance
3. Verify each checklist item is completed
4. Ensure your domain matches exactly in Google Cloud Console

---

**Remember**: The placeholder `YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com` in `config.js` MUST be replaced with your actual Client ID from Google Cloud Console!
