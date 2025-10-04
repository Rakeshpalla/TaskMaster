// Enhanced Task Manager with Cloud Sync
// Integrates with authentication service for user-specific task management

class EnhancedTaskManager {
    constructor() {
        this.tasks = [];
        this.categories = ['Personal', 'Work', 'Shopping', 'Health', 'Learning', 'Other'];
        this.priorities = ['Low', 'Medium', 'High', 'Urgent'];
        this.cloudSyncEnabled = false;
        this.autoSaveInterval = null;
        this.onTasksUpdated = null;
        
        this.init();
    }

    // Initialize the enhanced task manager
    init() {
        try {
            // Load existing tasks
            this.loadTasks();
            
            // Setup auto-save
            this.setupAutoSave();
            
            // Setup event listeners
            this.setupEventListeners();
            
            // Initialize cloud sync if user is authenticated
            this.checkCloudSyncStatus();
            
            console.log('Enhanced Task Manager initialized successfully');
            
        } catch (error) {
            console.error('Failed to initialize Enhanced Task Manager:', error);
        }
    }

    // Check cloud sync status
    checkCloudSyncStatus() {
        if (window.authService && window.authService.isUserAuthenticated()) {
            this.enableCloudSync();
        } else {
            this.disableCloudSync();
        }
    }

    // Enable cloud sync
    enableCloudSync() {
        try {
            this.cloudSyncEnabled = true;
            
            // Start auto-save to cloud
            this.startCloudAutoSave();
            
            // Show sync status
            this.updateSyncStatus('Cloud sync enabled', 'success');
            
            console.log('Cloud sync enabled');
            
        } catch (error) {
            console.error('Error enabling cloud sync:', error);
        }
    }

    // Disable cloud sync
    disableCloudSync() {
        try {
            this.cloudSyncEnabled = false;
            
            // Stop auto-save to cloud
            this.stopCloudAutoSave();
            
            // Show sync status
            this.updateSyncStatus('Local storage only', 'info');
            
            console.log('Cloud sync disabled');
            
        } catch (error) {
            console.error('Error disabling cloud sync:', error);
        }
    }

    // Start cloud auto-save
    startCloudAutoSave() {
        if (this.autoSaveInterval) {
            clearInterval(this.autoSaveInterval);
        }
        
        // Auto-save every 30 seconds when cloud sync is enabled
        this.autoSaveInterval = setInterval(() => {
            this.saveTasksToCloud();
        }, 30000);
    }

    // Stop cloud auto-save
    stopCloudAutoSave() {
        if (this.autoSaveInterval) {
            clearInterval(this.autoSaveInterval);
            this.autoSaveInterval = null;
        }
    }

    // Save tasks to cloud
    async saveTasksToCloud() {
        try {
            if (!this.cloudSyncEnabled || !window.authService || !window.authService.isUserAuthenticated()) {
                return;
            }

            const currentUser = window.authService.getCurrentUser();
            if (!currentUser) {
                return;
            }

            // Save to cloud storage
            window.authService.saveUserTasks(currentUser.email, this.tasks);
            
            // Update sync status
            this.updateSyncStatus('Synced to cloud', 'success');
            
            // Trigger callback if set
            if (this.onTasksUpdated) {
                this.onTasksUpdated(this.tasks);
            }
            
        } catch (error) {
            console.error('Error saving tasks to cloud:', error);
            this.updateSyncStatus('Sync failed', 'error');
        }
    }

    // Load user tasks
    loadUserTasks(userTasks) {
        try {
            if (userTasks && Array.isArray(userTasks)) {
                this.tasks = userTasks;
                this.renderTasks();
                this.updateTaskCounts();
                this.updateSyncStatus('Tasks loaded from cloud', 'success');
            }
        } catch (error) {
            console.error('Error loading user tasks:', error);
        }
    }

    // Load tasks from local storage
    loadTasks() {
        try {
            const savedTasks = localStorage.getItem('tasks');
            if (savedTasks) {
                this.tasks = JSON.parse(savedTasks);
            }
        } catch (error) {
            console.error('Error loading tasks:', error);
            this.tasks = [];
        }
    }

    // Save tasks to local storage
    saveTasks() {
        try {
            localStorage.setItem('tasks', JSON.stringify(this.tasks));
            
            // Also save to cloud if enabled
            if (this.cloudSyncEnabled) {
                this.saveTasksToCloud();
            }
            
        } catch (error) {
            console.error('Error saving tasks:', error);
        }
    }

