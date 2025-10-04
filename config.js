// Configuration file for AI Personal Workflow Assistant
// Centralized configuration for all components

const CONFIG = {
    // OpenAI API Configuration
    openai: {
        apiKey: process.env.OPENAI_API_KEY || null,
        baseURL: 'https://api.openai.com/v1',
        defaultModel: 'gpt-3.5-turbo',
        maxTokens: 1000,
        temperature: 0.7,
        timeout: 30000
    },

    // AI Service Configuration
    ai: {
        cacheExpiry: 5 * 60 * 1000, // 5 minutes
        maxCacheSize: 100,
        retryAttempts: 3,
        retryDelay: 1000,
        features: {
            prioritization: true,
            naturalLanguageProcessing: true,
            dailyPlanning: true,
            weeklyPlanning: true,
            smartSuggestions: true,
            productivityInsights: true,
            dailyReflection: true
        }
    },

    // Task Manager Configuration
    taskManager: {
        maxTasks: {
            free: 50,
            pro: -1, // unlimited
            enterprise: -1
        },
        categories: ['Personal', 'Work', 'Shopping', 'Health', 'Learning', 'Other'],
        priorities: ['Low', 'Medium', 'High', 'Urgent'],
        autoSaveInterval: 5000, // 5 seconds
        cloudSyncInterval: 30000 // 30 seconds
    },

    // Analytics Configuration
    analytics: {
        chartColors: {
            primary: '#3B82F6',
            secondary: '#10B981',
            accent: '#F59E0B',
            danger: '#EF4444',
            purple: '#8B5CF6',
            pink: '#EC4899'
        },
        refreshInterval: 60000, // 1 minute
        dataRetentionDays: 90,
        exportFormats: ['json', 'csv', 'pdf']
    },

    // Monetization Configuration
    monetization: {
        plans: {
            free: {
                name: 'Free',
                price: 0,
                features: [
                    'Basic task management',
                    'Local storage',
                    'Basic analytics',
                    'Manual prioritization'
                ],
                limits: {
                    maxTasks: 50,
                    aiFeatures: false,
                    exportReports: false,
                    cloudSync: false
                }
            },
            pro: {
                name: 'Pro',
                price: 9.99,
                features: [
                    'Unlimited tasks',
                    'AI prioritization',
                    'Natural language processing',
                    'Daily & weekly planning',
                    'Smart suggestions',
                    'Productivity insights',
                    'Export reports',
                    'Cloud sync'
                ],
                limits: {
                    maxTasks: -1,
                    aiFeatures: true,
                    exportReports: true,
                    cloudSync: true
                }
            },
            enterprise: {
                name: 'Enterprise',
                price: 29.99,
                features: [
                    'All Pro features',
                    'Team collaboration',
                    'Advanced analytics',
                    'Custom integrations',
                    'Priority support',
                    'API access'
                ],
                limits: {
                    maxTasks: -1,
                    aiFeatures: true,
                    exportReports: true,
                    cloudSync: true,
                    teamFeatures: true,
                    apiAccess: true
                }
            }
        },
        trialDays: 7,
        usageTracking: {
            upgradePrompts: {
                taskThreshold: 30,
                aiFeatureThreshold: 5,
                reportThreshold: 3
            }
        }
    },

    // UI Configuration
    ui: {
        theme: 'dark',
        animations: {
            enabled: true,
            duration: 300
        },
        notifications: {
            duration: 4000,
            position: 'top-right'
        },
        charts: {
            responsive: true,
            maintainAspectRatio: false,
            animation: true
        }
    },

    // Storage Configuration
    storage: {
        localStorage: {
            enabled: true,
            prefix: 'ai_workflow_'
        },
        cloudSync: {
            enabled: false,
            provider: 'firebase', // or 'supabase', 'aws'
            config: {
                // Will be populated based on provider
            }
        }
    },

    // Security Configuration
    security: {
        apiKeyEncryption: true,
        dataValidation: true,
        rateLimiting: {
            enabled: true,
            maxRequests: 100,
            windowMs: 60000 // 1 minute
        }
    },

    // Performance Configuration
    performance: {
        lazyLoading: true,
        debounceDelay: 300,
        batchUpdates: true,
        cacheStrategy: 'lru'
    },

    // Development Configuration
    development: {
        debugMode: false,
        mockAI: false,
        logLevel: 'info',
        hotReload: true
    },

    // Feature Flags
    features: {
        aiPrioritization: true,
        naturalLanguageProcessing: true,
        dailyPlanning: true,
        weeklyPlanning: true,
        smartSuggestions: true,
        productivityInsights: true,
        dailyReflection: true,
        analyticsDashboard: true,
        exportReports: true,
        cloudSync: true,
        teamCollaboration: false,
        apiAccess: false
    },

    // Integration Configuration
    integrations: {
        googleCalendar: {
            enabled: false,
            clientId: null,
            apiKey: null
        },
        outlook: {
            enabled: false,
            clientId: null,
            apiKey: null
        },
        notion: {
            enabled: false,
            apiKey: null
        },
        slack: {
            enabled: false,
            botToken: null,
            webhookUrl: null
        },
        teams: {
            enabled: false,
            appId: null,
            webhookUrl: null
        }
    },

    // Notification Configuration
    notifications: {
        desktop: {
            enabled: true,
            permission: 'default'
        },
        email: {
            enabled: false,
            provider: 'smtp',
            config: {}
        },
        push: {
            enabled: false,
            serviceWorker: '/sw.js'
        }
    },

    // Export Configuration
    export: {
        formats: ['json', 'csv', 'pdf'],
        templates: {
            weeklyReport: 'templates/weekly-report.html',
            monthlyReport: 'templates/monthly-report.html'
        },
        compression: true
    }
};

