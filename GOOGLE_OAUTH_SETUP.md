# Google OAuth Setup Guide for Daily Task Manager

## 🔐 **Complete Google OAuth Integration Setup**

This guide will walk you through setting up Google OAuth authentication for your Daily Task Manager application.

## 🚨 **IMPORTANT: Fix OAuth Policy Compliance Error**

If you're seeing this error:
> "You can't sign in to this app because it doesn't comply with Google's OAuth 2.0 policy for keeping apps secure."

**Follow these steps immediately:**

### **Quick Fix Checklist:**
- [ ] ✅ Get your actual Google OAuth Client ID (not placeholder)
- [ ] ✅ Update `config.js` with real Client ID
- [ ] ✅ Configure OAuth consent screen properly
- [ ] ✅ Add your domain to authorized origins
- [ ] ✅ Test with proper domain

## 📋 **Prerequisites**

- Google account with access to Google Cloud Console
- Basic understanding of web development
- Your website domain (for production) or localhost (for development)

## 🚀 **Step-by-Step Setup**

### 1. **Create Google Cloud Project**

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Click "Select a project" → "New Project"
3. Enter project name: `Daily Task Manager`
4. Click "Create"

### 2. **Enable Google+ API**

1. In your project, go to "APIs & Services" → "Library"
2. Search for "Google+ API" or "Google Identity"
3. Click on "Google+ API" and click "Enable"

### 3. **Configure OAuth Consent Screen** ⚠️ **CRITICAL STEP**

1. Go to "APIs & Services" → "OAuth consent screen"
2. Choose "External" user type
3. Fill in the **REQUIRED** information:
   - **App name**: `Daily Task Manager`
   - **User support email**: Your email (required)
   - **Developer contact information**: Your email (required)
   - **App logo**: Upload your app logo (optional)
   - **App domain**: Your website domain (required)
   - **App description**: Brief description of your app
4. **Add scopes** (required):
   - `./auth/userinfo.email`
   - `./auth/userinfo.profile`
   - `openid`
5. **Add test users** (your email for testing)
6. Click "Save and Continue"
7. **Review and publish** your consent screen

### 4. **Create OAuth 2.0 Credentials** ⚠️ **CRITICAL STEP**

1. Go to "APIs & Services" → "Credentials"
2. Click "Create Credentials" → "OAuth 2.0 Client IDs"
3. Choose "Web application"
4. Fill in the details:
   - **Name**: `Daily Task Manager Web Client`
   - **Authorized JavaScript origins** (MUST match exactly):
     - `http://localhost:3000` (for development)
     - `http://localhost:5000` (for development)
     - `http://localhost:8080` (for development)
     - `https://yourdomain.com` (for production - NO trailing slash)
   - **Authorized redirect URIs** (MUST match exactly):
     - `http://localhost:3000/` (for development)
     - `http://localhost:5000/` (for development)
     - `http://localhost:8080/` (for development)
     - `https://yourdomain.com/` (for production - WITH trailing slash)
5. Click "Create"

### 5. **Get Your Client ID** ⚠️ **CRITICAL STEP**

