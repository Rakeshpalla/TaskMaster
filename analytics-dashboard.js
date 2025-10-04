// Smart Analytics Dashboard with Chart.js
// Provides comprehensive productivity insights and visualizations

class AnalyticsDashboard {
    constructor(taskManager) {
        this.taskManager = taskManager;
        this.charts = {};
        this.chartColors = {
            primary: '#3B82F6',
            secondary: '#10B981',
            accent: '#F59E0B',
            danger: '#EF4444',
            purple: '#8B5CF6',
            pink: '#EC4899'
        };
        
        this.init();
    }

    init() {
        this.setupChartContainers();
        this.renderAllCharts();
        this.setupEventListeners();
    }

    // Setup chart containers
    setupChartContainers() {
        const dashboardElement = document.getElementById('analytics-dashboard');
        if (!dashboardElement) return;

        dashboardElement.innerHTML = `
            <div class="analytics-dashboard bg-gray-800 rounded-lg p-6">
                <div class="flex items-center justify-between mb-6">
                    <h2 class="text-2xl font-bold text-white flex items-center">
                        <i class="fas fa-chart-bar mr-3"></i>
                        Productivity Analytics
                    </h2>
                    <div class="flex space-x-2">
                        <button onclick="analyticsDashboard.refreshCharts()" 
                                class="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
                            <i class="fas fa-sync-alt mr-1"></i>Refresh
                        </button>
                        <button onclick="analyticsDashboard.exportAnalytics()" 
                                class="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700 transition">
                            <i class="fas fa-download mr-1"></i>Export
                        </button>
                    </div>
                </div>

                <!-- Key Metrics Cards -->
                <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                    <div class="metric-card bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg p-4 text-white">
                        <div class="flex items-center justify-between">
                            <div>
                                <p class="text-sm opacity-75">Total Tasks</p>
                                <p class="text-2xl font-bold" id="total-tasks">0</p>
                            </div>
                            <i class="fas fa-tasks text-3xl opacity-50"></i>
                        </div>
                    </div>
                    
                    <div class="metric-card bg-gradient-to-r from-green-600 to-green-700 rounded-lg p-4 text-white">
                        <div class="flex items-center justify-between">
                            <div>
                                <p class="text-sm opacity-75">Completed</p>
                                <p class="text-2xl font-bold" id="completed-tasks">0</p>
                            </div>
                            <i class="fas fa-check-circle text-3xl opacity-50"></i>
                        </div>
                    </div>
                    
                    <div class="metric-card bg-gradient-to-r from-yellow-600 to-yellow-700 rounded-lg p-4 text-white">
                        <div class="flex items-center justify-between">
                            <div>
                                <p class="text-sm opacity-75">Completion Rate</p>
                                <p class="text-2xl font-bold" id="completion-rate">0%</p>
                            </div>
                            <i class="fas fa-percentage text-3xl opacity-50"></i>
                        </div>
                    </div>
                    
                    <div class="metric-card bg-gradient-to-r from-purple-600 to-purple-700 rounded-lg p-4 text-white">
                        <div class="flex items-center justify-between">
                            <div>
                                <p class="text-sm opacity-75">Productivity Score</p>
                                <p class="text-2xl font-bold" id="productivity-score">0</p>
                            </div>
                            <i class="fas fa-chart-line text-3xl opacity-50"></i>
                        </div>
                    </div>
                </div>

                <!-- Charts Grid -->
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <!-- Task Completion Trend -->
                    <div class="chart-container bg-gray-700 rounded-lg p-4">
                        <h3 class="text-lg font-semibold text-white mb-4">Task Completion Trend</h3>
                        <canvas id="completion-trend-chart" width="400" height="200"></canvas>
                    </div>

                    <!-- Priority Distribution -->
                    <div class="chart-container bg-gray-700 rounded-lg p-4">
                        <h3 class="text-lg font-semibold text-white mb-4">Priority Distribution</h3>
                        <canvas id="priority-distribution-chart" width="400" height="200"></canvas>
                    </div>

                    <!-- Category Breakdown -->
                    <div class="chart-container bg-gray-700 rounded-lg p-4">
                        <h3 class="text-lg font-semibold text-white mb-4">Category Breakdown</h3>
                        <canvas id="category-breakdown-chart" width="400" height="200"></canvas>
                    </div>

                    <!-- Weekly Productivity -->
                    <div class="chart-container bg-gray-700 rounded-lg p-4">
                        <h3 class="text-lg font-semibold text-white mb-4">Weekly Productivity</h3>
                        <canvas id="weekly-productivity-chart" width="400" height="200"></canvas>
                    </div>

                    <!-- Task Creation vs Completion -->
                    <div class="chart-container bg-gray-700 rounded-lg p-4">
                        <h3 class="text-lg font-semibold text-white mb-4">Creation vs Completion</h3>
                        <canvas id="creation-completion-chart" width="400" height="200"></canvas>
                    </div>

                    <!-- Efficiency Metrics -->
                    <div class="chart-container bg-gray-700 rounded-lg p-4">
                        <h3 class="text-lg font-semibold text-white mb-4">Efficiency Metrics</h3>
                        <canvas id="efficiency-metrics-chart" width="400" height="200"></canvas>
                    </div>
                </div>

                <!-- AI Insights Section -->
                <div class="mt-6" id="ai-insights-section">
                    <!-- This will be populated by the AI Workflow Assistant -->
                </div>
            </div>
        `;
    }

