// Daily Task Manager - Production Ready Application Logic

class TaskManager {
    constructor() {
        this.tasks = [];
        this.deletedTasks = [];
        this.currentFilter = 'all';
        this.priorityChart = null;
        this.isInitialized = false;
        this.errorCount = 0;
        this.maxRetries = 3;
        this.init();
    }

    // Initialize the application
    async init() {
        try {
            this.showLoadingScreen();
            
            // Load data with retry mechanism
            await this.loadDataWithRetry();
            
            this.setupEventListeners();
            this.createPriorityChart();
            this.renderTasks();
            this.updateDashboard();
            this.showEmptyState();
            
            this.isInitialized = true;
            this.hideLoadingScreen();
            this.showApp();
            
            // Register service worker for updates
            this.registerServiceWorker();
            
        } catch (error) {
            console.error('Initialization failed:', error);
            this.showErrorBoundary('Failed to initialize application');
        }
    }

    // Load data with retry mechanism
    async loadDataWithRetry() {
        for (let attempt = 1; attempt <= this.maxRetries; attempt++) {
            try {
                this.tasks = this.loadTasks();
                this.deletedTasks = this.loadDeletedTasks();
                return;
            } catch (error) {
                console.warn(`Data loading attempt ${attempt} failed:`, error);
                if (attempt === this.maxRetries) {
                    throw new Error('Failed to load data after multiple attempts');
                }
                // Wait before retry
                await new Promise(resolve => setTimeout(resolve, 1000 * attempt));
            }
        }
    }

    // Load tasks from localStorage
    loadTasks() {
        try {
            const tasks = localStorage.getItem('tasks');
            return tasks ? JSON.parse(tasks) : [];
        } catch (error) {
            console.error('Error loading tasks:', error);
            return [];
        }
    }

    // Load deleted tasks from localStorage
    loadDeletedTasks() {
        try {
            const deletedTasks = localStorage.getItem('deletedTasks');
            return deletedTasks ? JSON.parse(deletedTasks) : [];
        } catch (error) {
            console.error('Error loading deleted tasks:', error);
            return [];
        }
    }

    // Save tasks to localStorage
    saveTasks() {
        try {
            localStorage.setItem('tasks', JSON.stringify(this.tasks));
        } catch (error) {
            console.error('Error saving tasks:', error);
            this.showErrorMessage('Failed to save tasks');
        }
    }

    // Save deleted tasks to localStorage
    saveDeletedTasks() {
        try {
            localStorage.setItem('deletedTasks', JSON.stringify(this.deletedTasks));
        } catch (error) {
            console.error('Error saving deleted tasks:', error);
            this.showErrorMessage('Failed to save deleted tasks');
        }
    }

    // UI State Management Methods
    showLoadingScreen() {
        const loadingScreen = document.getElementById('loading-screen');
        if (loadingScreen) {
            loadingScreen.style.display = 'flex';
        }
    }

    hideLoadingScreen() {
        const loadingScreen = document.getElementById('loading-screen');
        if (loadingScreen) {
            loadingScreen.style.display = 'none';
        }
    }

    showApp() {
        const app = document.getElementById('app');
        if (app) {
            app.style.display = 'block';
            // Trigger reflow for smooth transition
            app.offsetHeight;
            app.classList.add('loaded');
        }
    }

    showErrorBoundary(message) {
        const errorBoundary = document.getElementById('error-boundary');
        const errorMessage = errorBoundary?.querySelector('p');
        if (errorBoundary && errorMessage) {
            errorMessage.textContent = message;
            errorBoundary.classList.remove('hidden');
        }
    }

    hideErrorBoundary() {
        const errorBoundary = document.getElementById('error-boundary');
        if (errorBoundary) {
            errorBoundary.classList.add('hidden');
        }
    }