    // Add new task
    addTask(title, description = '', category = 'Personal', priority = 'Medium', dueDate = null) {
        try {
            const task = {
                id: this.generateTaskId(),
                title: title.trim(),
                description: description.trim(),
                category: category,
                priority: priority,
                dueDate: dueDate,
                completed: false,
                createdAt: new Date().toISOString(),
                completedAt: null,
                tags: [],
                notes: '',
                timeSpent: 0,
                estimatedTime: 0,
                recurring: false,
                recurringPattern: null,
                attachments: [],
                collaborators: [],
                progress: 0
            };

            this.tasks.push(task);
            this.saveTasks();
            this.renderTasks();
            this.updateTaskCounts();
            
            // Show success message
            this.showMessage(`Task "${title}" added successfully!`, 'success');
            
            return task;
            
        } catch (error) {
            console.error('Error adding task:', error);
            this.showMessage('Failed to add task. Please try again.', 'error');
            return null;
        }
    }

    // Update task
    updateTask(taskId, updates) {
        try {
            const taskIndex = this.tasks.findIndex(task => task.id === taskId);
            if (taskIndex === -1) {
                throw new Error('Task not found');
            }

            // Update task with new data
            this.tasks[taskIndex] = { ...this.tasks[taskIndex], ...updates };
            
            // Update timestamps
            if (updates.completed !== undefined) {
                if (updates.completed) {
                    this.tasks[taskIndex].completedAt = new Date().toISOString();
                } else {
                    this.tasks[taskIndex].completedAt = null;
                }
            }

            this.saveTasks();
            this.renderTasks();
            this.updateTaskCounts();
            
            return this.tasks[taskIndex];
            
        } catch (error) {
            console.error('Error updating task:', error);
            this.showMessage('Failed to update task. Please try again.', 'error');
            return null;
        }
    }

    // Delete task
    deleteTask(taskId) {
        try {
            const taskIndex = this.tasks.findIndex(task => task.id === taskId);
            if (taskIndex === -1) {
                throw new Error('Task not found');
            }

            const deletedTask = this.tasks[taskIndex];
            this.tasks.splice(taskIndex, 1);
            
            this.saveTasks();
            this.renderTasks();
            this.updateTaskCounts();
            
            // Show success message
            this.showMessage(`Task "${deletedTask.title}" deleted successfully!`, 'success');
            
            return true;
            
        } catch (error) {
            console.error('Error deleting task:', error);
            this.showMessage('Failed to delete task. Please try again.', 'error');
            return false;
        }
    }

    // Toggle task completion
    toggleTaskCompletion(taskId) {
        try {
            const task = this.tasks.find(t => t.id === taskId);
            if (!task) {
                throw new Error('Task not found');
            }

            const updates = {
                completed: !task.completed,
                completedAt: !task.completed ? new Date().toISOString() : null
            };

            this.updateTask(taskId, updates);
            
            // Show completion message
            if (updates.completed) {
                this.showMessage(`Great job! Task "${task.title}" completed! 🎉`, 'success');
            }
            
            return true;
            
        } catch (error) {
            console.error('Error toggling task completion:', error);
            return false;
        }
    }

    // Get tasks by filter
    getTasksByFilter(filter = {}) {
        try {
            let filteredTasks = [...this.tasks];

            // Filter by completion status
            if (filter.completed !== undefined) {
                filteredTasks = filteredTasks.filter(task => task.completed === filter.completed);
            }

            // Filter by category
            if (filter.category) {
                filteredTasks = filteredTasks.filter(task => task.category === filter.category);
            }

            // Filter by priority
            if (filter.priority) {
                filteredTasks = filteredTasks.filter(task => task.priority === filter.priority);
            }

            // Filter by due date
            if (filter.dueDate) {
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                
                filteredTasks = filteredTasks.filter(task => {
                    if (!task.dueDate) return false;
                    const dueDate = new Date(task.dueDate);
                    dueDate.setHours(0, 0, 0, 0);
                    return dueDate <= today;
                });
            }

            // Filter by search term
            if (filter.search) {
                const searchTerm = filter.search.toLowerCase();
                filteredTasks = filteredTasks.filter(task => 
                    task.title.toLowerCase().includes(searchTerm) ||
                    task.description.toLowerCase().includes(searchTerm) ||
                    task.category.toLowerCase().includes(searchTerm)
                );
            }

            // Sort tasks
            filteredTasks.sort((a, b) => {
                // Priority order: Urgent > High > Medium > Low
                const priorityOrder = { 'Urgent': 4, 'High': 3, 'Medium': 2, 'Low': 1 };
                const priorityDiff = priorityOrder[b.priority] - priorityOrder[a.priority];
                
                if (priorityDiff !== 0) return priorityDiff;
                
                // Then by due date (earliest first)
                if (a.dueDate && b.dueDate) {
                    return new Date(a.dueDate) - new Date(b.dueDate);
                }
                
                // Then by creation date (newest first)
                return new Date(b.createdAt) - new Date(a.createdAt);
            });

            return filteredTasks;
            
        } catch (error) {
            console.error('Error filtering tasks:', error);
            return [];
        }
    }

