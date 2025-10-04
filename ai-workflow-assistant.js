// AI-Powered Personal Workflow Assistant
// Extends the Enhanced Task Manager with AI capabilities

class AIPersonalWorkflowAssistant extends EnhancedTaskManager {
    constructor() {
        super();
        this.aiService = window.aiService;
        this.dailyPlan = null;
        this.weeklyPlan = null;
        this.productivityInsights = null;
        this.aiFeaturesEnabled = false;
        
        this.initAI();
    }

    initAI() {
        // Check if AI features are available
        this.checkAIFeatures();
        
        // Setup AI-specific event listeners
        this.setupAIEventListeners();
        
        // Initialize AI components
        this.initializeAIComponents();
        
        console.log('AI Personal Workflow Assistant initialized');
    }

    // Check AI features availability
    checkAIFeatures() {
        this.aiFeaturesEnabled = this.aiService.isAIAvailable();
        this.updateAIFeatureStatus();
    }

    // Update AI feature status in UI
    updateAIFeatureStatus() {
        const aiStatusElement = document.getElementById('ai-status');
        if (aiStatusElement) {
            if (this.aiFeaturesEnabled) {
                aiStatusElement.innerHTML = `
                    <div class="flex items-center text-green-400">
                        <i class="fas fa-robot mr-2"></i>
                        <span>AI Assistant Active</span>
                    </div>
                `;
            } else {
                aiStatusElement.innerHTML = `
                    <div class="flex items-center text-gray-400">
                        <i class="fas fa-robot mr-2"></i>
                        <span>AI Assistant Inactive</span>
                        <button onclick="aiWorkflowAssistant.enableAIFeatures()" 
                                class="ml-2 px-2 py-1 bg-blue-600 text-white text-xs rounded hover:bg-blue-700">
                            Enable
                        </button>
                    </div>
                `;
            }
        }
    }

    // Enable AI features
    async enableAIFeatures() {
        const apiKey = prompt('Enter your OpenAI API key:');
        if (apiKey) {
            this.aiService.saveAPIKey(apiKey);
            this.aiService.toggleSubscription();
            this.checkAIFeatures();
            this.showMessage('AI features enabled! 🚀', 'success');
            
            // Generate initial insights
            await this.generateInitialInsights();
        }
    }

    // Generate initial AI insights
    async generateInitialInsights() {
        if (!this.aiFeaturesEnabled) return;

        try {
            this.showMessage('Generating AI insights...', 'info');
            
            // Generate daily plan
            await this.generateDailyPlan();
            
            // Generate productivity insights
            await this.generateProductivityInsights();
            
            this.showMessage('AI insights generated successfully! ✨', 'success');
            
        } catch (error) {
            console.error('Error generating initial insights:', error);
            this.showMessage('Failed to generate AI insights', 'error');
        }
    }

    // AI-Powered Task Creation with Natural Language Processing
    async createTaskFromNaturalLanguage(input) {
        if (!this.aiFeaturesEnabled) {
            this.showMessage('AI features require subscription', 'warning');
            return null;
        }

        try {
            this.showMessage('Processing natural language...', 'info');
            
            const parsedTask = await this.aiService.parseNaturalLanguageTask(input);
            
            const task = this.addTask(
                parsedTask.title,
                parsedTask.description,
                parsedTask.category,
                parsedTask.priority,
                parsedTask.dueDate
            );

            if (task && parsedTask.estimatedTime) {
                this.updateTask(task.id, { estimatedTime: parsedTask.estimatedTime });
            }

            this.showMessage(`Task created: "${parsedTask.title}"`, 'success');
            return task;

        } catch (error) {
            console.error('Error creating task from natural language:', error);
            this.showMessage('Failed to parse natural language task', 'error');
            return null;
        }
    }

