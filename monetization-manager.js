// Monetization Layer for AI Personal Workflow Assistant
// Handles subscription management, premium features, and payment integration

class MonetizationManager {
    constructor() {
        this.subscriptionPlans = {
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
                    maxTasks: -1, // unlimited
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
        };
        
        this.currentPlan = 'free';
        this.subscriptionStatus = 'inactive';
        this.trialEndDate = null;
        this.paymentMethod = null;
        
        this.init();
    }

    init() {
        this.loadSubscriptionData();
        this.setupPaymentUI();
        this.setupEventListeners();
        this.updateFeatureAccess();
    }

    // Load subscription data from localStorage
    loadSubscriptionData() {
        const savedPlan = localStorage.getItem('subscription_plan');
        const savedStatus = localStorage.getItem('subscription_status');
        const savedTrialEnd = localStorage.getItem('trial_end_date');
        
        if (savedPlan) this.currentPlan = savedPlan;
        if (savedStatus) this.subscriptionStatus = savedStatus;
        if (savedTrialEnd) this.trialEndDate = new Date(savedTrialEnd);
        
        this.checkTrialStatus();
    }

    // Save subscription data
    saveSubscriptionData() {
        localStorage.setItem('subscription_plan', this.currentPlan);
        localStorage.setItem('subscription_status', this.subscriptionStatus);
        if (this.trialEndDate) {
            localStorage.setItem('trial_end_date', this.trialEndDate.toISOString());
        }
    }

    // Check trial status
    checkTrialStatus() {
        if (this.trialEndDate && new Date() > this.trialEndDate) {
            if (this.subscriptionStatus === 'trial') {
                this.subscriptionStatus = 'expired';
                this.currentPlan = 'free';
                this.saveSubscriptionData();
                this.showTrialExpiredNotification();
            }
        }
    }

    // Setup payment UI
    setupPaymentUI() {
        this.addSubscriptionUI();
        this.addPaymentModal();
        this.addUpgradePrompts();
    }

    // Add subscription UI to the main interface
    addSubscriptionUI() {
        const header = document.querySelector('header .container');
        if (!header) return;

        const subscriptionUI = document.createElement('div');
        subscriptionUI.className = 'subscription-ui flex items-center space-x-4';
        subscriptionUI.innerHTML = `
            <div class="subscription-status flex items-center space-x-2">
                <span class="subscription-badge px-3 py-1 rounded-full text-sm font-medium ${this.getSubscriptionBadgeClass()}">
                    ${this.getSubscriptionBadgeText()}
                </span>
                ${this.currentPlan !== 'pro' && this.currentPlan !== 'enterprise' ? `
                    <button onclick="monetizationManager.showUpgradeModal()" 
                            class="upgrade-btn px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-105">
                        <i class="fas fa-crown mr-2"></i>
                        Upgrade to Pro
                    </button>
                ` : ''}
            </div>
        `;

        header.appendChild(subscriptionUI);
    }

    // Get subscription badge class
    getSubscriptionBadgeClass() {
        switch (this.currentPlan) {
            case 'pro': return 'bg-gradient-to-r from-blue-600 to-blue-700 text-white';
            case 'enterprise': return 'bg-gradient-to-r from-purple-600 to-purple-700 text-white';
            case 'trial': return 'bg-gradient-to-r from-green-600 to-green-700 text-white';
            default: return 'bg-gray-600 text-gray-200';
        }
    }

    // Get subscription badge text
    getSubscriptionBadgeText() {
        switch (this.currentPlan) {
            case 'pro': return 'Pro Plan';
            case 'enterprise': return 'Enterprise';
            case 'trial': return 'Free Trial';
            default: return 'Free Plan';
        }
    }

