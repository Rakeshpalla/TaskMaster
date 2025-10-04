// Integration Script for AI Personal Workflow Assistant
// This script initializes all components and provides setup guidance

class AIWorkflowIntegration {
    constructor() {
        this.components = {
            aiService: null,
            taskManager: null,
            analyticsDashboard: null,
            monetizationManager: null
        };
        
        this.initializationSteps = [
            'Loading configuration...',
            'Initializing AI service...',
            'Setting up task manager...',
            'Configuring analytics dashboard...',
            'Setting up monetization...',
            'Finalizing integration...'
        ];
        
        this.currentStep = 0;
        this.init();
    }

    async init() {
        try {
            this.showInitializationProgress();
            await this.initializeComponents();
            this.setupEventListeners();
            this.showWelcomeMessage();
            
        } catch (error) {
            console.error('Integration initialization failed:', error);
            this.showErrorMessage(error);
        }
    }

    // Show initialization progress
    showInitializationProgress() {
        const progressContainer = document.createElement('div');
        progressContainer.id = 'initialization-progress';
        progressContainer.className = 'fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50';
        progressContainer.innerHTML = `
            <div class="bg-gray-800 rounded-lg p-8 max-w-md w-full mx-4">
                <div class="text-center mb-6">
                    <div class="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-500 mx-auto mb-4"></div>
                    <h2 class="text-2xl font-bold text-white mb-2">AI Workflow Assistant</h2>
                    <p class="text-gray-400">Initializing intelligent task management...</p>
                </div>
                
                <div class="space-y-3">
                    ${this.initializationSteps.map((step, index) => `
                        <div class="initialization-step flex items-center space-x-3 ${index === 0 ? 'text-blue-400' : 'text-gray-500'}" data-step="${index}">
                            <div class="step-indicator w-6 h-6 rounded-full border-2 border-gray-600 flex items-center justify-center">
                                <i class="fas fa-check text-xs ${index === 0 ? 'block' : 'hidden'}"></i>
                            </div>
                            <span class="text-sm">${step}</span>
                        </div>
                    `).join('')}
                </div>
                
                <div class="mt-6">
                    <div class="w-full bg-gray-700 rounded-full h-2">
                        <div id="progress-bar" class="bg-blue-600 h-2 rounded-full transition-all duration-500" style="width: 0%"></div>
                    </div>
                    <p class="text-center text-sm text-gray-400 mt-2">
                        <span id="progress-text">0%</span> Complete
                    </p>
                </div>
            </div>
        `;

        document.body.appendChild(progressContainer);
    }

    // Update progress
    updateProgress(step, message = null) {
        const progressBar = document.getElementById('progress-bar');
        const progressText = document.getElementById('progress-text');
        const stepElements = document.querySelectorAll('.initialization-step');
        
        // Update progress bar
        const percentage = ((step + 1) / this.initializationSteps.length) * 100;
        progressBar.style.width = `${percentage}%`;
        progressText.textContent = `${Math.round(percentage)}% Complete`;
        
        // Update step indicators
        stepElements.forEach((element, index) => {
            const indicator = element.querySelector('.step-indicator');
            const icon = element.querySelector('.fas');
            
            if (index <= step) {
                element.className = 'initialization-step flex items-center space-x-3 text-blue-400';
                indicator.className = 'step-indicator w-6 h-6 rounded-full border-2 border-blue-500 bg-blue-500 flex items-center justify-center';
                icon.className = 'fas fa-check text-xs text-white';
            } else {
                element.className = 'initialization-step flex items-center space-x-3 text-gray-500';
                indicator.className = 'step-indicator w-6 h-6 rounded-full border-2 border-gray-600 flex items-center justify-center';
                icon.className = 'fas fa-check text-xs hidden';
            }
        });
        
        // Update step text if message provided
        if (message && stepElements[step]) {
            stepElements[step].querySelector('span').textContent = message;
        }
    }