After creating credentials, you'll get:
- **Client ID**: `123456789-abcdefghijklmnop.apps.googleusercontent.com` ← **COPY THIS**
- **Client Secret**: (Keep this secure, don't share publicly)

### 6. **Update Your Application** ⚠️ **CRITICAL STEP**

1. Open `config.js`
2. Find this line:
   ```javascript
   CLIENT_ID: 'YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com'
   ```
3. **Replace** `YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com` with your actual Client ID
4. **Also update** the development override:
   ```javascript
   CONFIG.GOOGLE.CLIENT_ID = 'YOUR_DEVELOPMENT_CLIENT_ID.apps.googleusercontent.com';
   ```
   Replace with your actual Client ID

**Example of correct configuration:**
```javascript
GOOGLE: {
    CLIENT_ID: '123456789-abcdefghijklmnop.apps.googleusercontent.com', // ✅ REAL CLIENT ID
    // ... other settings
}
```

### 7. **Test the Integration**

1. Open your website
2. Check browser console for configuration errors
3. Click "Sign in with Google"
4. You should see the Google sign-in popup
5. Sign in with your test account
6. Verify that user data is loaded correctly

## 🔧 **Configuration Options**

### **Scopes Available**
- `email` - Access to user's email address
- `profile` - Access to basic profile information
- `openid` - OpenID Connect authentication

### **Additional Security Features**
- **HTTPS Required**: Google OAuth requires HTTPS in production
- **Domain Verification**: Verify your domain ownership in Google Search Console
- **API Quotas**: Monitor your API usage in Google Cloud Console

## 🚨 **Security Best Practices**

### **Client-Side Security**
- Never expose your Client Secret in frontend code
- Use HTTPS in production
- Implement proper error handling
- Validate all user data

### **Data Privacy**
- Only request necessary scopes
- Implement proper data retention policies
- Follow GDPR and other privacy regulations
- Provide clear privacy policy

### **Session Management**
- Implement secure session handling
- Use secure storage for tokens
- Implement proper logout functionality
- Handle token expiration gracefully

## 📱 **Mobile and PWA Support**

### **Mobile Web**
- Google OAuth works seamlessly on mobile browsers
- Responsive design ensures good UX on all devices
- Touch-friendly interface elements

### **Progressive Web App**
- OAuth works in PWA mode
- Offline functionality maintained
- App-like experience on mobile devices

## 🔍 **Troubleshooting**

### **Common Issues**

1. **"popup_closed_by_user" Error**
   - User closed the sign-in popup
   - This is normal behavior, not an error

2. **"access_denied" Error**
   - User denied permission
   - Check your OAuth consent screen configuration

3. **"redirect_uri_mismatch" Error**
   - Your redirect URI doesn't match configured ones
   - Update your OAuth credentials

4. **"invalid_client" Error**
   - Client ID is incorrect
   - Verify your Client ID in config.js

5. **"OAuth 2.0 policy compliance" Error** ⚠️ **YOUR CURRENT ISSUE**
   - **Cause**: Using placeholder Client ID or incorrect OAuth setup
   - **Solution**: 
     1. Get real Client ID from Google Cloud Console
     2. Update config.js with real Client ID
     3. Ensure OAuth consent screen is properly configured
     4. Verify authorized origins match your domain exactly

### **Debug Mode**

Enable debug logging by adding this to your browser console:
```javascript
localStorage.setItem('debug', 'true');
```

## 📊 **Analytics and Monitoring**

### **Google Analytics Integration**
- Track user sign-ins and sign-outs
- Monitor authentication success rates
- Analyze user engagement patterns

### **Error Monitoring**
- Log authentication errors
- Monitor API quota usage
- Track user experience metrics

## 🚀 **Production Deployment**

### **Before Going Live**
1. Verify your domain in Google Search Console
2. Update OAuth consent screen to "Production"
3. Remove test users
4. Test with production domain
5. Monitor error logs

### **Performance Optimization**
- Implement lazy loading for OAuth scripts
- Cache user data appropriately
- Optimize authentication flow
- Monitor loading times

## 📚 **Additional Resources**

- [Google OAuth 2.0 Documentation](https://developers.google.com/identity/protocols/oauth2)
- [Google Identity Platform](https://developers.google.com/identity)
- [OAuth 2.0 Security Best Practices](https://tools.ietf.org/html/draft-ietf-oauth-security-topics)
- [Google Cloud Console](https://console.cloud.google.com/)

## 🆘 **Support**

If you encounter issues:
1. Check the browser console for error messages
2. Verify your OAuth configuration
3. Test with different browsers
4. Check Google Cloud Console for API errors
5. Review this guide for common solutions

---

**Note**: This authentication system is designed for client-side applications. For production applications with sensitive data, consider implementing a backend server for additional security.
