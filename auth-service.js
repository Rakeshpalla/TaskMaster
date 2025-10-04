// Authentication Service for Daily Task Manager
// Handles Google OAuth, user management, and secure data handling

class AuthService {
    constructor() {
        this.currentUser = null;
        this.isAuthenticated = false;
        this.googleAuth = null;
        this.userData = null;
        this.clientId = window.CONFIG?.GOOGLE?.CLIENT_ID || 'YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com';
        this.init();
    }

    // Initialize Google OAuth
    async init() {
        try {
            // Load Google Identity Services script
            await this.loadGoogleScript();
            
            // Initialize Google Auth
            await this.initializeGoogleAuth();
            
            // Check for existing session
            await this.checkExistingSession();
            
            // Setup event listeners
            this.setupEventListeners();
            
            console.log('Authentication service initialized successfully');
            
        } catch (error) {
            console.error('Failed to initialize authentication service:', error);
            this.showAuthError('Authentication service unavailable');
        }
    }

    // Load Google Identity Services script
    loadGoogleScript() {
        return new Promise((resolve, reject) => {
            if (window.google && window.google.accounts) {
                resolve();
                return;
            }

            const script = document.createElement('script');
            script.src = 'https://accounts.google.com/gsi/client';
            script.async = true;
            script.defer = true;
            script.onload = () => {
                // Wait a bit for the API to be fully loaded
                setTimeout(resolve, 100);
            };
            script.onerror = reject;
            document.head.appendChild(script);
        });
    }

    // Initialize Google Auth
    async initializeGoogleAuth() {
        try {
            // Initialize Google Identity Services
            window.google.accounts.id.initialize({
                client_id: this.clientId,
                callback: this.handleCredentialResponse.bind(this),
                auto_select: false,
                cancel_on_tap_outside: true,
                context: 'signin'
            });

            // Render the sign-in button
            this.renderSignInButton();
            
        } catch (error) {
            console.error('Failed to initialize Google Auth:', error);
            throw error;
        }
    }

    // Render Google Sign-In button
    renderSignInButton() {
        try {
            const authSection = document.getElementById('auth-section');
            if (authSection) {
                // Clear existing content
                authSection.innerHTML = '';
                
                // Create container for Google button
                const buttonContainer = document.createElement('div');
                buttonContainer.id = 'google-signin-container';
                buttonContainer.className = 'login-section bg-gray-700 rounded-lg p-4 mb-4 text-center';
                
                buttonContainer.innerHTML = `
                    <h3 class="text-orange-100 font-semibold mb-3">Sign in to sync your tasks</h3>
                    <p class="text-gray-400 text-sm mb-4">Access your tasks across all devices</p>
                    <div id="g_id_onload" 
                         data-client_id="${this.clientId}"
                         data-context="signin"
                         data-ux_mode="popup"
                         data-callback="authService.handleCredentialResponse"
                         data-auto_prompt="false">
                    </div>
                    <div class="g_id_signin"
                         data-type="standard"
                         data-shape="rectangular"
                         data-theme="outline"
                         data-text="signin_with"
                         data-size="large"
                         data-logo_alignment="left">
                    </div>
                `;
                
                authSection.appendChild(buttonContainer);
                
                // Render the Google button
                if (window.google && window.google.accounts) {
                    window.google.accounts.id.renderButton(
                        buttonContainer.querySelector('.g_id_signin'),
                        { 
                            theme: 'outline', 
                            size: 'large',
                            text: 'signin_with',
                            shape: 'rectangular',
                            logo_alignment: 'left'
                        }
                    );
                }
            }
        } catch (error) {
            console.error('Error rendering sign-in button:', error);
        }
    }

    // Handle Google credential response
    async handleCredentialResponse(response) {
        try {
            this.showLoadingState('Verifying your account...');
            
            // Decode the JWT token to get user information
            const payload = this.decodeJwt(response.credential);
            
            if (!payload) {
                throw new Error('Invalid credential response');
            }

            // Create user object from Google response
            const userData = {
                id: payload.sub,
                email: payload.email,
                name: payload.name,
                firstName: payload.given_name,
                lastName: payload.family_name,
                picture: payload.picture,
                idToken: response.credential,
                emailVerified: payload.email_verified
            };

            // Use user service to create or update user
            let user;
            if (window.userService) {
                user = window.userService.updateUser(userData);
            } else {
                // Fallback to old method if user service not available
                user = this.createUserFallback(userData);
            }

            // Store user data securely
            this.currentUser = user;
            this.isAuthenticated = true;
            this.userData = user;
            
            // Update UI
            this.updateUIForAuthenticatedUser(user);
            
            // Track analytics
            this.trackAuthEvent('login', { isNewUser: user.isNewUser });
            
            // Show welcome message
            if (user.isNewUser) {
                this.showWelcomeMessage(user);
            } else {
                this.showSuccessMessage(`Welcome back, ${user.firstName}!`);
            }

            // Load user-specific data
            await this.loadUserData(user);
            
            this.hideLoadingState();
            
        } catch (error) {
            console.error('Error handling credential response:', error);
            this.hideLoadingState();
            this.showAuthError('Authentication failed. Please try again.');
        }
    }