    // AI Task Prioritization
    async prioritizeTasksWithAI() {
        if (!this.aiFeaturesEnabled) {
            this.showMessage('AI prioritization requires subscription', 'warning');
            return;
        }

        try {
            this.showMessage('AI is analyzing and prioritizing tasks...', 'info');
            
            const pendingTasks = this.getTasksByFilter({ completed: false });
            const prioritizedTasks = await this.aiService.prioritizeTasks(pendingTasks);
            
            // Update task priorities based on AI analysis
            prioritizedTasks.forEach((aiTask, index) => {
                const task = this.tasks.find(t => t.id === aiTask.id);
                if (task) {
                    this.updateTask(task.id, {
                        priority: aiTask.priority,
                        aiReasoning: aiTask.reasoning,
                        aiSuggestedOrder: aiTask.suggestedOrder
                    });
                }
            });

            this.renderTasks();
            this.showMessage('Tasks prioritized by AI! 🎯', 'success');
            
        } catch (error) {
            console.error('Error prioritizing tasks with AI:', error);
            this.showMessage('Failed to prioritize tasks', 'error');
        }
    }

    // Generate Daily Plan
    async generateDailyPlan() {
        if (!this.aiFeaturesEnabled) return;

        try {
            const pendingTasks = this.getTasksByFilter({ completed: false });
            const userPreferences = this.getUserPreferences();
            
            this.dailyPlan = await this.aiService.generateDailyPlan(pendingTasks, userPreferences);
            this.renderDailyPlan();
            
        } catch (error) {
            console.error('Error generating daily plan:', error);
        }
    }