    // Render all charts
    renderAllCharts() {
        this.updateMetrics();
        this.renderCompletionTrendChart();
        this.renderPriorityDistributionChart();
        this.renderCategoryBreakdownChart();
        this.renderWeeklyProductivityChart();
        this.renderCreationCompletionChart();
        this.renderEfficiencyMetricsChart();
    }

    // Update key metrics
    updateMetrics() {
        const stats = this.taskManager.getTaskStatistics();
        
        document.getElementById('total-tasks').textContent = stats.totalTasks || 0;
        document.getElementById('completed-tasks').textContent = stats.completedTasks || 0;
        document.getElementById('completion-rate').textContent = `${Math.round(stats.completionRate || 0)}%`;
        
        // Calculate productivity score
        const productivityScore = this.calculateProductivityScore(stats);
        document.getElementById('productivity-score').textContent = productivityScore;
    }

    // Calculate productivity score
    calculateProductivityScore(stats) {
        const completionRate = stats.completionRate || 0;
        const streakDays = stats.streakDays || 0;
        const avgTasksPerDay = stats.averageTasksPerDay || 0;
        
        // Weighted scoring: 60% completion rate, 25% streak, 15% volume
        const score = Math.round(
            (completionRate * 0.6) + 
            (Math.min(streakDays * 2, 100) * 0.25) + 
            (Math.min(avgTasksPerDay * 5, 100) * 0.15)
        );
        
        return Math.min(Math.max(score, 0), 100);
    }

    // Render completion trend chart
    renderCompletionTrendChart() {
        const ctx = document.getElementById('completion-trend-chart');
        if (!ctx) return;

        const data = this.getCompletionTrendData();
        
        this.charts.completionTrend = new Chart(ctx, {
            type: 'line',
            data: {
                labels: data.labels,
                datasets: [{
                    label: 'Tasks Completed',
                    data: data.completed,
                    borderColor: this.chartColors.primary,
                    backgroundColor: this.chartColors.primary + '20',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                }, {
                    label: 'Tasks Created',
                    data: data.created,
                    borderColor: this.chartColors.secondary,
                    backgroundColor: this.chartColors.secondary + '20',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        labels: { color: '#ffffff' }
                    }
                },
                scales: {
                    x: {
                        ticks: { color: '#ffffff' },
                        grid: { color: '#374151' }
                    },
                    y: {
                        ticks: { color: '#ffffff' },
                        grid: { color: '#374151' }
                    }
                }
            }
        });
    }

    // Get completion trend data
    getCompletionTrendData() {
        const tasks = this.taskManager.getAllTasks();
        const last7Days = [];
        
        for (let i = 6; i >= 0; i--) {
            const date = new Date();
            date.setDate(date.getDate() - i);
            last7Days.push(date.toISOString().split('T')[0]);
        }

        const labels = last7Days.map(date => {
            const d = new Date(date);
            return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
        });

        const completed = last7Days.map(date => {
            return tasks.filter(task => {
                if (!task.completedAt) return false;
                return task.completedAt.split('T')[0] === date;
            }).length;
        });

        const created = last7Days.map(date => {
            return tasks.filter(task => {
                return task.createdAt.split('T')[0] === date;
            }).length;
        });

        return { labels, completed, created };
    }

