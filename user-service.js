// User Management Service for Daily Task Manager
// Handles user data, preferences, and secure storage operations

class UserService {
    constructor() {
        this.currentUser = null;
        this.userPreferences = {};
        this.userStats = {};
        this.init();
    }

    // Initialize user service
    init() {
        try {
            this.loadUserData();
            this.setupEventListeners();
            console.log('User service initialized successfully');
        } catch (error) {
            console.error('Failed to initialize user service:', error);
        }
    }

    // Create new user
    createUser(googleUserData) {
        try {
            const user = {
                id: googleUserData.id,
                email: googleUserData.email,
                name: googleUserData.name,
                firstName: googleUserData.firstName,
                lastName: googleUserData.lastName,
                picture: googleUserData.picture,
                emailVerified: googleUserData.emailVerified,
                createdAt: new Date().toISOString(),
                lastLogin: new Date().toISOString(),
                preferences: this.getDefaultPreferences(),
                stats: this.getDefaultStats(),
                isNewUser: true
            };

            // Save user to secure storage
            this.saveUser(user);
            this.currentUser = user;
            
            // Track user creation
            this.trackUserEvent('user_created', { userId: user.id });
            
            return user;
        } catch (error) {
            console.error('Error creating user:', error);
            throw error;
        }
    }

    // Update existing user
    updateUser(googleUserData) {
        try {
            const existingUser = this.getUserByEmail(googleUserData.email);
            if (!existingUser) {
                return this.createUser(googleUserData);
            }

            // Update user data
            const updatedUser = {
                ...existingUser,
                name: googleUserData.name,
                firstName: googleUserData.firstName,
                lastName: googleUserData.lastName,
                picture: googleUserData.picture,
                emailVerified: googleUserData.emailVerified,
                lastLogin: new Date().toISOString(),
                isNewUser: false
            };

            // Save updated user
            this.saveUser(updatedUser);
            this.currentUser = updatedUser;
            
            // Track user update
            this.trackUserEvent('user_updated', { userId: updatedUser.id });
            
            return updatedUser;
        } catch (error) {
            console.error('Error updating user:', error);
            throw error;
        }
    }

    // Get user by email
    getUserByEmail(email) {
        try {
            const users = this.getAllUsers();
            return users[email] || null;
        } catch (error) {
            console.error('Error getting user by email:', error);
            return null;
        }
    }

    // Get all users from storage
    getAllUsers() {
        try {
            const users = localStorage.getItem('daily_task_manager_users');
            return users ? JSON.parse(users) : {};
        } catch (error) {
            console.error('Error getting all users:', error);
            return {};
        }
    }

    // Save user to storage
    saveUser(user) {
        try {
            const users = this.getAllUsers();
            users[user.email] = user;
            localStorage.setItem('daily_task_manager_users', JSON.stringify(users));
            
            // Also save current user session
            sessionStorage.setItem('daily_task_manager_current_user', JSON.stringify(user));
            
            return true;
        } catch (error) {
            console.error('Error saving user:', error);
            return false;
        }
    }

    // Load user data
    loadUserData() {
        try {
            // Try to load from session storage first
            const sessionUser = sessionStorage.getItem('daily_task_manager_current_user');
            if (sessionUser) {
                const user = JSON.parse(sessionUser);
                if (user && user.email) {
                    // Verify user still exists in main storage
                    const storedUser = this.getUserByEmail(user.email);
                    if (storedUser) {
                        this.currentUser = storedUser;
                        this.userPreferences = storedUser.preferences || {};
                        this.userStats = storedUser.stats || {};
                        return storedUser;
                    }
                }
            }
            
            return null;
        } catch (error) {
            console.error('Error loading user data:', error);
            return null;
        }
    }

    // Clear user data
    clearUserData() {
        try {
            sessionStorage.removeItem('daily_task_manager_current_user');
            this.currentUser = null;
            this.userPreferences = {};
            this.userStats = {};
            return true;
        } catch (error) {
            console.error('Error clearing user data:', error);
            return false;
        }
    }

    // Get default user preferences
    getDefaultPreferences() {
        return {
            theme: 'dark',
            language: 'en',
            timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
            notifications: {
                enabled: true,
                sound: true,
                desktop: false,
                email: false
            },
            display: {
                showCompletedTasks: true,
                showPriorityColors: true,
                compactMode: false,
                autoRefresh: true
            },
            privacy: {
                shareAnalytics: true,
                shareUsageData: false,
                allowCookies: true
            },
            accessibility: {
                highContrast: false,
                largeText: false,
                reduceMotion: false
            }
        };
    }