    // Get task statistics
    getTaskStatistics() {
        try {
            const totalTasks = this.tasks.length;
            const completedTasks = this.tasks.filter(task => task.completed).length;
            const pendingTasks = totalTasks - completedTasks;
            const overdueTasks = this.tasks.filter(task => {
                if (!task.dueDate || task.completed) return false;
                return new Date(task.dueDate) < new Date();
            }).length;

            const priorityStats = {};
            this.priorities.forEach(priority => {
                priorityStats[priority] = this.tasks.filter(task => task.priority === priority).length;
            });

            const categoryStats = {};
            this.categories.forEach(category => {
                categoryStats[category] = this.tasks.filter(task => task.category === category).length;
            });

            const completionRate = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

            return {
                totalTasks,
                completedTasks,
                pendingTasks,
                overdueTasks,
                completionRate: Math.round(completionRate * 100) / 100,
                priorityStats,
                categoryStats,
                averageTasksPerDay: this.calculateAverageTasksPerDay(),
                streakDays: this.calculateStreakDays()
            };
            
        } catch (error) {
            console.error('Error calculating task statistics:', error);
            return {};
        }
    }

    // Calculate average tasks per day
    calculateAverageTasksPerDay() {
        try {
            if (this.tasks.length === 0) return 0;

            const now = new Date();
            const firstTaskDate = new Date(this.tasks[0].createdAt);
            const daysDiff = Math.ceil((now - firstTaskDate) / (1000 * 60 * 60 * 24));
            
            return daysDiff > 0 ? Math.round((this.tasks.length / daysDiff) * 100) / 100 : this.tasks.length;
            
        } catch (error) {
            console.error('Error calculating average tasks per day:', error);
            return 0;
        }
    }

    // Calculate streak days
    calculateStreakDays() {
        try {
            let streak = 0;
            const today = new Date();
            today.setHours(0, 0, 0, 0);

            // Check last 30 days for completion streak
            for (let i = 0; i < 30; i++) {
                const checkDate = new Date(today);
                checkDate.setDate(today.getDate() - i);
                
                const tasksCompletedOnDate = this.tasks.filter(task => {
                    if (!task.completedAt) return false;
                    const completedDate = new Date(task.completedAt);
                    completedDate.setHours(0, 0, 0, 0);
                    return completedDate.getTime() === checkDate.getTime();
                });

                if (tasksCompletedOnDate.length > 0) {
                    streak++;
                } else {
                    break;
                }
            }

            return streak;
            
        } catch (error) {
            console.error('Error calculating streak days:', error);
            return 0;
        }
    }