    // Render priority distribution chart
    renderPriorityDistributionChart() {
        const ctx = document.getElementById('priority-distribution-chart');
        if (!ctx) return;

        const stats = this.taskManager.getTaskStatistics();
        const priorityData = stats.priorityStats || {};
        
        this.charts.priorityDistribution = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: Object.keys(priorityData),
                datasets: [{
                    data: Object.values(priorityData),
                    backgroundColor: [
                        this.chartColors.danger,    // Urgent
                        this.chartColors.accent,    // High
                        this.chartColors.primary,   // Medium
                        this.chartColors.secondary  // Low
                    ],
                    borderWidth: 2,
                    borderColor: '#374151'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: { color: '#ffffff' }
                    }
                }
            }
        });
    }

    // Render category breakdown chart
    renderCategoryBreakdownChart() {
        const ctx = document.getElementById('category-breakdown-chart');
        if (!ctx) return;

        const stats = this.taskManager.getTaskStatistics();
        const categoryData = stats.categoryStats || {};
        
        this.charts.categoryBreakdown = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: Object.keys(categoryData),
                datasets: [{
                    label: 'Tasks',
                    data: Object.values(categoryData),
                    backgroundColor: [
                        this.chartColors.primary,
                        this.chartColors.secondary,
                        this.chartColors.accent,
                        this.chartColors.purple,
                        this.chartColors.pink,
                        this.chartColors.danger
                    ],
                    borderWidth: 1,
                    borderColor: '#374151'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    x: {
                        ticks: { color: '#ffffff' },
                        grid: { color: '#374151' }
                    },
                    y: {
                        ticks: { color: '#ffffff' },
                        grid: { color: '#374151' }
                    }
                }
            }
        });
    }

    // Render weekly productivity chart
    renderWeeklyProductivityChart() {
        const ctx = document.getElementById('weekly-productivity-chart');
        if (!ctx) return;

        const data = this.getWeeklyProductivityData();
        
        this.charts.weeklyProductivity = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: data.labels,
                datasets: [{
                    label: 'Productivity Score',
                    data: data.scores,
                    backgroundColor: this.chartColors.primary,
                    borderColor: this.chartColors.primary,
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        labels: { color: '#ffffff' }
                    }
                },
                scales: {
                    x: {
                        ticks: { color: '#ffffff' },
                        grid: { color: '#374151' }
                    },
                    y: {
                        ticks: { color: '#ffffff' },
                        grid: { color: '#374151' },
                        min: 0,
                        max: 100
                    }
                }
            }
        });
    }

    // Get weekly productivity data
    getWeeklyProductivityData() {
        const tasks = this.taskManager.getAllTasks();
        const last4Weeks = [];
        
        for (let i = 3; i >= 0; i--) {
            const startDate = new Date();
            startDate.setDate(startDate.getDate() - (i * 7) - 6);
            const endDate = new Date();
            endDate.setDate(endDate.getDate() - (i * 7));
            last4Weeks.push({ start: startDate, end: endDate });
        }

        const labels = last4Weeks.map(week => {
            return `Week ${4 - last4Weeks.indexOf(week)}`;
        });

        const scores = last4Weeks.map(week => {
            const weekTasks = tasks.filter(task => {
                const taskDate = new Date(task.createdAt);
                return taskDate >= week.start && taskDate <= week.end;
            });
            
            const completed = weekTasks.filter(task => task.completed).length;
            const total = weekTasks.length;
            
            return total > 0 ? Math.round((completed / total) * 100) : 0;
        });

        return { labels, scores };
    }

    // Render creation vs completion chart
    renderCreationCompletionChart() {
        const ctx = document.getElementById('creation-completion-chart');
        if (!ctx) return;

        const data = this.getCreationCompletionData();
        
        this.charts.creationCompletion = new Chart(ctx, {
            type: 'scatter',
            data: {
                datasets: [{
                    label: 'Daily Performance',
                    data: data.points,
                    backgroundColor: this.chartColors.primary + '80',
                    borderColor: this.chartColors.primary,
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        labels: { color: '#ffffff' }
                    }
                },
                scales: {
                    x: {
                        title: {
                            display: true,
                            text: 'Tasks Created',
                            color: '#ffffff'
                        },
                        ticks: { color: '#ffffff' },
                        grid: { color: '#374151' }
                    },
                    y: {
                        title: {
                            display: true,
                            text: 'Tasks Completed',
                            color: '#ffffff'
                        },
                        ticks: { color: '#ffffff' },
                        grid: { color: '#374151' }
                    }
                }
            }
        });
    }

    // Get creation vs completion data
    getCreationCompletionData() {
        const tasks = this.taskManager.getAllTasks();
        const last7Days = [];
        
        for (let i = 6; i >= 0; i--) {
            const date = new Date();
            date.setDate(date.getDate() - i);
            last7Days.push(date.toISOString().split('T')[0]);
        }

        const points = last7Days.map(date => {
            const created = tasks.filter(task => task.createdAt.split('T')[0] === date).length;
            const completed = tasks.filter(task => {
                if (!task.completedAt) return false;
                return task.completedAt.split('T')[0] === date;
            }).length;
            
            return { x: created, y: completed };
        });

        return { points };
    }

    // Render efficiency metrics chart
    renderEfficiencyMetricsChart() {
        const ctx = document.getElementById('efficiency-metrics-chart');
        if (!ctx) return;

        const data = this.getEfficiencyMetricsData();
        
        this.charts.efficiencyMetrics = new Chart(ctx, {
            type: 'radar',
            data: {
                labels: data.labels,
                datasets: [{
                    label: 'Current Performance',
                    data: data.current,
                    borderColor: this.chartColors.primary,
                    backgroundColor: this.chartColors.primary + '20',
                    borderWidth: 2
                }, {
                    label: 'Target Performance',
                    data: data.target,
                    borderColor: this.chartColors.secondary,
                    backgroundColor: this.chartColors.secondary + '20',
                    borderWidth: 2,
                    borderDash: [5, 5]
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        labels: { color: '#ffffff' }
                    }
                },
                scales: {
                    r: {
                        ticks: { color: '#ffffff' },
                        grid: { color: '#374151' },
                        pointLabels: { color: '#ffffff' },
                        min: 0,
                        max: 100
                    }
                }
            }
        });
    }

    // Get efficiency metrics data
    getEfficiencyMetricsData() {
        const stats = this.taskManager.getTaskStatistics();
        
        const labels = ['Completion Rate', 'Consistency', 'Volume', 'Quality', 'Speed'];
        
        const current = [
            stats.completionRate || 0,
            Math.min((stats.streakDays || 0) * 10, 100),
            Math.min((stats.averageTasksPerDay || 0) * 10, 100),
            85, // Placeholder for quality metric
            75  // Placeholder for speed metric
        ];
        
        const target = [90, 80, 70, 90, 85];
        
        return { labels, current, target };
    }

    // Refresh all charts
    refreshCharts() {
        Object.values(this.charts).forEach(chart => {
            if (chart) chart.destroy();
        });
        
        this.charts = {};
        this.renderAllCharts();
        this.showMessage('Analytics refreshed! 📊', 'success');
    }

    // Export analytics data
    exportAnalytics() {
        const analyticsData = {
            metrics: {
                totalTasks: this.taskManager.getTaskStatistics().totalTasks,
                completedTasks: this.taskManager.getTaskStatistics().completedTasks,
                completionRate: this.taskManager.getTaskStatistics().completionRate,
                productivityScore: this.calculateProductivityScore(this.taskManager.getTaskStatistics())
            },
            charts: {
                completionTrend: this.getCompletionTrendData(),
                priorityDistribution: this.taskManager.getTaskStatistics().priorityStats,
                categoryBreakdown: this.taskManager.getTaskStatistics().categoryStats,
                weeklyProductivity: this.getWeeklyProductivityData(),
                efficiencyMetrics: this.getEfficiencyMetricsData()
            },
            exportedAt: new Date().toISOString()
        };

        const content = JSON.stringify(analyticsData, null, 2);
        const blob = new Blob([content], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = `analytics-${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        
        URL.revokeObjectURL(url);
        this.showMessage('Analytics exported! 📈', 'success');
    }

    // Show message
    showMessage(message, type = 'info') {
        const messageElement = document.createElement('div');
        messageElement.className = `analytics-message fixed top-4 right-4 px-6 py-3 rounded-md shadow-lg z-50 ${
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

    // Setup event listeners
    setupEventListeners() {
        // Listen for task updates to refresh charts
        if (this.taskManager.onTasksUpdated) {
            const originalCallback = this.taskManager.onTasksUpdated;
            this.taskManager.onTasksUpdated = (tasks) => {
                originalCallback(tasks);
                setTimeout(() => this.refreshCharts(), 1000);
            };
        }
    }
}

// Initialize Analytics Dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    if (window.aiWorkflowAssistant) {
        window.analyticsDashboard = new AnalyticsDashboard(window.aiWorkflowAssistant);
    }
});