    // Initialize all components
    async initializeComponents() {
        // Step 1: Load configuration
        this.updateProgress(0, 'Loading configuration...');
        await this.loadConfiguration();
        
        // Step 2: Initialize AI service
        this.updateProgress(1, 'Initializing AI service...');
        await this.initializeAIService();
        
        // Step 3: Setup task manager
        this.updateProgress(2, 'Setting up task manager...');
        await this.initializeTaskManager();
        
        // Step 4: Configure analytics dashboard
        this.updateProgress(3, 'Configuring analytics dashboard...');
        await this.initializeAnalyticsDashboard();
        
        // Step 5: Setup monetization
        this.updateProgress(4, 'Setting up monetization...');
        await this.initializeMonetizationManager();
        
        // Step 6: Finalize integration
        this.updateProgress(5, 'Finalizing integration...');
        await this.finalizeIntegration();
    }

    // Load configuration
    async loadConfiguration() {
        return new Promise((resolve) => {
            // Configuration is loaded via script tag
            setTimeout(resolve, 500);
        });
    }

    // Initialize AI service
    async initializeAIService() {
        return new Promise((resolve) => {
            if (window.AIService) {
                this.components.aiService = new AIService();
            }
            setTimeout(resolve, 800);
        });
    }

    // Initialize task manager
    async initializeTaskManager() {
        return new Promise((resolve) => {
            if (window.AIPersonalWorkflowAssistant) {
                this.components.taskManager = new AIPersonalWorkflowAssistant();
            }
            setTimeout(resolve, 1000);
        });
    }

    // Initialize analytics dashboard
    async initializeAnalyticsDashboard() {
        return new Promise((resolve) => {
            if (window.AnalyticsDashboard && this.components.taskManager) {
                this.components.analyticsDashboard = new AnalyticsDashboard(this.components.taskManager);
            }
            setTimeout(resolve, 800);
        });
    }

    // Initialize monetization manager
    async initializeMonetizationManager() {
        return new Promise((resolve) => {
            if (window.MonetizationManager) {
                this.components.monetizationManager = new MonetizationManager();
            }
            setTimeout(resolve, 600);
        });
    }

    // Finalize integration
    async finalizeIntegration() {
        return new Promise((resolve) => {
            // Connect components
            this.connectComponents();
            
            // Setup global error handling
            this.setupErrorHandling();
            
            // Setup performance monitoring
            this.setupPerformanceMonitoring();
            
            setTimeout(resolve, 500);
        });
    }

    // Connect components
    connectComponents() {
        // Connect AI service to task manager
        if (this.components.aiService && this.components.taskManager) {
            this.components.taskManager.aiService = this.components.aiService;
        }
        
        // Connect monetization to AI service
        if (this.components.monetizationManager && this.components.aiService) {
            this.components.monetizationManager.aiService = this.components.aiService;
        }
        
        // Setup cross-component communication
        this.setupComponentCommunication();
    }

    // Setup component communication
    setupComponentCommunication() {
        // Custom event system for component communication
        window.addEventListener('taskCreated', (event) => {
            if (this.components.analyticsDashboard) {
                this.components.analyticsDashboard.refreshCharts();
            }
            if (this.components.monetizationManager) {
                this.components.monetizationManager.trackFeatureUsage('tasksCreated');
            }
        });
        
        window.addEventListener('aiFeatureUsed', (event) => {
            if (this.components.monetizationManager) {
                this.components.monetizationManager.trackFeatureUsage('aiFeaturesUsed');
            }
        });
        
        window.addEventListener('reportExported', (event) => {
            if (this.components.monetizationManager) {
                this.components.monetizationManager.trackFeatureUsage('reportsExported');
            }
        });
    }