    // Get default user stats
    getDefaultStats() {
        return {
            totalTasks: 0,
            completedTasks: 0,
            highPriorityTasks: 0,
            averageCompletionTime: 0,
            streakDays: 0,
            lastActive: new Date().toISOString(),
            totalLoginCount: 0,
            sessionCount: 0
        };
    }

    // Update user preferences
    updatePreferences(newPreferences) {
        try {
            if (!this.currentUser) {
                throw new Error('No user logged in');
            }

            // Merge new preferences with existing ones
            this.userPreferences = {
                ...this.userPreferences,
                ...newPreferences
            };

            // Update user object
            this.currentUser.preferences = this.userPreferences;
            
            // Save to storage
            this.saveUser(this.currentUser);
            
            // Apply preferences
            this.applyPreferences(this.userPreferences);
            
            // Track preference update
            this.trackUserEvent('preferences_updated', { 
                userId: this.currentUser.id,
                preferences: Object.keys(newPreferences)
            });
            
            return true;
        } catch (error) {
            console.error('Error updating preferences:', error);
            return false;
        }
    }

    // Update user stats
    updateStats(newStats) {
        try {
            if (!this.currentUser) {
                throw new Error('No user logged in');
            }

            // Merge new stats with existing ones
            this.userStats = {
                ...this.userStats,
                ...newStats,
                lastActive: new Date().toISOString()
            };

            // Update user object
            this.currentUser.stats = this.userStats;
            
            // Save to storage
            this.saveUser(this.currentUser);
            
            return true;
        } catch (error) {
            console.error('Error updating stats:', error);
            return false;
        }
    }

    // Apply user preferences
    applyPreferences(preferences) {
        try {
            // Apply theme
            if (preferences.theme) {
                this.applyTheme(preferences.theme);
            }
            
            // Apply accessibility settings
            if (preferences.accessibility) {
                this.applyAccessibilitySettings(preferences.accessibility);
            }
            
            // Apply display settings
            if (preferences.display) {
                this.applyDisplaySettings(preferences.display);
            }
            
            // Apply notification settings
            if (preferences.notifications) {
                this.applyNotificationSettings(preferences.notifications);
            }
            
        } catch (error) {
            console.error('Error applying preferences:', error);
        }
    }

    // Apply theme
    applyTheme(theme) {
        try {
            document.body.className = document.body.className.replace(/theme-\w+/g, '');
            document.body.classList.add(`theme-${theme}`);
            
            // Update theme toggle button
            const themeToggle = document.getElementById('theme-toggle');
            if (themeToggle) {
                const icon = themeToggle.querySelector('i');
                if (icon) {
                    icon.className = theme === 'light' ? 'fas fa-sun' : 'fas fa-moon';
                }
            }
        } catch (error) {
            console.error('Error applying theme:', error);
        }
    }

    // Apply accessibility settings
    applyAccessibilitySettings(settings) {
        try {
            if (settings.highContrast) {
                document.body.classList.add('high-contrast');
            } else {
                document.body.classList.remove('high-contrast');
            }
            
            if (settings.largeText) {
                document.body.classList.add('large-text');
            } else {
                document.body.classList.remove('large-text');
            }
            
            if (settings.reduceMotion) {
                document.body.classList.add('reduce-motion');
            } else {
                document.body.classList.remove('reduce-motion');
            }
        } catch (error) {
            console.error('Error applying accessibility settings:', error);
        }
    }

    // Apply display settings
    applyDisplaySettings(settings) {
        try {
            // Apply completed tasks visibility
            const completedTasks = document.querySelectorAll('.task-completed');
            completedTasks.forEach(task => {
                if (settings.showCompletedTasks) {
                    task.style.display = 'block';
                } else {
                    task.style.display = 'none';
                }
            });
            
            // Apply priority colors
            if (settings.showPriorityColors) {
                document.body.classList.add('show-priority-colors');
            } else {
                document.body.classList.remove('show-priority-colors');
            }
            
            // Apply compact mode
            if (settings.compactMode) {
                document.body.classList.add('compact-mode');
            } else {
                document.body.classList.remove('compact-mode');
            }
        } catch (error) {
            console.error('Error applying display settings:', error);
        }
    }