    // Render Daily Plan
    renderDailyPlan() {
        const dailyPlanElement = document.getElementById('daily-plan');
        if (!dailyPlanElement || !this.dailyPlan) return;

        dailyPlanElement.innerHTML = `
            <div class="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-6 text-white">
                <h3 class="text-xl font-bold mb-4 flex items-center">
                    <i class="fas fa-calendar-day mr-2"></i>
                    Today's AI-Powered Plan
                </h3>
                
                <div class="mb-4">
                    <h4 class="font-semibold mb-2">🎯 Focus Tasks</h4>
                    <div class="space-y-2">
                        ${this.dailyPlan.focusTasks.map((task, index) => `
                            <div class="flex items-center bg-white/20 rounded p-2">
                                <span class="font-bold mr-2">${index + 1}.</span>
                                <span>${task.title || task}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>

                ${this.dailyPlan.recommendations ? `
                    <div class="mb-4">
                        <h4 class="font-semibold mb-2">💡 AI Recommendations</h4>
                        <ul class="text-sm space-y-1">
                            ${this.dailyPlan.recommendations.map(rec => `<li>• ${rec}</li>`).join('')}
                        </ul>
                    </div>
                ` : ''}

                ${this.dailyPlan.energyOptimization ? `
                    <div class="text-sm bg-white/20 rounded p-2">
                        <strong>⚡ Energy Optimization:</strong> ${this.dailyPlan.energyOptimization}
                    </div>
                ` : ''}
            </div>
        `;
    }

    // Generate Weekly Plan
    async generateWeeklyPlan() {
        if (!this.aiFeaturesEnabled) return;

        try {
            const pendingTasks = this.getTasksByFilter({ completed: false });
            const completedTasks = this.getTasksByFilter({ completed: true });
            
            this.weeklyPlan = await this.aiService.generateWeeklyPlan(pendingTasks, completedTasks);
            this.renderWeeklyPlan();
            
        } catch (error) {
            console.error('Error generating weekly plan:', error);
        }
    }

    // Render Weekly Plan
    renderWeeklyPlan() {
        const weeklyPlanElement = document.getElementById('weekly-plan');
        if (!weeklyPlanElement || !this.weeklyPlan) return;

        weeklyPlanElement.innerHTML = `
            <div class="bg-gradient-to-r from-green-600 to-teal-600 rounded-lg p-6 text-white">
                <h3 class="text-xl font-bold mb-4 flex items-center">
                    <i class="fas fa-calendar-week mr-2"></i>
                    Weekly AI Strategy
                </h3>
                
                <div class="mb-4">
                    <h4 class="font-semibold mb-2">🎯 Weekly Goals</h4>
                    <ul class="space-y-1">
                        ${this.weeklyPlan.weeklyGoals.map(goal => `<li>• ${goal}</li>`).join('')}
                    </ul>
                </div>

                ${this.weeklyPlan.productivityInsights ? `
                    <div class="mb-4">
                        <h4 class="font-semibold mb-2">📊 Productivity Insights</h4>
                        <p class="text-sm">${this.weeklyPlan.productivityInsights}</p>
                    </div>
                ` : ''}

                ${this.weeklyPlan.recommendations ? `
                    <div>
                        <h4 class="font-semibold mb-2">🚀 Recommendations</h4>
                        <ul class="text-sm space-y-1">
                            ${this.weeklyPlan.recommendations.map(rec => `<li>• ${rec}</li>`).join('')}
                        </ul>
                    </div>
                ` : ''}
            </div>
        `;
    }

    // Generate Productivity Insights
    async generateProductivityInsights() {
        if (!this.aiFeaturesEnabled) return;

        try {
            const recentTasks = this.getTasksByFilter({}).slice(-50); // Last 50 tasks
            this.productivityInsights = await this.aiService.analyzeProductivityInsights(recentTasks);
            this.renderProductivityInsights();
            
        } catch (error) {
            console.error('Error generating productivity insights:', error);
        }
    }

    // Render Productivity Insights
    renderProductivityInsights() {
        const insightsElement = document.getElementById('productivity-insights');
        if (!insightsElement || !this.productivityInsights) return;

        insightsElement.innerHTML = `
            <div class="bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg p-6 text-white">
                <h3 class="text-xl font-bold mb-4 flex items-center">
                    <i class="fas fa-chart-line mr-2"></i>
                    AI Productivity Insights
                </h3>
                
                <div class="mb-4">
                    <div class="flex items-center justify-between mb-2">
                        <span class="font-semibold">Efficiency Score</span>
                        <span class="text-2xl font-bold">${this.productivityInsights.efficiencyScore}/100</span>
                    </div>
                    <div class="w-full bg-white/20 rounded-full h-2">
                        <div class="bg-white h-2 rounded-full" style="width: ${this.productivityInsights.efficiencyScore}%"></div>
                    </div>
                </div>

                ${this.productivityInsights.trends ? `
                    <div class="mb-4">
                        <h4 class="font-semibold mb-2">📈 Trends</h4>
                        <p class="text-sm">${this.productivityInsights.trends}</p>
                    </div>
                ` : ''}

                ${this.productivityInsights.strengths ? `
                    <div class="mb-4">
                        <h4 class="font-semibold mb-2">💪 Strengths</h4>
                        <ul class="text-sm space-y-1">
                            ${this.productivityInsights.strengths.map(strength => `<li>• ${strength}</li>`).join('')}
                        </ul>
                    </div>
                ` : ''}

                ${this.productivityInsights.improvements ? `
                    <div class="mb-4">
                        <h4 class="font-semibold mb-2">🎯 Areas for Improvement</h4>
                        <ul class="text-sm space-y-1">
                            ${this.productivityInsights.improvements.map(improvement => `<li>• ${improvement}</li>`).join('')}
                        </ul>
                    </div>
                ` : ''}

                ${this.productivityInsights.recommendations ? `
                    <div>
                        <h4 class="font-semibold mb-2">🚀 Recommendations</h4>
                        <ul class="text-sm space-y-1">
                            ${this.productivityInsights.recommendations.map(rec => `<li>• ${rec}</li>`).join('')}
                        </ul>
                    </div>
                ` : ''}
            </div>
        `;
    }

    // End-of-day Reflection
    async generateDailyReflection() {
        if (!this.aiFeaturesEnabled) return;

        try {
            const completedToday = this.getTasksByFilter({ completed: true }).filter(task => {
                const completedDate = new Date(task.completedAt);
                const today = new Date();
                return completedDate.toDateString() === today.toDateString();
            });

            const plannedTasks = this.dailyPlan ? this.dailyPlan.focusTasks : [];
            
            const reflection = await this.aiService.generateDailyReflection(completedToday, plannedTasks);
            this.renderDailyReflection(reflection);
            
        } catch (error) {
            console.error('Error generating daily reflection:', error);
        }
    }

    // Render Daily Reflection
    renderDailyReflection(reflection) {
        const reflectionElement = document.getElementById('daily-reflection');
        if (!reflectionElement) return;

        reflectionElement.innerHTML = `
            <div class="bg-gradient-to-r from-orange-600 to-red-600 rounded-lg p-6 text-white">
                <h3 class="text-xl font-bold mb-4 flex items-center">
                    <i class="fas fa-moon mr-2"></i>
                    End-of-Day Reflection
                </h3>
                
                ${reflection.completionSummary ? `
                    <div class="mb-4">
                        <h4 class="font-semibold mb-2">📋 Completion Summary</h4>
                        <p class="text-sm">${reflection.completionSummary}</p>
                    </div>
                ` : ''}

                ${reflection.insights ? `
                    <div class="mb-4">
                        <h4 class="font-semibold mb-2">💡 Insights</h4>
                        <p class="text-sm">${reflection.insights}</p>
                    </div>
                ` : ''}

                ${reflection.recommendations ? `
                    <div class="mb-4">
                        <h4 class="font-semibold mb-2">🎯 Tomorrow's Focus</h4>
                        <ul class="text-sm space-y-1">
                            ${reflection.recommendations.map(rec => `<li>• ${rec}</li>`).join('')}
                        </ul>
                    </div>
                ` : ''}

                ${reflection.motivation ? `
                    <div class="text-sm bg-white/20 rounded p-2">
                        <strong>💪 Motivation:</strong> ${reflection.motivation}
                    </div>
                ` : ''}
            </div>
        `;
    }

    // Smart Task Suggestions
    async generateSmartSuggestions() {
        if (!this.aiFeaturesEnabled) return;

        try {
            const context = {
                currentTasks: this.getTasksByFilter({ completed: false }),
                completedTasks: this.getTasksByFilter({ completed: true }),
                timeOfDay: new Date().getHours(),
                dayOfWeek: new Date().getDay()
            };

            const suggestions = await this.aiService.generateTaskSuggestions(context);
            this.renderSmartSuggestions(suggestions);
            
        } catch (error) {
            console.error('Error generating smart suggestions:', error);
        }
    }

    // Render Smart Suggestions
    renderSmartSuggestions(suggestions) {
        const suggestionsElement = document.getElementById('smart-suggestions');
        if (!suggestionsElement || !suggestions.length) return;

        suggestionsElement.innerHTML = `
            <div class="bg-gradient-to-r from-indigo-600 to-blue-600 rounded-lg p-6 text-white">
                <h3 class="text-xl font-bold mb-4 flex items-center">
                    <i class="fas fa-lightbulb mr-2"></i>
                    AI Task Suggestions
                </h3>
                
                <div class="space-y-3">
                    ${suggestions.map(suggestion => `
                        <div class="bg-white/20 rounded p-3">
                            <div class="flex items-center justify-between mb-2">
                                <h4 class="font-semibold">${suggestion.title}</h4>
                                <button onclick="aiWorkflowAssistant.addSuggestedTask('${suggestion.title}', '${suggestion.description}', '${suggestion.category}', '${suggestion.priority}')"
                                        class="px-2 py-1 bg-white/30 rounded text-xs hover:bg-white/40 transition">
                                    Add Task
                                </button>
                            </div>
                            <p class="text-sm mb-2">${suggestion.description}</p>
                            <div class="flex items-center space-x-2 text-xs">
                                <span class="bg-white/20 px-2 py-1 rounded">${suggestion.category}</span>
                                <span class="bg-white/20 px-2 py-1 rounded">${suggestion.priority}</span>
                            </div>
                            <p class="text-xs mt-2 opacity-75">${suggestion.reasoning}</p>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }

    // Add suggested task
    addSuggestedTask(title, description, category, priority) {
        this.addTask(title, description, category, priority);
        this.showMessage(`Added suggested task: "${title}"`, 'success');
    }

    // Export Weekly Report
    async exportWeeklyReport() {
        if (!this.aiFeaturesEnabled) {
            this.showMessage('AI reports require subscription', 'warning');
            return;
        }

        try {
            this.showMessage('Generating weekly report...', 'info');
            
            const weeklyTasks = this.getTasksByFilter({});
            const report = await this.aiService.generateWeeklyReport(weeklyTasks, this.productivityInsights);
            
            this.downloadReport(report);
            this.showMessage('Weekly report generated! 📊', 'success');
            
        } catch (error) {
            console.error('Error generating weekly report:', error);
            this.showMessage('Failed to generate weekly report', 'error');
        }
    }

    // Download Report
    downloadReport(report) {
        const reportData = {
            ...report,
            generatedAt: new Date().toISOString(),
            tasks: this.getAllTasks(),
            statistics: this.getTaskStatistics()
        };

        const content = JSON.stringify(reportData, null, 2);
        const blob = new Blob([content], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = `weekly-report-${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        
        URL.revokeObjectURL(url);
    }

    // Get user preferences
    getUserPreferences() {
        return {
            workHours: '9-17',
            energyPeak: 'morning',
            preferredTaskTypes: ['Work', 'Personal'],
            maxTasksPerDay: 8
        };
    }

    // Setup AI event listeners
    setupAIEventListeners() {
        // Listen for task completion to trigger reflection
        const originalToggleCompletion = this.toggleTaskCompletion.bind(this);
        this.toggleTaskCompletion = async (taskId) => {
            const result = originalToggleCompletion(taskId);
            
            // Check if it's end of day for reflection
            const now = new Date();
            if (now.getHours() >= 18 && this.aiFeaturesEnabled) {
                setTimeout(() => this.generateDailyReflection(), 1000);
            }
            
            return result;
        };

        // Listen for new tasks to trigger suggestions
        const originalAddTask = this.addTask.bind(this);
        this.addTask = async (...args) => {
            const result = originalAddTask(...args);
            
            if (this.aiFeaturesEnabled && Math.random() < 0.3) { // 30% chance
                setTimeout(() => this.generateSmartSuggestions(), 2000);
            }
            
            return result;
        };
    }

    // Initialize AI components
    initializeAIComponents() {
        // Add AI-specific UI elements
        this.addAIUIElements();
        
        // Setup periodic AI updates
        this.setupPeriodicAIUpdates();
    }

    // Add AI UI elements
    addAIUIElements() {
        // This would be called when the DOM is ready
        // The actual UI elements will be added via the HTML template
    }

    // Setup periodic AI updates
    setupPeriodicAIUpdates() {
        // Update daily plan every hour
        setInterval(() => {
            if (this.aiFeaturesEnabled) {
                this.generateDailyPlan();
            }
        }, 60 * 60 * 1000);

        // Update insights every 4 hours
        setInterval(() => {
            if (this.aiFeaturesEnabled) {
                this.generateProductivityInsights();
            }
        }, 4 * 60 * 60 * 1000);
    }

    // Override renderTasks to include AI features
    renderTasks() {
        super.renderTasks();
        
        if (this.aiFeaturesEnabled) {
            this.renderAITaskFeatures();
        }
    }

    // Render AI task features
    renderAITaskFeatures() {
        const taskItems = document.querySelectorAll('.task-item');
        taskItems.forEach(taskItem => {
            const taskId = taskItem.dataset.taskId;
            const task = this.tasks.find(t => t.id === taskId);
            
            if (task && task.aiReasoning) {
                const aiReasoningElement = document.createElement('div');
                aiReasoningElement.className = 'ai-reasoning text-xs text-blue-300 mt-2 p-2 bg-blue-900/20 rounded';
                aiReasoningElement.innerHTML = `
                    <i class="fas fa-robot mr-1"></i>
                    <strong>AI Insight:</strong> ${task.aiReasoning}
                `;
                taskItem.appendChild(aiReasoningElement);
            }
        });
    }
}

// Initialize AI Personal Workflow Assistant
document.addEventListener('DOMContentLoaded', () => {
    window.aiWorkflowAssistant = new AIPersonalWorkflowAssistant();
});