    // Service Worker Registration
    registerServiceWorker() {
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.ready.then(registration => {
                // Check for updates
                registration.update();
                
                // Listen for updates
                registration.addEventListener('updatefound', () => {
                    const newWorker = registration.installing;
                    newWorker.addEventListener('statechange', () => {
                        if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                            this.showUpdateNotification();
                        }
                    });
                });
            });
        }
    }

    showUpdateNotification() {
        const notification = document.createElement('div');
        notification.className = 'fixed bottom-4 right-4 bg-orange-600 text-white px-6 py-3 rounded-md shadow-lg z-50';
        notification.innerHTML = `
            <div class="flex items-center justify-between">
                <span>New version available!</span>
                <button onclick="this.parentElement.parentElement.remove(); location.reload();" 
                        class="ml-4 bg-orange-700 hover:bg-orange-800 px-3 py-1 rounded text-sm">
                    Update
                </button>
            </div>
        `;
        document.body.appendChild(notification);
        
        // Auto-remove after 10 seconds
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 10000);
    }

    // Generate unique ID for tasks
    generateId() {
        try {
            return Date.now().toString(36) + Math.random().toString(36).substr(2);
        } catch (error) {
            console.error('Error generating ID:', error);
            // Fallback ID generation
            return 'task_' + Math.random().toString(36).substr(2, 9);
        }
    }

    // Analytics tracking
    trackEvent(eventName, properties = {}) {
        try {
            // Basic analytics tracking
            const event = {
                event: eventName,
                timestamp: new Date().toISOString(),
                properties: {
                    ...properties,
                    userAgent: navigator.userAgent,
                    screenSize: `${screen.width}x${screen.height}`,
                    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
                }
            };
            
            // Store analytics locally (in production, you'd send to analytics service)
            const analytics = JSON.parse(localStorage.getItem('analytics') || '[]');
            analytics.push(event);
            
            // Keep only last 100 events to prevent storage bloat
            if (analytics.length > 100) {
                analytics.splice(0, analytics.length - 100);
            }
            
            localStorage.setItem('analytics', JSON.stringify(analytics));
            
        } catch (error) {
            console.error('Analytics tracking failed:', error);
        }
    }

    // Add new task
    addTask(taskData) {
        try {
            // Input validation
            if (!taskData.title || !taskData.title.trim()) {
                this.showErrorMessage('Task title is required');
                return;
            }

            if (taskData.title.length > 100) {
                this.showErrorMessage('Task title must be less than 100 characters');
                return;
            }

            if (taskData.description && taskData.description.length > 500) {
                this.showErrorMessage('Task description must be less than 500 characters');
                return;
            }

            const task = {
                id: this.generateId(),
                title: taskData.title.trim(),
                description: taskData.description.trim(),
                priority: taskData.priority,
                completed: false,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            };

            this.tasks.unshift(task);
            this.saveTasks();
            this.renderTasks();
            this.updateDashboard();
            this.showEmptyState();
            this.showSuccessMessage('Task added successfully!');
            
            // Track analytics
            this.trackEvent('task_created', { priority: task.priority });
            
        } catch (error) {
            console.error('Error adding task:', error);
            this.showErrorMessage('Failed to add task. Please try again.');
        }
    }

    // Update existing task
    updateTask(taskId, taskData) {
        try {
            // Input validation
            if (!taskData.title || !taskData.title.trim()) {
                this.showErrorMessage('Task title is required');
                return;
            }

            if (taskData.title.length > 100) {
                this.showErrorMessage('Task title must be less than 100 characters');
                return;
            }

            if (taskData.description && taskData.description.length > 500) {
                this.showErrorMessage('Task description must be less than 500 characters');
                return;
            }

            const taskIndex = this.tasks.findIndex(task => task.id === taskId);
            if (taskIndex !== -1) {
                this.tasks[taskIndex] = {
                    ...this.tasks[taskIndex],
                    title: taskData.title.trim(),
                    description: taskData.description.trim(),
                    priority: taskData.priority,
                    updatedAt: new Date().toISOString()
                };
                this.saveTasks();
                this.renderTasks();
                this.showSuccessMessage('Task updated successfully!');
                
                // Track analytics
                this.trackEvent('task_updated', { priority: taskData.priority });
            } else {
                this.showErrorMessage('Task not found');
            }
        } catch (error) {
            console.error('Error updating task:', error);
            this.showErrorMessage('Failed to update task. Please try again.');
        }
    }

    // Delete task (move to deleted tasks)
    deleteTask(taskId) {
        try {
            if (confirm('Are you sure you want to delete this task? You can restore it later from the deleted tasks.')) {
                const taskIndex = this.tasks.findIndex(task => task.id === taskId);
                if (taskIndex !== -1) {
                    const deletedTask = {
                        ...this.tasks[taskIndex],
                        deletedAt: new Date().toISOString(),
                        deletedBy: 'User' // In a real app, this would be the actual user
                    };
                    
                    this.deletedTasks.unshift(deletedTask);
                    this.tasks.splice(taskIndex, 1);
                    
                    this.saveTasks();
                    this.saveDeletedTasks();
                    this.renderTasks();
                    this.updateDashboard();
                    this.showEmptyState();
                    this.showSuccessMessage('Task moved to deleted tasks! (Press Ctrl+Z to undo)');
                    
                    // Track analytics
                    this.trackEvent('task_deleted', { priority: deletedTask.priority });
                } else {
                    this.showErrorMessage('Task not found');
                }
            }
        } catch (error) {
            console.error('Error deleting task:', error);
            this.showErrorMessage('Failed to delete task. Please try again.');
        }
    }

    // Restore deleted task
    restoreTask(taskId) {
        if (confirm('Are you sure you want to restore this task?')) {
            const taskIndex = this.deletedTasks.findIndex(task => task.id === taskId);
            if (taskIndex !== -1) {
                const restoredTask = { ...this.deletedTasks[taskIndex] };
                delete restoredTask.deletedAt;
                delete restoredTask.deletedBy;
                
                this.tasks.unshift(restoredTask);
                this.deletedTasks.splice(taskIndex, 1);
                
                this.saveTasks();
                this.saveDeletedTasks();
                this.renderDeletedTasks();
                this.renderTasks();
                this.updateDashboard();
                this.showSuccessMessage('Task restored successfully!');
            }
        }
    }

    // Permanently delete task
    permanentlyDeleteTask(taskId) {
        if (confirm('Are you sure you want to permanently delete this task? This action cannot be undone.')) {
            this.deletedTasks = this.deletedTasks.filter(task => task.id !== taskId);
            this.saveDeletedTasks();
            this.renderDeletedTasks();
            this.showSuccessMessage('Task permanently deleted!');
        }
    }

    // Bulk restore tasks
    bulkRestoreTasks() {
        if (this.deletedTasks.length === 0) {
            this.showErrorMessage('No deleted tasks to restore.');
            return;
        }

        if (confirm(`Are you sure you want to restore all ${this.deletedTasks.length} deleted tasks?`)) {
            const restoredTasks = this.deletedTasks.map(task => {
                const { deletedAt, deletedBy, ...restoredTask } = task;
                return restoredTask;
            });
            
            this.tasks.unshift(...restoredTasks);
            this.deletedTasks = [];
            
            this.saveTasks();
            this.saveDeletedTasks();
            this.renderDeletedTasks();
            this.renderTasks();
            this.updateDashboard();
            this.showSuccessMessage(`Successfully restored ${restoredTasks.length} tasks!`);
        }
    }

    // Clear all deleted tasks
    clearAllDeletedTasks() {
        if (this.deletedTasks.length === 0) {
            this.showErrorMessage('No deleted tasks to clear.');
            return;
        }

        if (confirm(`Are you sure you want to permanently delete all ${this.deletedTasks.length} deleted tasks? This action cannot be undone.`)) {
            this.deletedTasks = [];
            this.saveDeletedTasks();
            this.renderDeletedTasks();
            this.showSuccessMessage('All deleted tasks have been permanently removed!');
        }
    }

    // Undo last deletion
    undoLastDeletion() {
        if (this.deletedTasks.length === 0) {
            this.showErrorMessage('No deleted tasks to undo.');
            return;
        }

        const lastDeletedTask = this.deletedTasks[0];
        if (confirm(`Are you sure you want to restore "${lastDeletedTask.title}"?`)) {
            this.restoreTask(lastDeletedTask.id);
        }
    }

    // Get recent deletions (last 5)
    getRecentDeletions() {
        return this.deletedTasks.slice(0, 5);
    }

    // Show error message
    showErrorMessage(message) {
        // Remove existing error message
        const existingMessage = document.querySelector('.error-message');
        if (existingMessage) {
            existingMessage.remove();
        }

        // Create new error message
        const errorMessage = document.createElement('div');
        errorMessage.className = 'error-message fixed top-4 right-4 bg-red-600 text-white px-6 py-3 rounded-md shadow-lg z-50';
        errorMessage.innerHTML = `
            <div class="flex items-center">
                <i class="fas fa-exclamation-triangle mr-2"></i>
                <span>${message}</span>
            </div>
        `;

        document.body.appendChild(errorMessage);

        // Remove message after 3 seconds
        setTimeout(() => {
            errorMessage.remove();
        }, 3000);
    }

    // Show deleted tasks modal
    showDeletedTasksModal() {
        const modal = document.getElementById('deleted-tasks-modal');
        modal.classList.add('modal-show');
        this.renderDeletedTasks();
    }

    // Hide deleted tasks modal
    hideDeletedTasksModal() {
        const modal = document.getElementById('deleted-tasks-modal');
        modal.classList.remove('modal-show');
    }

    // Render deleted tasks
    renderDeletedTasks() {
        const deletedTaskList = document.getElementById('deleted-task-list');
        
        if (this.deletedTasks.length === 0) {
            deletedTaskList.innerHTML = `
                <div class="text-center py-8">
                    <i class="fas fa-trash-alt text-gray-500 text-4xl mb-4"></i>
                    <h3 class="text-lg font-semibold text-gray-400 mb-2">No deleted tasks</h3>
                    <p class="text-gray-500">Deleted tasks will appear here.</p>
                </div>
            `;
            return;
        }

        deletedTaskList.innerHTML = this.deletedTasks.map(task => this.createDeletedTaskCard(task)).join('');
    }

    // Create deleted task card HTML
    createDeletedTaskCard(task) {
        const priorityColors = {
            high: 'priority-high',
            medium: 'priority-medium',
            low: 'priority-low'
        };

        const priorityIcons = {
            high: 'fas fa-exclamation-triangle',
            medium: 'fas fa-minus-circle',
            low: 'fas fa-arrow-down'
        };

        return `
            <div class="task-card rounded-lg shadow-md p-4 bg-gray-700 border-l-4 border-red-500" data-task-id="${task.id}">
                <div class="flex items-start justify-between">
                    <div class="flex items-start space-x-3 flex-1">
                        <div class="mt-1 flex-shrink-0">
                            <i class="fas fa-trash-alt text-red-400 text-lg"></i>
                        </div>
                        <div class="flex-1 min-w-0">
                            <h3 class="task-title text-base font-semibold text-orange-100 mb-1">
                                ${this.escapeHtml(task.title)}
                            </h3>
                            ${task.description ? `<p class="text-gray-300 mb-2 text-sm">${this.escapeHtml(task.description)}</p>` : ''}
                            <div class="flex items-center space-x-3 text-xs text-gray-400">
                                <span class="priority-badge ${priorityColors[task.priority]}">
                                    <i class="${priorityIcons[task.priority]} mr-1"></i>
                                    ${task.priority}
                                </span>
                                <span>
                                    <i class="fas fa-calendar-alt mr-1"></i>
                                    Created: ${this.formatDate(task.createdAt)}
                                </span>
                                <span>
                                    <i class="fas fa-trash mr-1"></i>
                                    Deleted: ${this.formatDate(task.deletedAt)}
                                </span>
                                <span>
                                    <i class="fas fa-user mr-1"></i>
                                    ${task.deletedBy}
                                </span>
                            </div>
                        </div>
                    </div>
                    <div class="flex items-center space-x-1 ml-3">
                        <button onclick="taskManager.restoreTask('${task.id}')" 
                                class="text-green-400 hover:text-green-300 p-1 rounded hover:bg-gray-600 transition duration-200"
                                title="Restore task">
                            <i class="fas fa-undo text-sm"></i>
                        </button>
                        <button onclick="taskManager.permanentlyDeleteTask('${task.id}')" 
                                class="text-red-400 hover:text-red-300 p-1 rounded hover:bg-gray-600 transition duration-200"
                                title="Permanently delete">
                            <i class="fas fa-trash-alt text-sm"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    // Toggle task completion status
    toggleTaskCompletion(taskId) {
        try {
            const task = this.tasks.find(task => task.id === taskId);
            if (task) {
                task.completed = !task.completed;
                task.updatedAt = new Date().toISOString();
                this.saveTasks();
                this.renderTasks();
                this.updateDashboard();
                
                // Track analytics
                this.trackEvent('task_completion_toggled', { 
                    completed: task.completed,
                    priority: task.priority 
                });
            } else {
                this.showErrorMessage('Task not found');
            }
        } catch (error) {
            console.error('Error toggling task completion:', error);
            this.showErrorMessage('Failed to update task status. Please try again.');
        }
    }

    // Filter tasks
    filterTasks(filter) {
        this.currentFilter = filter;
        this.renderTasks();
        this.updateFilterButtons();
    }

    // Get filtered tasks
    getFilteredTasks() {
        switch (this.currentFilter) {
            case 'completed':
                return this.tasks.filter(task => task.completed);
            case 'pending':
                return this.tasks.filter(task => !task.completed);
            default:
                return this.tasks;
        }
    }

    // Render tasks to DOM
    renderTasks() {
        const taskList = document.getElementById('task-list');
        const filteredTasks = this.getFilteredTasks();

        if (filteredTasks.length === 0) {
            taskList.innerHTML = `
                <div class="text-center py-8">
                    <i class="fas fa-search text-gray-500 text-4xl mb-4"></i>
                    <h3 class="text-lg font-semibold text-gray-400 mb-2">No tasks found</h3>
                    <p class="text-gray-500">Try adjusting your filter or add a new task.</p>
                </div>
            `;
            return;
        }

        taskList.innerHTML = filteredTasks.map(task => this.createTaskCard(task)).join('');
    }

    // Create task card HTML
    createTaskCard(task) {
        const priorityColors = {
            high: 'priority-high',
            medium: 'priority-medium',
            low: 'priority-low'
        };

        const priorityIcons = {
            high: 'fas fa-exclamation-triangle',
            medium: 'fas fa-minus-circle',
            low: 'fas fa-arrow-down'
        };

        return `
            <div class="task-card rounded-lg shadow-md p-4 ${task.completed ? 'task-completed' : ''}" data-task-id="${task.id}">
                <div class="flex items-start justify-between">
                    <div class="flex items-start space-x-3 flex-1">
                        <button onclick="taskManager.toggleTaskCompletion('${task.id}')" 
                                class="mt-1 flex-shrink-0">
                            <i class="fas ${task.completed ? 'fa-check-circle text-green-400' : 'fa-circle text-gray-500'} text-lg hover:text-green-400 transition duration-200"></i>
                        </button>
                        <div class="flex-1 min-w-0">
                            <h3 class="task-title text-base font-semibold text-orange-100 mb-1 ${task.completed ? 'line-through' : ''}">
                                ${this.escapeHtml(task.title)}
                            </h3>
                            ${task.description ? `<p class="text-gray-300 mb-2 text-sm">${this.escapeHtml(task.description)}</p>` : ''}
                            <div class="flex items-center space-x-3 text-xs text-gray-400">
                                <span class="priority-badge ${priorityColors[task.priority]}">
                                    <i class="${priorityIcons[task.priority]} mr-1"></i>
                                    ${task.priority}
                                </span>
                                <span>
                                    <i class="fas fa-calendar-alt mr-1"></i>
                                    ${this.formatDate(task.createdAt)}
                                </span>
                            </div>
                        </div>
                    </div>
                    <div class="flex items-center space-x-1 ml-3">
                        <button onclick="taskManager.editTask('${task.id}')" 
                                class="text-orange-400 hover:text-orange-300 p-1 rounded hover:bg-gray-700 transition duration-200"
                                title="Edit task">
                            <i class="fas fa-edit text-sm"></i>
                        </button>
                        <button onclick="taskManager.deleteTask('${task.id}')" 
                                class="text-red-400 hover:text-red-300 p-1 rounded hover:bg-gray-700 transition duration-200"
                                title="Delete task">
                            <i class="fas fa-trash text-sm"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    // Edit task (open modal)
    editTask(taskId) {
        const task = this.tasks.find(task => task.id === taskId);
        if (task) {
            document.getElementById('edit-task-id').value = task.id;
            document.getElementById('edit-task-title').value = task.title;
            document.getElementById('edit-task-description').value = task.description;
            document.getElementById('edit-task-priority').value = task.priority;
            this.showModal();
        }
    }

    // Show modal
    showModal() {
        const modal = document.getElementById('edit-modal');
        modal.classList.add('modal-show');
        document.getElementById('edit-task-title').focus();
    }

    // Hide modal
    hideModal() {
        const modal = document.getElementById('edit-modal');
        modal.classList.remove('modal-show');
    }

    // Create priority chart
    createPriorityChart() {
        try {
            const canvas = document.getElementById('priorityChart');
            if (!canvas) {
                console.warn('Priority chart canvas not found');
                return;
            }

            const ctx = canvas.getContext('2d');
            if (!ctx) {
                console.warn('Could not get 2D context for chart');
                return;
            }
            
            this.priorityChart = new Chart(ctx, {
                type: 'doughnut',
                data: {
                    labels: ['High Priority', 'Medium Priority', 'Low Priority'],
                    datasets: [{
                        data: [0, 0, 0],
                        backgroundColor: [
                            '#ef4444', // Red for high priority
                            '#eab308', // Yellow for medium priority
                            '#22c55e'  // Green for low priority
                        ],
                        borderColor: [
                            '#dc2626',
                            '#ca8a04',
                            '#16a34a'
                        ],
                        borderWidth: 2,
                        hoverBackgroundColor: [
                            '#f87171',
                            '#facc15',
                            '#4ade80'
                        ]
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            display: false
                        },
                        tooltip: {
                            backgroundColor: '#1f2937',
                            titleColor: '#f97316',
                            bodyColor: '#e5e7eb',
                            borderColor: '#374151',
                            borderWidth: 1,
                            callbacks: {
                                label: function(context) {
                                    const label = context.label || '';
                                    const value = context.parsed;
                                    const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                    const percentage = total > 0 ? Math.round((value / total) * 100) : 0;
                                    return `${label}: ${value} (${percentage}%)`;
                                }
                            }
                        }
                    },
                    cutout: '60%',
                    animation: {
                        animateRotate: true,
                        animateScale: true
                    }
                }
            });

            // Add center text plugin
            Chart.register({
                id: 'centerText',
                beforeDraw: function(chart) {
                    const width = chart.width;
                    const height = chart.height;
                    const ctx = chart.ctx;
                    
                    ctx.restore();
                    const total = chart.data.datasets[0].data.reduce((a, b) => a + b, 0);
                    
                    ctx.font = '16px Arial';
                    ctx.fillStyle = '#f97316';
                    ctx.textAlign = 'center';
                    ctx.textBaseline = 'middle';
                    
                    const centerX = width / 2;
                    const centerY = height / 2;
                    
                    ctx.fillText(total.toString(), centerX, centerY - 10);
                    ctx.font = '12px Arial';
                    ctx.fillStyle = '#9ca3af';
                    ctx.fillText('Total Tasks', centerX, centerY + 10);
                    
                    ctx.save();
                }
            });

            // Track chart creation
            this.trackEvent('chart_created');
            
        } catch (error) {
            console.error('Error creating priority chart:', error);
            this.showErrorMessage('Failed to create chart. Please refresh the page.');
        }
    }

    // Update priority chart
    updatePriorityChart() {
        if (!this.priorityChart) return;

        const highPriority = this.tasks.filter(task => task.priority === 'high').length;
        const mediumPriority = this.tasks.filter(task => task.priority === 'medium').length;
        const lowPriority = this.tasks.filter(task => task.priority === 'low').length;

        this.priorityChart.data.datasets[0].data = [highPriority, mediumPriority, lowPriority];
        this.priorityChart.update('active');
    }

    // Update dashboard statistics
    updateDashboard() {
        const totalTasks = this.tasks.length;
        const completedTasks = this.tasks.filter(task => task.completed).length;
        const pendingTasks = totalTasks - completedTasks;
        const highPriorityTasks = this.tasks.filter(task => task.priority === 'high').length;
        const deletedTasksCount = this.deletedTasks.length;

        document.getElementById('total-tasks').textContent = totalTasks;
        document.getElementById('completed-tasks').textContent = completedTasks;
        document.getElementById('pending-tasks').textContent = pendingTasks;
        document.getElementById('high-priority-tasks').textContent = highPriorityTasks;
        
        // Update deleted tasks count in the button
        const deletedButton = document.querySelector('button[onclick="taskManager.showDeletedTasksModal()"]');
        if (deletedButton) {
            const icon = deletedButton.querySelector('i');
            const text = deletedButton.querySelector('span') || document.createElement('span');
            text.textContent = `Deleted (${deletedTasksCount})`;
            if (!deletedButton.querySelector('span')) {
                deletedButton.appendChild(text);
            }
        }
        
        // Update the priority chart
        this.updatePriorityChart();
    }

    // Show/hide empty state
    showEmptyState() {
        const emptyState = document.getElementById('empty-state');
        const taskList = document.getElementById('task-list');
        
        if (this.tasks.length === 0) {
            emptyState.style.display = 'block';
            taskList.style.display = 'none';
        } else {
            emptyState.style.display = 'none';
            taskList.style.display = 'block';
        }
    }

    // Update filter buttons
    updateFilterButtons() {
        const filterButtons = document.querySelectorAll('.filter-btn');
        filterButtons.forEach(btn => {
            btn.classList.remove('active', 'bg-orange-600', 'text-white');
            btn.classList.add('bg-gray-700', 'text-gray-300');
        });

        const activeButton = document.getElementById(`filter-${this.currentFilter}`);
        if (activeButton) {
            activeButton.classList.remove('bg-gray-700', 'text-gray-300');
            activeButton.classList.add('active');
        }
    }

    // Show success message
    showSuccessMessage(message) {
        // Remove existing success message
        const existingMessage = document.querySelector('.success-message');
        if (existingMessage) {
            existingMessage.remove();
        }

        // Create new success message
        const successMessage = document.createElement('div');
        successMessage.className = 'success-message fixed top-4 right-4 bg-orange-600 text-white px-6 py-3 rounded-md shadow-lg z-50';
        successMessage.innerHTML = `
            <div class="flex items-center">
                <i class="fas fa-check-circle mr-2"></i>
                <span>${message}</span>
            </div>
        `;

        document.body.appendChild(successMessage);

        // Remove message after 3 seconds
        setTimeout(() => {
            successMessage.remove();
        }, 3000);
    }

    // Utility functions
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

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
        // Task form submission
        document.getElementById('task-form').addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(e.target);
            const taskData = {
                title: formData.get('title'),
                description: formData.get('description'),
                priority: formData.get('priority')
            };
            this.addTask(taskData);
            e.target.reset();
        });

        // Edit form submission
        document.getElementById('edit-form').addEventListener('submit', (e) => {
            e.preventDefault();
            const taskId = document.getElementById('edit-task-id').value;
            const taskData = {
                title: document.getElementById('edit-task-title').value,
                description: document.getElementById('edit-task-description').value,
                priority: document.getElementById('edit-task-priority').value
            };
            this.updateTask(taskId, taskData);
            this.hideModal();
        });

        // Filter buttons
        document.getElementById('filter-all').addEventListener('click', () => this.filterTasks('all'));
        document.getElementById('filter-pending').addEventListener('click', () => this.filterTasks('pending'));
        document.getElementById('filter-completed').addEventListener('click', () => this.filterTasks('completed'));

        // Modal close buttons
        document.getElementById('close-modal').addEventListener('click', () => this.hideModal());
        document.getElementById('cancel-edit').addEventListener('click', () => this.hideModal());

        // Deleted tasks modal close buttons
        document.getElementById('close-deleted-modal').addEventListener('click', () => this.hideDeletedTasksModal());
        document.getElementById('cancel-deleted').addEventListener('click', () => this.hideDeletedTasksModal());

        // Close modal when clicking outside
        document.getElementById('edit-modal').addEventListener('click', (e) => {
            if (e.target.id === 'edit-modal') {
                this.hideModal();
            }
        });

        document.getElementById('deleted-tasks-modal').addEventListener('click', (e) => {
            if (e.target.id === 'deleted-tasks-modal') {
                this.hideDeletedTasksModal();
            }
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.hideModal();
                this.hideDeletedTasksModal();
            }
            // Ctrl+Z for undo last deletion
            if (e.ctrlKey && e.key === 'z') {
                e.preventDefault();
                this.undoLastDeletion();
            }
        });
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.taskManager = new TaskManager();
}); 