    // Apply notification settings
    applyNotificationSettings(settings) {
        try {
            // Request notification permission if enabled
            if (settings.enabled && settings.desktop && 'Notification' in window) {
                if (Notification.permission === 'default') {
                    Notification.requestPermission();
                }
            }
        } catch (error) {
            console.error('Error applying notification settings:', error);
        }
    }

    // Get user preferences
    getPreferences() {
        return this.userPreferences;
    }

    // Get user stats
    getStats() {
        return this.userStats;
    }

    // Get current user
    getCurrentUser() {
        return this.currentUser;
    }

    // Check if user is logged in
    isLoggedIn() {
        return !!this.currentUser;
    }

    // Track user events
    trackUserEvent(eventName, properties = {}) {
        try {
            if (!window.CONFIG?.ANALYTICS?.ENABLED) {
                return;
            }

            const event = {
                event: `user_${eventName}`,
                timestamp: new Date().toISOString(),
                userId: this.currentUser?.id,
                userEmail: this.currentUser?.email,
                properties: {
                    ...properties,
                    userAgent: navigator.userAgent,
                    screenSize: `${screen.width}x${screen.height}`,
                    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
                }
            };
            
            // Store analytics locally
            const analytics = JSON.parse(localStorage.getItem('daily_task_manager_analytics') || '[]');
            analytics.push(event);
            
            // Keep only last 100 events
            if (analytics.length > 100) {
                analytics.splice(0, analytics.length - 100);
            }
            
            localStorage.setItem('daily_task_manager_analytics', JSON.stringify(analytics));
            
        } catch (error) {
            console.error('Analytics tracking failed:', error);
        }
    }

    // Setup event listeners
    setupEventListeners() {
        // Listen for preference changes from UI
        document.addEventListener('preferenceChanged', (event) => {
            this.updatePreferences(event.detail);
        });
        
        // Listen for stats updates from task manager
        document.addEventListener('statsUpdated', (event) => {
            this.updateStats(event.detail);
        });
    }

    // Export user data (for GDPR compliance)
    exportUserData() {
        try {
            if (!this.currentUser) {
                throw new Error('No user logged in');
            }

            const exportData = {
                user: this.currentUser,
                tasks: this.getUserTasks(),
                analytics: this.getUserAnalytics(),
                exportDate: new Date().toISOString()
            };

            const dataStr = JSON.stringify(exportData, null, 2);
            const dataBlob = new Blob([dataStr], { type: 'application/json' });
            
            const link = document.createElement('a');
            link.href = URL.createObjectURL(dataBlob);
            link.download = `daily_task_manager_export_${this.currentUser.email}_${new Date().toISOString().split('T')[0]}.json`;
            link.click();
            
            return true;
        } catch (error) {
            console.error('Error exporting user data:', error);
            return false;
        }
    }

    // Delete user data (for GDPR compliance)
    deleteUserData() {
        try {
            if (!this.currentUser) {
                throw new Error('No user logged in');
            }

            const email = this.currentUser.email;
            
            // Remove user from storage
            const users = this.getAllUsers();
            delete users[email];
            localStorage.setItem('daily_task_manager_users', JSON.stringify(users));
            
            // Remove user-specific data
            localStorage.removeItem(`daily_task_manager_tasks_${email}`);
            localStorage.removeItem(`daily_task_manager_analytics_${email}`);
            
            // Clear current session
            this.clearUserData();
            
            // Track deletion
            this.trackUserEvent('user_data_deleted', { email });
            
            return true;
        } catch (error) {
            console.error('Error deleting user data:', error);
            return false;
        }
    }

    // Get user tasks
    getUserTasks() {
        try {
            if (!this.currentUser) {
                return [];
            }
            
            const tasks = localStorage.getItem(`daily_task_manager_tasks_${this.currentUser.email}`);
            return tasks ? JSON.parse(tasks) : [];
        } catch (error) {
            console.error('Error getting user tasks:', error);
            return [];
        }
    }

    // Get user analytics
    getUserAnalytics() {
        try {
            if (!this.currentUser) {
                return [];
            }
            
            const analytics = localStorage.getItem(`daily_task_manager_analytics_${this.currentUser.email}`);
            return analytics ? JSON.parse(analytics) : [];
        } catch (error) {
            console.error('Error getting user analytics:', error);
            return [];
        }
    }
}

// Initialize user service when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.userService = new UserService();
});