    // Add payment modal
    addPaymentModal() {
        const modal = document.createElement('div');
        modal.id = 'payment-modal';
        modal.className = 'fixed inset-0 bg-black bg-opacity-50 hidden z-50 flex items-center justify-center';
        modal.innerHTML = `
            <div class="bg-gray-800 rounded-lg p-8 max-w-md w-full mx-4">
                <div class="flex items-center justify-between mb-6">
                    <h2 class="text-2xl font-bold text-white">Upgrade Your Plan</h2>
                    <button onclick="monetizationManager.hideUpgradeModal()" 
                            class="text-gray-400 hover:text-white">
                        <i class="fas fa-times text-xl"></i>
                    </button>
                </div>

                <div class="space-y-4">
                    ${Object.entries(this.subscriptionPlans).map(([key, plan]) => `
                        <div class="plan-card border-2 rounded-lg p-4 cursor-pointer transition-all duration-300 ${this.currentPlan === key ? 'border-blue-500 bg-blue-900/20' : 'border-gray-600 hover:border-gray-500'}" 
                             onclick="monetizationManager.selectPlan('${key}')">
                            <div class="flex items-center justify-between mb-2">
                                <h3 class="text-lg font-semibold text-white">${plan.name}</h3>
                                <span class="text-2xl font-bold text-blue-400">$${plan.price}/mo</span>
                            </div>
                            <ul class="text-sm text-gray-300 space-y-1">
                                ${plan.features.map(feature => `<li>• ${feature}</li>`).join('')}
                            </ul>
                            ${this.currentPlan === key ? '<div class="text-blue-400 text-sm mt-2"><i class="fas fa-check-circle mr-1"></i>Current Plan</div>' : ''}
                        </div>
                    `).join('')}
                </div>

                <div class="mt-6">
                    <button onclick="monetizationManager.processPayment()" 
                            class="w-full px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-105">
                        <i class="fas fa-credit-card mr-2"></i>
                        Start Subscription
                    </button>
                </div>

                <div class="mt-4 text-center">
                    <button onclick="monetizationManager.startFreeTrial()" 
                            class="text-blue-400 hover:text-blue-300 text-sm">
                        Start 7-day free trial
                    </button>
                </div>
            </div>
        `;

        document.body.appendChild(modal);
    }

    // Add upgrade prompts
    addUpgradePrompts() {
        this.addFeatureLimitPrompts();
        this.addUsagePrompts();
    }

    // Add feature limit prompts
    addFeatureLimitPrompts() {
        // This will be called when users hit limits
        this.featureLimitPrompts = {
            maxTasks: () => this.showUpgradePrompt('You\'ve reached the free plan limit of 50 tasks. Upgrade to Pro for unlimited tasks!'),
            aiFeatures: () => this.showUpgradePrompt('AI features are available with Pro subscription. Upgrade now to unlock intelligent task management!'),
            exportReports: () => this.showUpgradePrompt('Export reports are a Pro feature. Upgrade to access detailed analytics and reports!'),
            cloudSync: () => this.showUpgradePrompt('Cloud sync is available with Pro subscription. Keep your tasks synchronized across devices!')
        };
    }

    // Add usage prompts
    addUsagePrompts() {
        // Show upgrade prompts based on usage patterns
        this.setupUsageTracking();
    }

    // Setup usage tracking
    setupUsageTracking() {
        // Track feature usage to show targeted upgrade prompts
        this.usageStats = {
            tasksCreated: 0,
            aiFeaturesUsed: 0,
            reportsExported: 0,
            lastUpgradePrompt: null
        };

        this.loadUsageStats();
        this.setupUsagePrompts();
    }

    // Load usage stats
    loadUsageStats() {
        const saved = localStorage.getItem('usage_stats');
        if (saved) {
            this.usageStats = { ...this.usageStats, ...JSON.parse(saved) };
        }
    }

    // Save usage stats
    saveUsageStats() {
        localStorage.setItem('usage_stats', JSON.stringify(this.usageStats));
    }

    // Setup usage prompts
    setupUsagePrompts() {
        // Show upgrade prompt after 30 tasks created
        if (this.usageStats.tasksCreated >= 30 && this.currentPlan === 'free') {
            this.showUsageBasedUpgradePrompt();
        }
    }