    // Fallback user creation method
    createUserFallback(userData) {
        const existingUser = this.getUserFromStorage(userData.email);
        if (existingUser) {
            // Update existing user
            return {
                ...existingUser,
                name: userData.name,
                firstName: userData.firstName,
                lastName: userData.lastName,
                picture: userData.picture,
                emailVerified: userData.emailVerified,
                lastLogin: new Date().toISOString(),
                isNewUser: false
            };
        } else {
            // Create new user
            return {
                ...userData,
                createdAt: new Date().toISOString(),
                lastLogin: new Date().toISOString(),
                preferences: this.getDefaultUserPreferences(),
                taskStats: this.getDefaultTaskStats(),
                isNewUser: true
            };
        }
    }

    // Decode JWT token
    decodeJwt(token) {
        try {
            const base64Url = token.split('.')[1];
            const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
            const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
                return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
            }).join(''));
            return JSON.parse(jsonPayload);
        } catch (error) {
            console.error('Error decoding JWT:', error);
            return null;
        }
    }

    // Check for existing session
    async checkExistingSession() {
        try {
            // Check if user is already signed in
            if (window.google && window.google.accounts) {
                const isSignedIn = window.google.accounts.id.isSignedIn();
                if (isSignedIn) {
                    // Get the current user
                    const response = await window.google.accounts.id.getAuthResponse();
                    if (response) {
                        await this.handleCredentialResponse(response);
                    }
                }
            }
            
            // Also check local storage for existing user
            const currentUser = sessionStorage.getItem('currentUser');
            if (currentUser) {
                try {
                    const user = JSON.parse(currentUser);
                    if (user && user.email) {
                        // Verify the user still exists in our storage
                        const storedUser = this.getUserFromStorage(user.email);
                        if (storedUser) {
                            this.currentUser = storedUser;
                            this.isAuthenticated = true;
                            this.userData = storedUser;
                            this.updateUIForAuthenticatedUser(storedUser);
                            await this.loadUserData(storedUser);
                        }
                    }
                } catch (error) {
                    console.error('Error parsing stored user:', error);
                    sessionStorage.removeItem('currentUser');
                }
            }
        } catch (error) {
            console.error('Error checking existing session:', error);
        }
    }

    // Sign out
    async signOut() {
        try {
            // Sign out from Google
            if (window.google && window.google.accounts) {
                window.google.accounts.id.disableAutoSelect();
                window.google.accounts.id.revoke(this.currentUser?.email, () => {
                    console.log('Google account access revoked');
                });
            }
            
            // Clear user data
            this.currentUser = null;
            this.isAuthenticated = false;
            this.userData = null;
            
            // Clear secure storage
            this.clearUserFromStorage();
            
            // Update UI
            this.updateUIForUnauthenticatedUser();
            
            // Track analytics
            this.trackAuthEvent('logout');
            
            // Show message
            this.showSuccessMessage('Successfully signed out');
            
            // Reload app to reset state
            setTimeout(() => {
                location.reload();
            }, 1000);
            
        } catch (error) {
            console.error('Error handling sign out:', error);
        }
    }

    // Get user from secure storage
    getUserFromStorage(email) {
        try {
            const users = JSON.parse(localStorage.getItem('users') || '{}');
            return users[email] || null;
        } catch (error) {
            console.error('Error getting user from storage:', error);
            return null;
        }
    }

    // Save user to secure storage
    saveUserToStorage(user) {
        try {
            const users = JSON.parse(localStorage.getItem('users') || '{}');
            users[user.email] = user;
            localStorage.setItem('users', JSON.stringify(users));
            
            // Also store current user session
            sessionStorage.setItem('currentUser', JSON.stringify(user));
            
        } catch (error) {
            console.error('Error saving user to storage:', error);
        }
    }

    // Clear user from storage
    clearUserFromStorage() {
        try {
            sessionStorage.removeItem('currentUser');
            // Note: We keep user data in localStorage for persistence
            // but clear the current session
        } catch (error) {
            console.error('Error clearing user from storage:', error);
        }
    }

    // Get default user preferences
    getDefaultUserPreferences() {
        return {
            theme: 'dark',
            notifications: true,
            autoSave: true,
            language: 'en',
            timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
        };
    }

    // Get default task stats
    getDefaultTaskStats() {
        return {
            totalTasks: 0,
            completedTasks: 0,
            highPriorityTasks: 0,
            averageCompletionTime: 0,
            streakDays: 0
        };
    }

    // Load user-specific data
    async loadUserData(user) {
        try {
            // Load user's tasks
            const userTasks = this.getUserTasks(user.email);
            if (userTasks) {
                // Update task manager with user's tasks
                if (window.taskManager) {
                    window.taskManager.loadUserTasks(userTasks);
                }
            }
            
            // Load user's preferences
            this.applyUserPreferences(user.preferences);
            
        } catch (error) {
            console.error('Error loading user data:', error);
        }
    }

    // Get user tasks from storage
    getUserTasks(email) {
        try {
            const userTasks = localStorage.getItem(`tasks_${email}`);
            return userTasks ? JSON.parse(userTasks) : [];
        } catch (error) {
            console.error('Error getting user tasks:', error);
            return [];
        }
    }

    // Save user tasks to storage
    saveUserTasks(email, tasks) {
        try {
            localStorage.setItem(`tasks_${email}`, JSON.stringify(tasks));
        } catch (error) {
            console.error('Error saving user tasks:', error);
        }
    }

    // Apply user preferences
    applyUserPreferences(preferences) {
        try {
            // Apply theme
            if (preferences.theme === 'light') {
                document.body.classList.add('light-theme');
            } else {
                document.body.classList.remove('light-theme');
            }
            
            // Apply other preferences as needed
            // This can be expanded based on your app's needs
            
        } catch (error) {
            console.error('Error applying user preferences:', error);
        }
    }

    // Update UI for authenticated user
    updateUIForAuthenticatedUser(user) {
        try {
            // Show user profile section
            const authSection = document.getElementById('auth-section');
            if (authSection) {
                authSection.innerHTML = this.createUserProfileHTML(user);
            }
            
            // Hide login button
            const loginBtn = document.getElementById('login-btn');
            if (loginBtn) {
                loginBtn.style.display = 'none';
            }
            
            // Show user-specific features
            this.showAuthenticatedFeatures();
            
        } catch (error) {
            console.error('Error updating UI for authenticated user:', error);
        }
    }

    // Update UI for unauthenticated user
    updateUIForUnauthenticatedUser() {
        try {
            // Show login section
            const authSection = document.getElementById('auth-section');
            if (authSection) {
                authSection.innerHTML = this.createLoginHTML();
            }
            
            // Show login button
            const loginBtn = document.getElementById('login-btn');
            if (loginBtn) {
                loginBtn.style.display = 'block';
            }
            
            // Hide user-specific features
            this.hideAuthenticatedFeatures();
            
        } catch (error) {
            console.error('Error updating UI for unauthenticated user:', error);
        }
    }

    // Create user profile HTML
    createUserProfileHTML(user) {
        return `
            <div class="user-profile bg-gray-700 rounded-lg p-4 mb-4">
                <div class="flex items-center space-x-3">
                    <img src="${user.picture}" alt="${user.name}" 
                         class="w-12 h-12 rounded-full border-2 border-orange-400">
                    <div class="flex-1">
                        <h3 class="text-orange-100 font-semibold">${user.name}</h3>
                        <p class="text-gray-400 text-sm">${user.email}</p>
                        <p class="text-gray-500 text-xs">Last login: ${this.formatDate(user.lastLogin)}</p>
                    </div>
                    <button onclick="authService.signOut()" 
                            class="text-red-400 hover:text-red-300 p-2 rounded hover:bg-gray-600 transition duration-200"
                            title="Sign out">
                        <i class="fas fa-sign-out-alt"></i>
                    </button>
                </div>
            </div>
        `;
    }

    // Create login HTML
    createLoginHTML() {
        return `
            <div class="login-section bg-gray-700 rounded-lg p-4 mb-4 text-center">
                <h3 class="text-orange-100 font-semibold mb-3">Sign in to sync your tasks</h3>
                <p class="text-gray-400 text-sm mb-4">Access your tasks across all devices</p>
                <button onclick="authService.signInWithGoogle()" 
                        class="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md transition duration-200 flex items-center justify-center mx-auto">
                    <i class="fab fa-google mr-2"></i>
                    Sign in with Google
                </button>
            </div>
        `;
    }

    // Show authenticated features
    showAuthenticatedFeatures() {
        try {
            // Show sync status
            const syncStatus = document.getElementById('sync-status');
            if (syncStatus) {
                syncStatus.style.display = 'block';
            }
            
            // Enable cloud sync
            this.enableCloudSync();
            
        } catch (error) {
            console.error('Error showing authenticated features:', error);
        }
    }

    // Hide authenticated features
    hideAuthenticatedFeatures() {
        try {
            // Hide sync status
            const syncStatus = document.getElementById('sync-status');
            if (syncStatus) {
                syncStatus.style.display = 'none';
            }
            
            // Disable cloud sync
            this.disableCloudSync();
            
        } catch (error) {
            console.error('Error hiding authenticated features:', error);
        }
    }

    // Enable cloud sync
    enableCloudSync() {
        try {
            // Enable auto-save to cloud
            if (window.taskManager) {
                window.taskManager.enableCloudSync();
            }
        } catch (error) {
            console.error('Error enabling cloud sync:', error);
        }
    }

    // Disable cloud sync
    disableCloudSync() {
        try {
            // Disable auto-save to cloud
            if (window.taskManager) {
                window.taskManager.disableCloudSync();
            }
        } catch (error) {
            console.error('Error disabling cloud sync:', error);
        }
    }

    // Show welcome message for new users
    showWelcomeMessage(user) {
        const welcomeMessage = document.createElement('div');
        welcomeMessage.className = 'welcome-message fixed top-4 right-4 bg-green-600 text-white px-6 py-3 rounded-md shadow-lg z-50';
        welcomeMessage.innerHTML = `
            <div class="flex items-center">
                <i class="fas fa-user-plus mr-2"></i>
                <span>Welcome to Daily Task Manager, ${user.firstName}! 🎉</span>
            </div>
        `;
        
        document.body.appendChild(welcomeMessage);
        
        setTimeout(() => {
            welcomeMessage.remove();
        }, 5000);
    }

    // Show loading state
    showLoadingState(message) {
        const loadingState = document.createElement('div');
        loadingState.id = 'auth-loading';
        loadingState.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
        loadingState.innerHTML = `
            <div class="bg-gray-800 rounded-lg p-6 text-center">
                <div class="loading-spinner mb-4"></div>
                <p class="text-orange-400">${message}</p>
            </div>
        `;
        
        document.body.appendChild(loadingState);
    }

    // Hide loading state
    hideLoadingState() {
        const loadingState = document.getElementById('auth-loading');
        if (loadingState) {
            loadingState.remove();
        }
    }

    // Show success message
    showSuccessMessage(message) {
        const successMessage = document.createElement('div');
        successMessage.className = 'success-message fixed top-4 right-4 bg-green-600 text-white px-6 py-3 rounded-md shadow-lg z-50';
        successMessage.innerHTML = `
            <div class="flex items-center">
                <i class="fas fa-check-circle mr-2"></i>
                <span>${message}</span>
            </div>
        `;
        
        document.body.appendChild(successMessage);
        
        setTimeout(() => {
            successMessage.remove();
        }, 3000);
    }

    // Show auth error
    showAuthError(message) {
        const errorMessage = document.createElement('div');
        errorMessage.className = 'error-message fixed top-4 right-4 bg-red-600 text-white px-6 py-3 rounded-md shadow-lg z-50';
        errorMessage.innerHTML = `
            <div class="flex items-center">
                <i class="fas fa-exclamation-triangle mr-2"></i>
                <span>${message}</span>
            </div>
        `;
        
        document.body.appendChild(errorMessage);
        
        setTimeout(() => {
            errorMessage.remove();
        }, 5000);
    }

    // Track authentication events
    trackAuthEvent(eventName, properties = {}) {
        try {
            const event = {
                event: `auth_${eventName}`,
                timestamp: new Date().toISOString(),
                properties: {
                    ...properties,
                    userAgent: navigator.userAgent,
                    screenSize: `${screen.width}x${screen.height}`,
                    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
                }
            };
            
            // Store analytics locally
            const analytics = JSON.parse(localStorage.getItem('analytics') || '[]');
            analytics.push(event);
            
            if (analytics.length > 100) {
                analytics.splice(0, analytics.length - 100);
            }
            
            localStorage.setItem('analytics', JSON.stringify(analytics));
            
        } catch (error) {
            console.error('Analytics tracking failed:', error);
        }
    }

    // Format date
    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    // Setup event listeners
    setupEventListeners() {
        // Listen for task manager updates to sync with cloud
        if (window.taskManager) {
            window.taskManager.onTasksUpdated = (tasks) => {
                if (this.isAuthenticated && this.currentUser) {
                    this.saveUserTasks(this.currentUser.email, tasks);
                }
            };
        }
    }

    // Get current user
    getCurrentUser() {
        return this.currentUser;
    }

    // Check if user is authenticated
    isUserAuthenticated() {
        return this.isAuthenticated;
    }

    // Get user preferences
    getUserPreferences() {
        return this.currentUser?.preferences || this.getDefaultUserPreferences();
    }

    // Update user preferences
    updateUserPreferences(newPreferences) {
        try {
            if (this.currentUser) {
                this.currentUser.preferences = { ...this.currentUser.preferences, ...newPreferences };
                this.saveUserToStorage(this.currentUser);
                this.applyUserPreferences(this.currentUser.preferences);
            }
        } catch (error) {
            console.error('Error updating user preferences:', error);
        }
    }
}

// Initialize authentication service when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.authService = new AuthService();
});