    // Setup event listeners
    setupEventListeners() {
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey || e.metaKey) {
                switch (e.key) {
                    case 'n':
                        e.preventDefault();
                        this.focusTaskInput();
                        break;
                    case 'k':
                        e.preventDefault();
                        this.showQuickActions();
                        break;
                    case 'a':
                        e.preventDefault();
                        this.showAnalytics();
                        break;
                }
            }
        });
        
        // Window events
        window.addEventListener('beforeunload', () => {
            this.saveApplicationState();
        });
        
        window.addEventListener('online', () => {
            this.handleConnectionChange(true);
        });
        
        window.addEventListener('offline', () => {
            this.handleConnectionChange(false);
        });
    }

    // Setup error handling
    setupErrorHandling() {
        window.addEventListener('error', (event) => {
            console.error('Application error:', event.error);
            this.logError(event.error);
        });
        
        window.addEventListener('unhandledrejection', (event) => {
            console.error('Unhandled promise rejection:', event.reason);
            this.logError(event.reason);
        });
    }

    // Setup performance monitoring
    setupPerformanceMonitoring() {
        // Monitor performance metrics
        if ('performance' in window) {
            window.addEventListener('load', () => {
                setTimeout(() => {
                    const perfData = performance.getEntriesByType('navigation')[0];
                    console.log('Page load time:', perfData.loadEventEnd - perfData.loadEventStart);
                }, 1000);
            });
        }
    }

    // Show welcome message
    showWelcomeMessage() {
        setTimeout(() => {
            const progressContainer = document.getElementById('initialization-progress');
            if (progressContainer) {
                progressContainer.remove();
            }
            
            this.showWelcomeModal();
        }, 1000);
    }

    // Show welcome modal
    showWelcomeModal() {
        const modal = document.createElement('div');
        modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
        modal.innerHTML = `
            <div class="bg-gray-800 rounded-lg p-8 max-w-lg w-full mx-4">
                <div class="text-center mb-6">
                    <div class="text-6xl mb-4">🚀</div>
                    <h2 class="text-2xl font-bold text-white mb-2">Welcome to AI Workflow Assistant!</h2>
                    <p class="text-gray-400">Your intelligent productivity companion is ready to help you achieve more.</p>
                </div>
                
                <div class="space-y-4 mb-6">
                    <div class="flex items-center space-x-3">
                        <i class="fas fa-robot text-blue-400 text-xl"></i>
                        <div>
                            <h3 class="text-white font-semibold">AI-Powered Features</h3>
                            <p class="text-gray-400 text-sm">Natural language processing, smart prioritization, and intelligent planning</p>
                        </div>
                    </div>
                    
                    <div class="flex items-center space-x-3">
                        <i class="fas fa-chart-bar text-green-400 text-xl"></i>
                        <div>
                            <h3 class="text-white font-semibold">Analytics Dashboard</h3>
                            <p class="text-gray-400 text-sm">Comprehensive insights into your productivity patterns</p>
                        </div>
                    </div>
                    
                    <div class="flex items-center space-x-3">
                        <i class="fas fa-crown text-purple-400 text-xl"></i>
                        <div>
                            <h3 class="text-white font-semibold">Pro Features</h3>
                            <p class="text-gray-400 text-sm">Start with a 7-day free trial of all premium features</p>
                        </div>
                    </div>
                </div>
                
                <div class="flex space-x-3">
                    <button onclick="aiWorkflowIntegration.startTutorial()" 
                            class="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                        <i class="fas fa-play mr-2"></i>
                        Start Tutorial
                    </button>
                    <button onclick="aiWorkflowIntegration.skipTutorial()" 
                            class="flex-1 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition">
                        Skip Tutorial
                    </button>
                </div>
                
                <div class="text-center mt-4">
                    <button onclick="aiWorkflowIntegration.showQuickSetup()" 
                            class="text-blue-400 hover:text-blue-300 text-sm">
                        <i class="fas fa-cog mr-1"></i>
                        Quick Setup Guide
                    </button>
                </div>
            </div>
        `;

        document.body.appendChild(modal);
    }

    // Start tutorial
    startTutorial() {
        this.hideWelcomeModal();
        this.showTutorial();
    }

    // Skip tutorial
    skipTutorial() {
        this.hideWelcomeModal();
        this.showQuickTips();
    }

    // Show quick setup
    showQuickSetup() {
        this.hideWelcomeModal();
        this.showSetupGuide();
    }

    // Hide welcome modal
    hideWelcomeModal() {
        const modal = document.querySelector('.fixed.inset-0.bg-black.bg-opacity-50');
        if (modal) {
            modal.remove();
        }
    }

    // Show tutorial
    showTutorial() {
        const steps = [
            {
                title: 'Create Your First AI Task',
                content: 'Try typing: "Remind me to call mom this weekend"',
                target: '#natural-language-input',
                action: 'focus'
            },
            {
                title: 'AI Prioritization',
                content: 'Click "AI Prioritize Tasks" to automatically organize your tasks',
                target: '[onclick*="prioritizeTasksWithAI"]',
                action: 'highlight'
            },
            {
                title: 'Daily Planning',
                content: 'Generate your daily plan with AI-powered focus tasks',
                target: '[onclick*="generateDailyPlan"]',
                action: 'highlight'
            },
            {
                title: 'Analytics Dashboard',
                content: 'View your productivity insights and trends',
                target: '#analytics-dashboard',
                action: 'scroll'
            }
        ];
        
        this.runTutorial(steps);
    }

    // Show quick tips
    showQuickTips() {
        const tips = [
            '💡 Use natural language to create tasks: "Schedule dentist appointment next Tuesday"',
            '🎯 Click "AI Prioritize Tasks" to automatically organize your workload',
            '📊 Check the Analytics Dashboard for productivity insights',
            '🚀 Start with the 7-day free trial to unlock all AI features',
            '⌨️ Use Ctrl+N to quickly add a new task',
            '📈 Export weekly reports to track your progress'
        ];
        
        this.showTipsModal(tips);
    }

    // Show setup guide
    showSetupGuide() {
        const guide = document.createElement('div');
        guide.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
        guide.innerHTML = `
            <div class="bg-gray-800 rounded-lg p-8 max-w-2xl w-full mx-4 max-h-96 overflow-y-auto">
                <div class="flex items-center justify-between mb-6">
                    <h2 class="text-2xl font-bold text-white">Quick Setup Guide</h2>
                    <button onclick="this.parentElement.parentElement.parentElement.remove()" 
                            class="text-gray-400 hover:text-white">
                        <i class="fas fa-times text-xl"></i>
                    </button>
                </div>
                
                <div class="space-y-6">
                    <div>
                        <h3 class="text-lg font-semibold text-white mb-3">1. Enable AI Features</h3>
                        <div class="bg-gray-700 rounded p-4">
                            <p class="text-gray-300 mb-2">To unlock AI-powered features:</p>
                            <ol class="list-decimal list-inside text-gray-300 space-y-1">
                                <li>Click "Enable" in the AI status section</li>
                                <li>Enter your OpenAI API key</li>
                                <li>Start with the 7-day free trial</li>
                            </ol>
                        </div>
                    </div>
                    
                    <div>
                        <h3 class="text-lg font-semibold text-white mb-3">2. Get OpenAI API Key</h3>
                        <div class="bg-gray-700 rounded p-4">
                            <p class="text-gray-300 mb-2">If you don't have an API key:</p>
                            <ol class="list-decimal list-inside text-gray-300 space-y-1">
                                <li>Visit <a href="https://platform.openai.com/" target="_blank" class="text-blue-400 hover:text-blue-300">OpenAI Platform</a></li>
                                <li>Create an account and add credits ($5 minimum)</li>
                                <li>Generate a new API key</li>
                                <li>Copy and paste it into the app</li>
                            </ol>
                        </div>
                    </div>
                    
                    <div>
                        <h3 class="text-lg font-semibold text-white mb-3">3. Start Using AI Features</h3>
                        <div class="bg-gray-700 rounded p-4">
                            <p class="text-gray-300 mb-2">Try these AI-powered features:</p>
                            <ul class="list-disc list-inside text-gray-300 space-y-1">
                                <li>Natural language task creation</li>
                                <li>AI task prioritization</li>
                                <li>Daily and weekly planning</li>
                                <li>Smart task suggestions</li>
                                <li>Productivity insights</li>
                            </ul>
                        </div>
                    </div>
                </div>
                
                <div class="mt-6 text-center">
                    <button onclick="this.parentElement.parentElement.remove()" 
                            class="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                        Got it!
                    </button>
                </div>
            </div>
        `;

        document.body.appendChild(guide);
    }

    // Show tips modal
    showTipsModal(tips) {
        const modal = document.createElement('div');
        modal.className = 'fixed top-4 right-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 rounded-lg shadow-lg z-50 max-w-sm';
        modal.innerHTML = `
            <div class="flex items-start space-x-3">
                <i class="fas fa-lightbulb text-xl mt-1"></i>
                <div class="flex-1">
                    <h4 class="font-semibold mb-2">Quick Tips</h4>
                    <div class="space-y-2 text-sm">
                        ${tips.map(tip => `<div>${tip}</div>`).join('')}
                    </div>
                    <button onclick="this.parentElement.parentElement.remove()" 
                            class="mt-3 px-3 py-1 bg-white/20 rounded text-sm hover:bg-white/30 transition">
                        Dismiss
                    </button>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        // Auto-remove after 15 seconds
        setTimeout(() => {
            if (modal.parentElement) {
                modal.remove();
            }
        }, 15000);
    }

    // Utility methods
    focusTaskInput() {
        const input = document.getElementById('natural-language-input');
        if (input) {
            input.focus();
        }
    }

    showQuickActions() {
        // Show quick actions menu
        console.log('Quick actions menu');
    }

    showAnalytics() {
        // Scroll to analytics dashboard
        const dashboard = document.getElementById('analytics-dashboard');
        if (dashboard) {
            dashboard.scrollIntoView({ behavior: 'smooth' });
        }
    }

    saveApplicationState() {
        // Save current state
        const state = {
            timestamp: new Date().toISOString(),
            components: Object.keys(this.components).filter(key => this.components[key] !== null)
        };
        localStorage.setItem('ai_workflow_state', JSON.stringify(state));
    }

    handleConnectionChange(isOnline) {
        const status = isOnline ? 'online' : 'offline';
        console.log(`Connection status: ${status}`);
        
        // Show connection status
        this.showConnectionStatus(isOnline);
    }

    showConnectionStatus(isOnline) {
        const statusElement = document.createElement('div');
        statusElement.className = `fixed top-4 left-4 px-4 py-2 rounded-lg shadow-lg z-50 ${
            isOnline ? 'bg-green-600 text-white' : 'bg-red-600 text-white'
        }`;
        statusElement.innerHTML = `
            <i class="fas fa-${isOnline ? 'wifi' : 'wifi-slash'} mr-2"></i>
            ${isOnline ? 'Connected' : 'Offline'}
        `;

        document.body.appendChild(statusElement);

        setTimeout(() => {
            statusElement.remove();
        }, 3000);
    }

    logError(error) {
        // Log error for debugging
        const errorLog = {
            timestamp: new Date().toISOString(),
            error: error.message || error,
            stack: error.stack,
            userAgent: navigator.userAgent
        };
        
        console.error('Error logged:', errorLog);
        
        // Store in localStorage for debugging
        const errors = JSON.parse(localStorage.getItem('ai_workflow_errors') || '[]');
        errors.push(errorLog);
        localStorage.setItem('ai_workflow_errors', JSON.stringify(errors.slice(-10))); // Keep last 10 errors
    }
}

// Initialize integration when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.aiWorkflowIntegration = new AIWorkflowIntegration();
});