    // Show upgrade prompt
    showUpgradePrompt(message) {
        const prompt = document.createElement('div');
        prompt.className = 'upgrade-prompt fixed top-4 right-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white p-4 rounded-lg shadow-lg z-50 max-w-sm';
        prompt.innerHTML = `
            <div class="flex items-start space-x-3">
                <i class="fas fa-crown text-xl mt-1"></i>
                <div class="flex-1">
                    <h4 class="font-semibold mb-2">Upgrade to Pro</h4>
                    <p class="text-sm mb-3">${message}</p>
                    <div class="flex space-x-2">
                        <button onclick="monetizationManager.showUpgradeModal(); this.parentElement.parentElement.parentElement.remove()" 
                                class="px-3 py-1 bg-white text-purple-600 rounded text-sm font-medium hover:bg-gray-100 transition">
                            Upgrade Now
                        </button>
                        <button onclick="this.parentElement.parentElement.parentElement.remove()" 
                                class="px-3 py-1 bg-white/20 text-white rounded text-sm hover:bg-white/30 transition">
                            Later
                        </button>
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(prompt);

        // Auto-remove after 10 seconds
        setTimeout(() => {
            if (prompt.parentElement) {
                prompt.remove();
            }
        }, 10000);
    }

    // Show usage-based upgrade prompt
    showUsageBasedUpgradePrompt() {
        const lastPrompt = this.usageStats.lastUpgradePrompt;
        const now = new Date();
        
        // Only show once per day
        if (lastPrompt && (now - new Date(lastPrompt)) < 24 * 60 * 60 * 1000) {
            return;
        }

        this.showUpgradePrompt('You\'re a power user! Unlock unlimited tasks and AI features with Pro.');
        this.usageStats.lastUpgradePrompt = now.toISOString();
        this.saveUsageStats();
    }

    // Show upgrade modal
    showUpgradeModal() {
        const modal = document.getElementById('payment-modal');
        if (modal) {
            modal.classList.remove('hidden');
        }
    }

    // Hide upgrade modal
    hideUpgradeModal() {
        const modal = document.getElementById('payment-modal');
        if (modal) {
            modal.classList.add('hidden');
        }
    }

    // Select plan
    selectPlan(planKey) {
        // Update UI to show selected plan
        document.querySelectorAll('.plan-card').forEach(card => {
            card.classList.remove('border-blue-500', 'bg-blue-900/20');
            card.classList.add('border-gray-600');
        });

        const selectedCard = document.querySelector(`[onclick="monetizationManager.selectPlan('${planKey}')"]`);
        if (selectedCard) {
            selectedCard.classList.remove('border-gray-600');
            selectedCard.classList.add('border-blue-500', 'bg-blue-900/20');
        }

        this.selectedPlan = planKey;
    }

    // Process payment
    async processPayment() {
        if (!this.selectedPlan) {
            this.showMessage('Please select a plan first', 'error');
            return;
        }

        try {
            this.showMessage('Processing payment...', 'info');
            
            // Simulate payment processing
            await this.simulatePayment();
            
            // Update subscription
            this.currentPlan = this.selectedPlan;
            this.subscriptionStatus = 'active';
            this.saveSubscriptionData();
            
            // Update AI service subscription status
            if (window.aiService) {
                window.aiService.toggleSubscription();
            }
            
            // Update feature access
            this.updateFeatureAccess();
            
            // Hide modal
            this.hideUpgradeModal();
            
            // Show success message
            this.showMessage('Subscription activated! Welcome to Pro! 🎉', 'success');
            
            // Refresh UI
            this.refreshSubscriptionUI();
            
        } catch (error) {
            console.error('Payment processing error:', error);
            this.showMessage('Payment failed. Please try again.', 'error');
        }
    }

    // Simulate payment processing
    async simulatePayment() {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // Simulate 90% success rate
                if (Math.random() > 0.1) {
                    resolve();
                } else {
                    reject(new Error('Payment failed'));
                }
            }, 2000);
        });
    }

    // Start free trial
    async startFreeTrial() {
        try {
            this.showMessage('Starting free trial...', 'info');
            
            // Set trial period
            this.trialEndDate = new Date();
            this.trialEndDate.setDate(this.trialEndDate.getDate() + 7);
            
            this.currentPlan = 'pro';
            this.subscriptionStatus = 'trial';
            this.saveSubscriptionData();
            
            // Update AI service
            if (window.aiService) {
                window.aiService.toggleSubscription();
            }
            
            // Update feature access
            this.updateFeatureAccess();
            
            // Hide modal
            this.hideUpgradeModal();
            
            // Show success message
            this.showMessage('Free trial started! Enjoy Pro features for 7 days! 🚀', 'success');
            
            // Refresh UI
            this.refreshSubscriptionUI();
            
        } catch (error) {
            console.error('Trial start error:', error);
            this.showMessage('Failed to start trial. Please try again.', 'error');
        }
    }

    // Update feature access
    updateFeatureAccess() {
        const plan = this.subscriptionPlans[this.currentPlan];
        const limits = plan.limits;
        
        // Update AI service availability
        if (window.aiService) {
            window.aiService.isSubscribed = limits.aiFeatures;
        }
        
        // Update task manager limits
        if (window.aiWorkflowAssistant) {
            window.aiWorkflowAssistant.maxTasks = limits.maxTasks;
            window.aiWorkflowAssistant.aiFeaturesEnabled = limits.aiFeatures;
        }
        
        // Update UI based on limits
        this.updateUIBasedOnLimits(limits);
    }

    // Update UI based on limits
    updateUIBasedOnLimits(limits) {
        // Enable/disable AI features
        const aiButtons = document.querySelectorAll('[onclick*="aiWorkflowAssistant"]');
        aiButtons.forEach(button => {
            if (!limits.aiFeatures) {
                button.disabled = true;
                button.classList.add('opacity-50', 'cursor-not-allowed');
            } else {
                button.disabled = false;
                button.classList.remove('opacity-50', 'cursor-not-allowed');
            }
        });
        
        // Show/hide export features
        const exportButtons = document.querySelectorAll('[onclick*="export"]');
        exportButtons.forEach(button => {
            if (!limits.exportReports) {
                button.style.display = 'none';
            } else {
                button.style.display = 'block';
            }
        });
    }

    // Check feature access
    checkFeatureAccess(feature) {
        const plan = this.subscriptionPlans[this.currentPlan];
        return plan.limits[feature] || false;
    }

    // Track feature usage
    trackFeatureUsage(feature) {
        if (feature === 'tasksCreated') {
            this.usageStats.tasksCreated++;
        } else if (feature === 'aiFeaturesUsed') {
            this.usageStats.aiFeaturesUsed++;
        } else if (feature === 'reportsExported') {
            this.usageStats.reportsExported++;
        }
        
        this.saveUsageStats();
        
        // Check if user hit limits
        this.checkLimits(feature);
    }

    // Check limits
    checkLimits(feature) {
        const plan = this.subscriptionPlans[this.currentPlan];
        const limits = plan.limits;
        
        if (feature === 'tasksCreated' && limits.maxTasks > 0) {
            const currentTasks = window.aiWorkflowAssistant ? window.aiWorkflowAssistant.getAllTasks().length : 0;
            if (currentTasks >= limits.maxTasks) {
                this.featureLimitPrompts.maxTasks();
            }
        }
    }

    // Refresh subscription UI
    refreshSubscriptionUI() {
        // Remove existing subscription UI
        const existingUI = document.querySelector('.subscription-ui');
        if (existingUI) {
            existingUI.remove();
        }
        
        // Add updated subscription UI
        this.addSubscriptionUI();
    }

    // Show trial expired notification
    showTrialExpiredNotification() {
        const notification = document.createElement('div');
        notification.className = 'trial-expired-notification fixed top-4 left-4 bg-red-600 text-white p-4 rounded-lg shadow-lg z-50 max-w-sm';
        notification.innerHTML = `
            <div class="flex items-start space-x-3">
                <i class="fas fa-exclamation-triangle text-xl mt-1"></i>
                <div class="flex-1">
                    <h4 class="font-semibold mb-2">Trial Expired</h4>
                    <p class="text-sm mb-3">Your free trial has ended. Upgrade to continue using Pro features.</p>
                    <div class="flex space-x-2">
                        <button onclick="monetizationManager.showUpgradeModal(); this.parentElement.parentElement.parentElement.remove()" 
                                class="px-3 py-1 bg-white text-red-600 rounded text-sm font-medium hover:bg-gray-100 transition">
                            Upgrade Now
                        </button>
                        <button onclick="this.parentElement.parentElement.parentElement.remove()" 
                                class="px-3 py-1 bg-white/20 text-white rounded text-sm hover:bg-white/30 transition">
                            Continue Free
                        </button>
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(notification);
    }

