// Google OAuth Setup Helper Script
// Run this in your browser console to get step-by-step guidance

class GoogleOAuthSetup {
    constructor() {
        this.steps = [
            {
                title: "🚀 Step 1: Go to Google Cloud Console",
                action: "Click the link below to open Google Cloud Console",
                link: "https://console.cloud.google.com/",
                description: "You'll need to sign in with your Google account"
            },
            {
                title: "📁 Step 2: Create a New Project",
                action: "Click 'Select a project' → 'New Project'",
                description: "Name it 'Daily Task Manager' or similar"
            },
            {
                title: "🔌 Step 3: Enable Google+ API",
                action: "Go to 'APIs & Services' → 'Library'",
                description: "Search for 'Google+ API' and click 'Enable'"
            },
            {
                title: "⚙️ Step 4: Configure OAuth Consent Screen",
                action: "Go to 'APIs & Services' → 'OAuth consent screen'",
                description: "Choose 'External', fill required fields, add scopes: email, profile, openid"
            },
            {
                title: "🔑 Step 5: Create OAuth Credentials",
                action: "Go to 'APIs & Services' → 'Credentials'",
                description: "Click 'Create Credentials' → 'OAuth 2.0 Client IDs' → 'Web application'"
            },
            {
                title: "🌐 Step 6: Add Authorized Origins",
                action: "Add these to 'Authorized JavaScript origins':",
                origins: [
                    "http://localhost:3000",
                    "http://localhost:5000", 
                    "http://localhost:8080",
                    window.location.origin
                ].filter(origin => origin !== "null"),
                description: "Make sure your current domain is included"
            },
            {
                title: "🔄 Step 7: Add Redirect URIs",
                action: "Add these to 'Authorized redirect URIs':",
                redirects: [
                    "http://localhost:3000/",
                    "http://localhost:5000/",
                    "http://localhost:8080/",
                    window.location.origin + "/"
                ].filter(redirect => redirect !== "null/"),
                description: "Include trailing slashes for redirect URIs"
            },
            {
                title: "📋 Step 8: Copy Your Client ID",
                action: "After creating credentials, copy your Client ID",
                description: "It looks like: 123456789-abcdefghijklmnop.apps.googleusercontent.com"
            },
            {
                title: "⚡ Step 9: Update Your Config",
                action: "Open config.js and replace the placeholder Client ID",
                description: "Replace 'YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com' with your real Client ID"
            },
            {
                title: "✅ Step 10: Test the Integration",
                action: "Refresh your page and try signing in",
                description: "Check the console for any remaining errors"
            }
        ];
    }

    showSetupGuide() {
        console.log("🔐 Google OAuth Setup Guide for Daily Task Manager");
        console.log("=" .repeat(60));
        
        this.steps.forEach((step, index) => {
            console.log(`\n${index + 1}. ${step.title}`);
            console.log(`   ${step.action}`);
            if (step.link) {
                console.log(`   🔗 ${step.link}`);
            }
            if (step.origins) {
                console.log(`   📍 Origins to add:`);
                step.origins.forEach(origin => console.log(`      ${origin}`));
            }
            if (step.redirects) {
                console.log(`   🔄 Redirects to add:`);
                step.redirects.forEach(redirect => console.log(`      ${redirect}`));
            }
            console.log(`   💡 ${step.description}`);
        });
        
        console.log("\n" + "=" .repeat(60));
        console.log("🎯 Quick Actions:");
        console.log("1. Run: setup.openGoogleConsole() - Opens Google Cloud Console");
        console.log("2. Run: setup.checkCurrentConfig() - Checks your current config");
        console.log("3. Run: setup.validateSetup() - Validates your setup");
    }

    openGoogleConsole() {
        window.open("https://console.cloud.google.com/", "_blank");
        console.log("🌐 Google Cloud Console opened in new tab");
    }

    checkCurrentConfig() {
        console.log("🔍 Checking your current configuration...");
        
        if (window.CONFIG) {
            const clientId = window.CONFIG.GOOGLE?.CLIENT_ID;
            if (clientId && !clientId.includes('YOUR_GOOGLE_CLIENT_ID')) {
                console.log("✅ Client ID is configured:", clientId);
            } else {
                console.log("❌ Client ID is still using placeholder:", clientId);
                console.log("   Please update config.js with your real Client ID");
            }
        } else {
            console.log("❌ CONFIG not found. Make sure config.js is loaded");
        }
        
        // Check current domain
        console.log("🌐 Current domain:", window.location.origin);
        console.log("🔗 Current URL:", window.location.href);
    }

    validateSetup() {
        console.log("🔍 Validating your Google OAuth setup...");
        
        // Check if config validation function exists
        if (window.validateConfig) {
            const isValid = window.validateConfig();
            if (isValid) {
                console.log("✅ Configuration is valid!");
            } else {
                console.log("❌ Configuration has issues. Check console for details.");
            }
        } else {
            console.log("❌ Configuration validation not available");
        }
        
        // Check for Google Identity Services
        if (window.google && window.google.accounts) {
            console.log("✅ Google Identity Services is loaded");
        } else {
            console.log("❌ Google Identity Services not loaded");
        }
        
        // Check for auth service
        if (window.authService) {
            console.log("✅ Authentication service is available");
        } else {
            console.log("❌ Authentication service not available");
        }
    }

    getCurrentDomainInfo() {
        const domain = window.location.hostname;
        const protocol = window.location.protocol;
        const port = window.location.port;
        
        console.log("🌐 Domain Information:");
        console.log(`   Hostname: ${domain}`);
        console.log(`   Protocol: ${protocol}`);
        console.log(`   Port: ${port || 'default'}`);
        console.log(`   Full Origin: ${window.location.origin}`);
        
        if (protocol === 'https:') {
            console.log("✅ Using HTTPS (required for production)");
        } else {
            console.log("⚠️ Using HTTP (only for development)");
        }
        
        if (domain === 'localhost') {
            console.log("🏠 Local development environment");
        } else {
            console.log("🌍 Production environment");
        }
    }

    showQuickFix() {
        console.log("🚨 QUICK FIX FOR OAUTH POLICY COMPLIANCE ERROR:");
        console.log("=" .repeat(60));
        console.log("1. ❌ You're using a placeholder Client ID");
        console.log("2. ✅ Get your real Client ID from Google Cloud Console");
        console.log("3. ✅ Update config.js with the real Client ID");
        console.log("4. ✅ Ensure your domain is in authorized origins");
        console.log("5. ✅ Test the sign-in again");
        console.log("\n💡 Run setup.openGoogleConsole() to get started!");
    }
}

// Create global setup helper
window.setup = new GoogleOAuthSetup();

// Auto-show setup guide
console.log("🔐 Google OAuth Setup Helper Loaded!");
console.log("Run 'setup.showSetupGuide()' to see the complete setup guide");
console.log("Run 'setup.showQuickFix()' for the quick fix to your current error");

// Show quick fix automatically if there's a config error
if (window.CONFIG && window.CONFIG.GOOGLE?.CLIENT_ID?.includes('YOUR_GOOGLE_CLIENT_ID')) {
    console.log("\n🚨 DETECTED CONFIGURATION ISSUE!");
    setup.showQuickFix();
}
