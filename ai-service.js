// AI Service Layer for OpenAI Integration
// Handles all AI-powered features for the Personal Workflow Assistant

class AIService {
    constructor() {
        this.apiKey = null;
        this.baseURL = 'https://api.openai.com/v1';
        this.cache = new Map();
        this.cacheExpiry = 5 * 60 * 1000; // 5 minutes
        this.isSubscribed = false;
        
        this.init();
    }

    init() {
        // Load API key from environment or user settings
        this.loadAPIKey();
        this.loadSubscriptionStatus();
        this.setupCacheCleanup();
    }

    // Load API key from localStorage or environment
    loadAPIKey() {
        const savedKey = localStorage.getItem('openai_api_key');
        if (savedKey) {
            this.apiKey = savedKey;
        } else if (window.OPENAI_API_KEY) {
            this.apiKey = window.OPENAI_API_KEY;
        }
    }

    // Save API key securely
    saveAPIKey(apiKey) {
        this.apiKey = apiKey;
        localStorage.setItem('openai_api_key', apiKey);
    }

    // Load subscription status
    loadSubscriptionStatus() {
        this.isSubscribed = localStorage.getItem('ai_subscription') === 'true';
    }

    // Toggle subscription status
    toggleSubscription() {
        this.isSubscribed = !this.isSubscribed;
        localStorage.setItem('ai_subscription', this.isSubscribed.toString());
        return this.isSubscribed;
    }

    // Check if AI features are available
    isAIAvailable() {
        return this.apiKey && this.isSubscribed;
    }

