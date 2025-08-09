# Daily Task Manager

A modern, responsive task management application with a beautiful dark theme and comprehensive task management features.

## Features

### Core Task Management
- ✅ Create, edit, and delete tasks
- ✅ Set task priorities (High, Medium, Low)
- ✅ Mark tasks as completed
- ✅ Filter tasks by status (All, Pending, Completed)
- ✅ Real-time dashboard with statistics
- ✅ Priority distribution chart
- ✅ Responsive design for all devices

### Deleted Tasks Management
- 🗑️ **Soft Delete**: Tasks are moved to a deleted tasks list instead of being permanently removed
- 📋 **Deleted Tasks View**: Access all deleted tasks with detailed information
- 🔄 **Restore Tasks**: Restore individual tasks or bulk restore all deleted tasks
- ⚡ **Undo Last Deletion**: Press `Ctrl+Z` to quickly restore the most recently deleted task
- 🗑️ **Permanent Delete**: Option to permanently remove tasks from the deleted list
- 📊 **Deletion Tracking**: Shows deletion timestamp and user information
- 🧹 **Bulk Operations**: Clear all deleted tasks at once

### User Experience
- 🎨 Modern dark theme with orange accent colors
- 📱 Fully responsive design
- ⌨️ Keyboard shortcuts (Escape to close modals, Ctrl+Z to undo)
- 💬 Success and error notifications
- 🔄 Real-time updates and animations
- 📊 Visual priority distribution chart

## How to Use

### Basic Task Operations
1. **Create a Task**: Fill out the form in the right panel and click "Add Task"
2. **Edit a Task**: Click the edit icon on any task card
3. **Complete a Task**: Click the circle icon next to the task title
4. **Delete a Task**: Click the trash icon on any task card

### Deleted Tasks Features
1. **View Deleted Tasks**: Click the "Deleted" button in the task list header
2. **Restore a Task**: Click the undo icon on any deleted task card
3. **Permanently Delete**: Click the trash icon on any deleted task card
4. **Bulk Restore**: Click "Restore All" in the deleted tasks modal
5. **Clear All**: Click "Clear All" to permanently remove all deleted tasks
6. **Quick Undo**: Press `Ctrl+Z` to restore the most recently deleted task

### Keyboard Shortcuts
- `Escape`: Close any open modal
- `Ctrl+Z`: Undo last deletion

## Technical Details

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Styling**: Tailwind CSS with custom dark theme
- **Charts**: Chart.js for priority distribution visualization
- **Icons**: Font Awesome 6
- **Storage**: LocalStorage for data persistence
- **Responsive**: Mobile-first design approach

## Data Structure

### Task Object
```javascript
{
  id: "unique_id",
  title: "Task title",
  description: "Task description",
  priority: "high|medium|low",
  completed: boolean,
  createdAt: "ISO date string",
  updatedAt: "ISO date string"
}
```

### Deleted Task Object
```javascript
{
  // All task properties plus:
  deletedAt: "ISO date string",
  deletedBy: "User identifier"
}
```

## Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Local Development

1. Clone or download the project files
2. Open `index.html` in a web browser
3. Or serve the files using a local server:
   ```bash
   python -m http.server 8000
   ```
4. Navigate to `http://localhost:8000`

## Future Enhancements

- [ ] User authentication and multi-user support
- [ ] Task categories and tags
- [ ] Due dates and reminders
- [ ] Task sharing and collaboration
- [ ] Export/import functionality
- [ ] Advanced filtering and search
- [ ] Task templates
- [ ] Dark/light theme toggle 