// Environment-specific overrides
if (typeof window !== 'undefined') {
    // Browser environment
    CONFIG.openai.apiKey = window.OPENAI_API_KEY || CONFIG.openai.apiKey;
    CONFIG.development.debugMode = window.location.hostname === 'localhost';
} else if (typeof process !== 'undefined') {
    // Node.js environment
    CONFIG.openai.apiKey = process.env.OPENAI_API_KEY || CONFIG.openai.apiKey;
    CONFIG.development.debugMode = process.env.NODE_ENV === 'development';
}

// Utility functions
const ConfigUtils = {
    // Get configuration value with fallback
    get(path, defaultValue = null) {
        return path.split('.').reduce((obj, key) => obj?.[key], CONFIG) ?? defaultValue;
    },

    // Set configuration value
    set(path, value) {
        const keys = path.split('.');
        const lastKey = keys.pop();
        const target = keys.reduce((obj, key) => obj[key] = obj[key] || {}, CONFIG);
        target[lastKey] = value;
    },

    // Check if feature is enabled
    isFeatureEnabled(feature) {
        return CONFIG.features[feature] === true;
    },

    // Get plan limits
    getPlanLimits(plan) {
        return CONFIG.monetization.plans[plan]?.limits || CONFIG.monetization.plans.free.limits;
    },

    // Check if user has access to feature
    hasFeatureAccess(plan, feature) {
        const limits = this.getPlanLimits(plan);
        return limits[feature] === true;
    },

    // Get AI model configuration
    getAIModel(model = 'default') {
        const models = {
            default: CONFIG.openai.defaultModel,
            fast: 'gpt-3.5-turbo',
            accurate: 'gpt-4',
            cheap: 'gpt-3.5-turbo'
        };
        return models[model] || CONFIG.openai.defaultModel;
    },

    // Get chart configuration
    getChartConfig(type) {
        const configs = {
            line: {
                responsive: CONFIG.ui.charts.responsive,
                maintainAspectRatio: CONFIG.ui.charts.maintainAspectRatio,
                animation: CONFIG.ui.charts.animation
            },
            bar: {
                responsive: CONFIG.ui.charts.responsive,
                maintainAspectRatio: CONFIG.ui.charts.maintainAspectRatio,
                animation: CONFIG.ui.charts.animation
            },
            doughnut: {
                responsive: CONFIG.ui.charts.responsive,
                maintainAspectRatio: CONFIG.ui.charts.maintainAspectRatio,
                animation: CONFIG.ui.charts.animation
            },
            radar: {
                responsive: CONFIG.ui.charts.responsive,
                maintainAspectRatio: CONFIG.ui.charts.maintainAspectRatio,
                animation: CONFIG.ui.charts.animation
            }
        };
        return configs[type] || configs.line;
    },

    // Validate configuration
    validate() {
        const errors = [];

        // Check required API keys
        if (CONFIG.openai.apiKey && !CONFIG.openai.apiKey.startsWith('sk-')) {
            errors.push('Invalid OpenAI API key format');
        }

        // Check feature dependencies
        if (CONFIG.features.aiPrioritization && !CONFIG.openai.apiKey) {
            errors.push('AI prioritization requires OpenAI API key');
        }

        // Check plan configuration
        Object.values(CONFIG.monetization.plans).forEach(plan => {
            if (typeof plan.price !== 'number' || plan.price < 0) {
                errors.push(`Invalid price for plan: ${plan.name}`);
            }
        });

        return errors;
    },

    // Get environment info
    getEnvironment() {
        return {
            isDevelopment: CONFIG.development.debugMode,
            isProduction: !CONFIG.development.debugMode,
            isBrowser: typeof window !== 'undefined',
            isNode: typeof process !== 'undefined'
        };
    }
};

// Export configuration
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { CONFIG, ConfigUtils };
} else if (typeof window !== 'undefined') {
    window.CONFIG = CONFIG;
    window.ConfigUtils = ConfigUtils;
}