    // Generic OpenAI API call with caching
    async callOpenAI(messages, model = 'gpt-3.5-turbo', temperature = 0.7, maxTokens = 1000) {
        if (!this.isAIAvailable()) {
            throw new Error('AI features require subscription and API key');
        }

        const cacheKey = this.generateCacheKey(messages, model);
        const cached = this.getFromCache(cacheKey);
        if (cached) {
            return cached;
        }

        try {
            const response = await fetch(`${this.baseURL}/chat/completions`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${this.apiKey}`
                },
                body: JSON.stringify({
                    model: model,
                    messages: messages,
                    temperature: temperature,
                    max_tokens: maxTokens
                })
            });

            if (!response.ok) {
                const error = await response.json();
                throw new Error(`OpenAI API Error: ${error.error?.message || 'Unknown error'}`);
            }

            const data = await response.json();
            const result = data.choices[0].message.content.trim();
            
            this.setCache(cacheKey, result);
            return result;

        } catch (error) {
            console.error('OpenAI API Error:', error);
            throw error;
        }
    }

    // Generate cache key
    generateCacheKey(messages, model) {
        return `${model}_${JSON.stringify(messages)}`;
    }

    // Cache management
    getFromCache(key) {
        const cached = this.cache.get(key);
        if (cached && Date.now() - cached.timestamp < this.cacheExpiry) {
            return cached.data;
        }
        this.cache.delete(key);
        return null;
    }

    setCache(key, data) {
        this.cache.set(key, {
            data: data,
            timestamp: Date.now()
        });
    }

    // Setup cache cleanup
    setupCacheCleanup() {
        setInterval(() => {
            const now = Date.now();
            for (const [key, value] of this.cache.entries()) {
                if (now - value.timestamp > this.cacheExpiry) {
                    this.cache.delete(key);
                }
            }
        }, 60000); // Clean every minute
    }

    // AI Task Prioritization
    async prioritizeTasks(tasks) {
        const messages = [
            {
                role: "system",
                content: `You are an AI productivity assistant. Analyze the given tasks and prioritize them based on:
                1. Deadlines and urgency
                2. Importance and impact
                3. Dependencies
                4. Time required
                5. Context and current situation
                
                Return a JSON array with tasks sorted by priority (highest first), including:
                - id: task ID
                - priority: "Low", "Medium", "High", or "Urgent"
                - reasoning: brief explanation for the priority
                - suggestedOrder: 1-based order for completion`
            },
            {
                role: "user",
                content: `Please prioritize these tasks:\n\n${JSON.stringify(tasks, null, 2)}`
            }
        ];

        try {
            const response = await this.callOpenAI(messages, 'gpt-3.5-turbo', 0.3);
            return JSON.parse(response);
        } catch (error) {
            console.error('Error prioritizing tasks:', error);
            return tasks.map(task => ({
                id: task.id,
                priority: task.priority,
                reasoning: 'Unable to analyze',
                suggestedOrder: 1
            }));
        }
    }

    // Natural Language Task Creation
    async parseNaturalLanguageTask(input) {
        const messages = [
            {
                role: "system",
                content: `You are a task parsing assistant. Extract task information from natural language input.
                
                Return a JSON object with:
                - title: clear, actionable task title
                - description: detailed description if provided
                - priority: "Low", "Medium", "High", or "Urgent" based on keywords
                - dueDate: ISO date string if mentioned, null otherwise
                - category: "Personal", "Work", "Shopping", "Health", "Learning", or "Other"
                - estimatedTime: estimated minutes if mentioned, null otherwise
                
                Priority keywords:
                - Urgent: "urgent", "asap", "immediately", "critical", "emergency"
                - High: "important", "priority", "soon", "deadline"
                - Medium: "should", "need to", "have to"
                - Low: "maybe", "sometime", "eventually", "when possible"`
            },
            {
                role: "user",
                content: `Parse this task: "${input}"`
            }
        ];

        try {
            const response = await this.callOpenAI(messages, 'gpt-3.5-turbo', 0.3);
            return JSON.parse(response);
        } catch (error) {
            console.error('Error parsing natural language task:', error);
            return {
                title: input,
                description: '',
                priority: 'Medium',
                dueDate: null,
                category: 'Personal',
                estimatedTime: null
            };
        }
    }

    // Daily Planning Generation
    async generateDailyPlan(tasks, preferences = {}) {
        const messages = [
            {
                role: "system",
                content: `You are a daily planning assistant. Create an optimized daily schedule based on:
                1. Task priorities and deadlines
                2. User preferences and energy levels
                3. Time constraints and availability
                4. Task dependencies and context
                
                Return a JSON object with:
                - focusTasks: array of top 3 tasks to focus on today
                - timeAllocation: suggested time blocks for each task
                - recommendations: array of productivity tips
                - energyOptimization: suggestions for optimal task timing`
            },
            {
                role: "user",
                content: `Create a daily plan for these tasks:\n\n${JSON.stringify(tasks, null, 2)}\n\nPreferences: ${JSON.stringify(preferences)}`
            }
        ];

        try {
            const response = await this.callOpenAI(messages, 'gpt-3.5-turbo', 0.7);
            return JSON.parse(response);
        } catch (error) {
            console.error('Error generating daily plan:', error);
            return {
                focusTasks: tasks.slice(0, 3),
                timeAllocation: {},
                recommendations: ['Focus on high-priority tasks first'],
                energyOptimization: 'Schedule important tasks during your peak energy hours'
            };
        }
    }

    // Weekly Planning Generation
    async generateWeeklyPlan(tasks, completedTasks = []) {
        const messages = [
            {
                role: "system",
                content: `You are a weekly planning assistant. Analyze task patterns and create a strategic weekly plan.
                
                Return a JSON object with:
                - weeklyGoals: array of 3-5 weekly objectives
                - dailyFocus: suggested focus areas for each day
                - productivityInsights: analysis of past performance
                - recommendations: actionable improvements for the week`
            },
            {
                role: "user",
                content: `Create a weekly plan based on:\n\nPending tasks: ${JSON.stringify(tasks, null, 2)}\n\nCompleted tasks: ${JSON.stringify(completedTasks, null, 2)}`
            }
        ];

        try {
            const response = await this.callOpenAI(messages, 'gpt-3.5-turbo', 0.7);
            return JSON.parse(response);
        } catch (error) {
            console.error('Error generating weekly plan:', error);
            return {
                weeklyGoals: ['Complete high-priority tasks', 'Maintain productivity momentum'],
                dailyFocus: {},
                productivityInsights: 'Focus on consistent daily progress',
                recommendations: ['Break large tasks into smaller steps']
            };
        }
    }

    // End-of-day Reflection
    async generateDailyReflection(completedTasks, plannedTasks) {
        const messages = [
            {
                role: "system",
                content: `You are a productivity coach. Generate a thoughtful end-of-day reflection.
                
                Return a JSON object with:
                - completionSummary: overview of what was accomplished
                - insights: key observations about productivity patterns
                - recommendations: specific suggestions for tomorrow
                - motivation: encouraging message for continued progress`
            },
            {
                role: "user",
                content: `Generate reflection for:\n\nCompleted: ${JSON.stringify(completedTasks, null, 2)}\n\nPlanned: ${JSON.stringify(plannedTasks, null, 2)}`
            }
        ];

        try {
            const response = await this.callOpenAI(messages, 'gpt-3.5-turbo', 0.8);
            return JSON.parse(response);
        } catch (error) {
            console.error('Error generating daily reflection:', error);
            return {
                completionSummary: 'Review your completed tasks',
                insights: 'Track your productivity patterns',
                recommendations: ['Plan tomorrow\'s priorities'],
                motivation: 'Every completed task brings you closer to your goals!'
            };
        }
    }

    // Productivity Insights Analysis
    async analyzeProductivityInsights(tasks, timeRange = 'week') {
        const messages = [
            {
                role: "system",
                content: `You are a productivity analyst. Analyze task completion patterns and provide insights.
                
                Return a JSON object with:
                - efficiencyScore: 0-100 productivity score
                - trends: analysis of productivity trends
                - strengths: areas of high performance
                - improvements: specific areas for improvement
                - recommendations: actionable suggestions`
            },
            {
                role: "user",
                content: `Analyze productivity for the last ${timeRange}:\n\n${JSON.stringify(tasks, null, 2)}`
            }
        ];

        try {
            const response = await this.callOpenAI(messages, 'gpt-3.5-turbo', 0.5);
            return JSON.parse(response);
        } catch (error) {
            console.error('Error analyzing productivity insights:', error);
            return {
                efficiencyScore: 75,
                trends: 'Steady progress maintained',
                strengths: ['Consistent task completion'],
                improvements: ['Time management optimization'],
                recommendations: ['Focus on high-priority tasks']
            };
        }
    }

    // Smart Task Suggestions
    async generateTaskSuggestions(context = {}) {
        const messages = [
            {
                role: "system",
                content: `You are a productivity assistant. Suggest relevant tasks based on context.
                
                Return a JSON array of suggested tasks with:
                - title: suggested task title
                - description: brief description
                - priority: suggested priority level
                - category: appropriate category
                - reasoning: why this task is suggested`
            },
            {
                role: "user",
                content: `Suggest tasks based on this context: ${JSON.stringify(context)}`
            }
        ];

        try {
            const response = await this.callOpenAI(messages, 'gpt-3.5-turbo', 0.8);
            return JSON.parse(response);
        } catch (error) {
            console.error('Error generating task suggestions:', error);
            return [];
        }
    }

    // Export Weekly Report
    async generateWeeklyReport(tasks, insights) {
        const messages = [
            {
                role: "system",
                content: `You are a professional report generator. Create a comprehensive weekly productivity report.
                
                Return a JSON object with:
                - executiveSummary: brief overview of the week
                - keyMetrics: important statistics and numbers
                - achievements: notable accomplishments
                - challenges: areas that need attention
                - nextWeekFocus: priorities for the upcoming week
                - recommendations: strategic suggestions`
            },
            {
                role: "user",
                content: `Generate weekly report for:\n\nTasks: ${JSON.stringify(tasks, null, 2)}\n\nInsights: ${JSON.stringify(insights, null, 2)}`
            }
        ];

        try {
            const response = await this.callOpenAI(messages, 'gpt-3.5-turbo', 0.6);
            return JSON.parse(response);
        } catch (error) {
            console.error('Error generating weekly report:', error);
            return {
                executiveSummary: 'Productive week with steady progress',
                keyMetrics: {},
                achievements: [],
                challenges: [],
                nextWeekFocus: [],
                recommendations: []
            };
        }
    }

    // Clear cache
    clearCache() {
        this.cache.clear();
    }

    // Get cache stats
    getCacheStats() {
        return {
            size: this.cache.size,
            keys: Array.from(this.cache.keys())
        };
    }
}

// Initialize AI Service
window.aiService = new AIService();