    // Generate unique task ID
    generateTaskId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }

    // Render tasks in the UI
    renderTasks() {
        try {
            const taskList = document.getElementById('task-list');
            if (!taskList) return;

            const pendingTasks = this.getTasksByFilter({ completed: false });
            const completedTasks = this.getTasksByFilter({ completed: true });

            // Render pending tasks
            let pendingHTML = '';
            if (pendingTasks.length === 0) {
                pendingHTML = `
                    <div class="text-center py-8 text-gray-500">
                        <i class="fas fa-clipboard-list text-4xl mb-4"></i>
                        <p class="text-lg">No pending tasks</p>
                        <p class="text-sm">Add your first task to get started!</p>
                    </div>
                `;
            } else {
                pendingHTML = pendingTasks.map(task => this.createTaskHTML(task)).join('');
            }

            // Render completed tasks (limited to last 10)
            let completedHTML = '';
            if (completedTasks.length > 0) {
                const recentCompleted = completedTasks.slice(0, 10);
                completedHTML = `
                    <div class="completed-tasks mt-8">
                        <h3 class="text-lg font-semibold text-gray-300 mb-4 flex items-center">
                            <i class="fas fa-check-circle text-green-400 mr-2"></i>
                            Recently Completed (${completedTasks.length})
                        </h3>
                        <div class="space-y-2">
                            ${recentCompleted.map(task => this.createCompletedTaskHTML(task)).join('')}
                        </div>
                    </div>
                `;
            }

            taskList.innerHTML = pendingHTML + completedHTML;
            
        } catch (error) {
            console.error('Error rendering tasks:', error);
        }
    }

    // Create HTML for a single task
    createTaskHTML(task) {
        const dueDate = task.dueDate ? new Date(task.dueDate) : null;
        const isOverdue = dueDate && dueDate < new Date() && !task.completed;
        const priorityColors = {
            'Low': 'bg-blue-500',
            'Medium': 'bg-yellow-500',
            'High': 'bg-orange-500',
            'Urgent': 'bg-red-500'
        };

        return `
            <div class="task-item bg-gray-700 rounded-lg p-4 mb-3 border-l-4 ${isOverdue ? 'border-red-500' : 'border-gray-600'} hover:bg-gray-600 transition duration-200" data-task-id="${task.id}">
                <div class="flex items-start space-x-3">
                    <button onclick="enhancedTaskManager.toggleTaskCompletion('${task.id}')" 
                            class="task-checkbox mt-1 w-5 h-5 rounded-full border-2 border-gray-400 hover:border-orange-400 transition duration-200 flex-shrink-0">
                        ${task.completed ? '<i class="fas fa-check text-orange-400 text-xs"></i>' : ''}
                    </button>
                    
                    <div class="flex-1 min-w-0">
                        <div class="flex items-center space-x-2 mb-2">
                            <h3 class="task-title text-orange-100 font-medium ${task.completed ? 'line-through text-gray-500' : ''}">${task.title}</h3>
                            <span class="priority-badge ${priorityColors[task.priority]} text-white text-xs px-2 py-1 rounded-full">${task.priority}</span>
                            <span class="category-badge bg-gray-600 text-gray-300 text-xs px-2 py-1 rounded-full">${task.category}</span>
                        </div>
                        
                        ${task.description ? `<p class="task-description text-gray-400 text-sm mb-2">${task.description}</p>` : ''}
                        
                        <div class="flex items-center space-x-4 text-xs text-gray-500">
                            ${dueDate ? `
                                <span class="flex items-center ${isOverdue ? 'text-red-400' : ''}">
                                    <i class="fas fa-calendar-alt mr-1"></i>
                                    ${isOverdue ? 'Overdue: ' : 'Due: '}${dueDate.toLocaleDateString()}
                                </span>
                            ` : ''}
                            <span class="flex items-center">
                                <i class="fas fa-clock mr-1"></i>
                                Created: ${new Date(task.createdAt).toLocaleDateString()}
                            </span>
                        </div>
                    </div>
                    
                    <div class="flex items-center space-x-2">
                        <button onclick="enhancedTaskManager.editTask('${task.id}')" 
                                class="text-blue-400 hover:text-blue-300 p-2 rounded hover:bg-gray-600 transition duration-200"
                                title="Edit task">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button onclick="enhancedTaskManager.deleteTask('${task.id}')" 
                                class="text-red-400 hover:text-red-300 p-2 rounded hover:bg-gray-600 transition duration-200"
                                title="Delete task">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    // Create HTML for completed task
    createCompletedTaskHTML(task) {
        return `
            <div class="completed-task bg-gray-800 rounded p-3 text-sm text-gray-400">
                <div class="flex items-center justify-between">
                    <span class="line-through">${task.title}</span>
                    <span class="text-xs">${new Date(task.completedAt).toLocaleDateString()}</span>
                </div>
            </div>
        `;
    }

    // Update task counts
    updateTaskCounts() {
        try {
            const stats = this.getTaskStatistics();
            
            // Update task count display
            const taskCountElement = document.getElementById('task-count');
            if (taskCountElement) {
                taskCountElement.textContent = `${stats.pendingTasks} pending, ${stats.completedTasks} completed`;
            }
            
            // Update progress bar
            const progressBar = document.getElementById('progress-bar');
            if (progressBar) {
                progressBar.style.width = `${stats.completionRate}%`;
                progressBar.setAttribute('aria-valuenow', stats.completionRate);
            }
            
            // Update progress text
            const progressText = document.getElementById('progress-text');
            if (progressText) {
                progressText.textContent = `${Math.round(stats.completionRate)}% Complete`;
            }
            
        } catch (error) {
            console.error('Error updating task counts:', error);
        }
    }

    // Update sync status
    updateSyncStatus(message, type = 'info') {
        try {
            const syncStatus = document.getElementById('sync-status');
            if (!syncStatus) return;

            const typeColors = {
                'success': 'text-green-400',
                'error': 'text-red-400',
                'warning': 'text-yellow-400',
                'info': 'text-blue-400'
            };

            syncStatus.className = `sync-status text-sm ${typeColors[type] || typeColors.info} flex items-center`;
            syncStatus.innerHTML = `
                <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-triangle' : 'info-circle'} mr-2"></i>
                ${message}
            `;
            
        } catch (error) {
            console.error('Error updating sync status:', error);
        }
    }

    // Show message
    showMessage(message, type = 'info') {
        try {
            const messageElement = document.createElement('div');
            messageElement.className = `task-message fixed top-4 right-4 px-6 py-3 rounded-md shadow-lg z-50 ${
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
            
        } catch (error) {
            console.error('Error showing message:', error);
        }
    }

    // Setup auto-save
    setupAutoSave() {
        // Auto-save to local storage every 5 seconds
        setInterval(() => {
            this.saveTasks();
        }, 5000);
    }

    // Setup event listeners
    setupEventListeners() {
        // Listen for authentication state changes
        if (window.authService) {
            window.authService.onAuthStateChanged = (isAuthenticated) => {
                if (isAuthenticated) {
                    this.enableCloudSync();
                } else {
                    this.disableCloudSync();
                }
            };
        }
    }

    // Edit task (placeholder for future implementation)
    editTask(taskId) {
        // This would open an edit modal/form
        console.log('Edit task:', taskId);
        this.showMessage('Edit functionality coming soon!', 'info');
    }

    // Get all tasks
    getAllTasks() {
        return [...this.tasks];
    }

    // Clear all completed tasks
    clearCompletedTasks() {
        try {
            const completedCount = this.tasks.filter(task => task.completed).length;
            this.tasks = this.tasks.filter(task => !task.completed);
            
            this.saveTasks();
            this.renderTasks();
            this.updateTaskCounts();
            
            this.showMessage(`${completedCount} completed tasks cleared!`, 'success');
            
        } catch (error) {
            console.error('Error clearing completed tasks:', error);
            this.showMessage('Failed to clear completed tasks.', 'error');
        }
    }

    // Export tasks
    exportTasks(format = 'json') {
        try {
            const data = {
                tasks: this.tasks,
                exportDate: new Date().toISOString(),
                totalTasks: this.tasks.length,
                completedTasks: this.tasks.filter(task => task.completed).length
            };

            let content, filename, mimeType;

            if (format === 'json') {
                content = JSON.stringify(data, null, 2);
                filename = `tasks_${new Date().toISOString().split('T')[0]}.json`;
                mimeType = 'application/json';
            } else if (format === 'csv') {
                content = this.convertToCSV(data.tasks);
                filename = `tasks_${new Date().toISOString().split('T')[0]}.csv`;
                mimeType = 'text/csv';
            }

            const blob = new Blob([content], { type: mimeType });
            const url = URL.createObjectURL(blob);
            
            const a = document.createElement('a');
            a.href = url;
            a.download = filename;
            a.click();
            
            URL.revokeObjectURL(url);
            
            this.showMessage(`Tasks exported successfully as ${format.toUpperCase()}!`, 'success');
            
        } catch (error) {
            console.error('Error exporting tasks:', error);
            this.showMessage('Failed to export tasks.', 'error');
        }
    }

    // Convert tasks to CSV
    convertToCSV(tasks) {
        const headers = ['Title', 'Description', 'Category', 'Priority', 'Due Date', 'Completed', 'Created At'];
        const csvContent = [
            headers.join(','),
            ...tasks.map(task => [
                `"${task.title}"`,
                `"${task.description}"`,
                task.category,
                task.priority,
                task.dueDate || '',
                task.completed ? 'Yes' : 'No',
                task.createdAt
            ].join(','))
        ];
        
        return csvContent.join('\n');
    }
}

// Initialize enhanced task manager when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.enhancedTaskManager = new EnhancedTaskManager();
});