    // Setup event listeners
    setupEventListeners() {
        // Listen for task creation to track usage
        if (window.aiWorkflowAssistant) {
            const originalAddTask = window.aiWorkflowAssistant.addTask.bind(window.aiWorkflowAssistant);
            window.aiWorkflowAssistant.addTask = (...args) => {
                const result = originalAddTask(...args);
                this.trackFeatureUsage('tasksCreated');
                return result;
            };
        }
    }

    // Show message
    showMessage(message, type = 'info') {
        const messageElement = document.createElement('div');
        messageElement.className = `monetization-message fixed top-4 right-4 px-6 py-3 rounded-md shadow-lg z-50 ${
            type === 'success' ? 'bg-green-600 text-white' :
            type === 'error' ? 'bg-red-600 text-white' :
            type === 'warning' ? 'bg-yellow-600 text-white' :
            'bg-blue-600 text-white'
        }`;
        
        messageElement.innerHTML = `
            <div class="flex items-center">
                <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-triangle' : type === 'warning' ? 'exclamation-triangle' : 'info-circle'} mr-2"></i>
                <span>${message}</span>
            </div>
        `;
        
        document.body.appendChild(messageElement);
        
        setTimeout(() => {
            messageElement.remove();
        }, 4000);
    }

    // Get subscription info
    getSubscriptionInfo() {
        return {
            currentPlan: this.currentPlan,
            subscriptionStatus: this.subscriptionStatus,
            trialEndDate: this.trialEndDate,
            planDetails: this.subscriptionPlans[this.currentPlan]
        };
    }

    // Cancel subscription
    cancelSubscription() {
        this.currentPlan = 'free';
        this.subscriptionStatus = 'cancelled';
        this.saveSubscriptionData();
        
        if (window.aiService) {
            window.aiService.toggleSubscription();
        }
        
        this.updateFeatureAccess();
        this.refreshSubscriptionUI();
        this.showMessage('Subscription cancelled. You can resubscribe anytime.', 'info');
    }
}

// Initialize Monetization Manager
document.addEventListener('DOMContentLoaded', () => {
    window.monetizationManager = new MonetizationManager();
});
