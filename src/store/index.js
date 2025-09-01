// store/index.js
import { createStore } from 'vuex'

// Initial tasks data
const initialTasks = [
  {
    id: 1,
    title: 'Writing an Article on AI Technology',
    description: 'Write a 1000-word article discussing the latest advancements in AI technology and its impact on modern business operations.',
    status: 'todo',
    priority: 'Low',
    statusLabel: 'Not Started',
    assignees: [
      { name: 'Sarah Wilson', avatar: 'https://d2v5dzhdg4zhx3.cloudfront.net/web-assets/images/storypages/short/linkedin-profile-picture-maker/dummy_image/thumb/004.webp' },
      { name: 'John Doe', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face' }
    ],
    dueDate: '25 Mar 2023',
    comments: 5,
    links: 2,
    attachments: 3
  },
  {
    id: 2,
    title: 'Website Design for E-commerce Platform',
    description: 'Design the layout for an e-commerce platform, ensuring user-friendly navigation and responsive design.',
    status: 'todo',
    priority: 'Medium',
    statusLabel: 'In Research',
    assignees: [
      { name: 'Mike Johnson', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face' }
    ],
    dueDate: '28 Mar 2023',
    comments: 12,
    links: 1,
    attachments: 2
  },
  {
    id: 3,
    title: 'Social Media Campaign Planning',
    description: 'Develop a social media campaign for the new product launch, including content strategy and posting schedule.',
    status: 'inProgress',
    priority: 'High',
    statusLabel: 'In Research',
    assignees: [
      { name: 'Emily Davis', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=32&h=32&fit=crop&crop=face' }
    ],
    dueDate: '30 Mar 2023',
    comments: 8,
    links: 1,
    attachments: 2
  },
  {
    id: 4,
    title: 'Video Editing for Marketing Promo',
    description: 'Edit a 3-minute promotional video for marketing campaign, including color correction and audio enhancement.',
    status: 'inProgress',
    priority: 'Low',
    statusLabel: 'On Track',
    assignees: [
      { name: 'David Brown', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=32&h=32&fit=crop&crop=face' }
    ],
    dueDate: '02 Apr 2023',
    comments: 3,
    links: 0,
    attachments: 2
  },
  {
    id: 5,
    title: 'Customer Survey Analysis',
    description: 'Analyze data from a recent customer survey and create actionable insights for the product team.',
    status: 'inProgress',
    priority: 'Medium',
    statusLabel: 'On Track',
    assignees: [
      { name: 'Lisa Anderson', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=32&h=32&fit=crop&crop=face' }
    ],
    dueDate: '05 Apr 2023',
    comments: 0,
    links: 0,
    attachments: 0
  },
  {
    id: 6,
    title: 'Mobile App Bug Fixing',
    description: 'Identify and fix bugs in the mobile app, ensuring smooth user experience across all devices.',
    status: 'done',
    priority: 'High',
    statusLabel: 'Complete',
    assignees: [
      { name: 'Sarah Wilson', avatar: 'https://d2v5dzhdg4zhx3.cloudfront.net/web-assets/images/storypages/short/linkedin-profile-picture-maker/dummy_image/thumb/004.webp' }
    ],
    dueDate: '07 Apr 2023',
    comments: 6,
    links: 0,
    attachments: 1
  },
  {
    id: 7,
    title: 'Content Creation for Blog',
    description: 'Write three blog posts (500 words each) on technology trends, including SEO optimization.',
    status: 'done',
    priority: 'Low',
    statusLabel: 'Not Started',
    assignees: [
      { name: 'John Doe', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face' }
    ],
    dueDate: '10 Apr 2023',
    comments: 4,
    links: 2,
    attachments: 0
  },
  {
    id: 8,
    title: 'Client Presentation Design',
    description: 'Design a PowerPoint presentation for a client pitch, including graphs, charts, and compelling visuals.',
    status: 'done',
    priority: 'Medium',
    statusLabel: 'Not Started',
    assignees: [
      { name: 'Mike Johnson', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face' }
    ],
    dueDate: '12 Apr 2023',
    comments: 0,
    links: 0,
    attachments: 0
  }
]

// Load tasks from localStorage or use initial tasks
const loadTasksFromStorage = () => {
  try {
    const savedTasks = localStorage.getItem('turhr_tasks')
    if (savedTasks) {
      return JSON.parse(savedTasks)
    }
  } catch (error) {
    console.warn('Could not load tasks from localStorage:', error)
  }
  return [...initialTasks]
}

// Save tasks to localStorage
const saveTasksToStorage = (tasks) => {
  try {
    localStorage.setItem('turhr_tasks', JSON.stringify(tasks))
  } catch (error) {
    console.warn('Could not save tasks to localStorage:', error)
  }
}

export default createStore({
  state: {
    tasks: loadTasksFromStorage()
  },
  getters: {
    todoTasks: (state) => state.tasks.filter(task => task.status === 'todo'),
    inProgressTasks: (state) => state.tasks.filter(task => task.status === 'inProgress'),
    doneTasks: (state) => state.tasks.filter(task => task.status === 'done'),
    taskById: (state) => (id) => state.tasks.find(task => task.id === id),
    getAllTasks: (state) => state.tasks
  },
  mutations: {
    ADD_TASK(state, task) {
      const maxId = Math.max(...state.tasks.map(t => t.id), 0)
      const newTask = {
        ...task,
        id: maxId + 1,
        comments: 0,
        links: 0,
        attachments: 0
      }
      state.tasks.push(newTask)
      saveTasksToStorage(state.tasks)
    },
    UPDATE_TASK_STATUS(state, { taskId, status }) {
      const task = state.tasks.find(t => t.id === taskId)
      if (task) {
        task.status = status
        // Update status label based on new status
        switch (status) {
          case 'todo':
            task.statusLabel = 'Not Started'
            break
          case 'inProgress':
            task.statusLabel = 'On Track'
            break
          case 'done':
            task.statusLabel = 'Complete'
            break
        }
        saveTasksToStorage(state.tasks)
      }
    },
    DELETE_TASK(state, taskId) {
      const index = state.tasks.findIndex(task => task.id === taskId)
      if (index !== -1) {
        state.tasks.splice(index, 1)
        saveTasksToStorage(state.tasks)
      }
    },
    UPDATE_TASK(state, updatedTask) {
      const index = state.tasks.findIndex(task => task.id === updatedTask.id)
      if (index !== -1) {
        state.tasks[index] = { ...state.tasks[index], ...updatedTask }
        saveTasksToStorage(state.tasks)
      }
    }
  },
  actions: {
    addTask({ commit }, taskData) {
      // Format due date for display
      const formattedDate = taskData.dueDate ? 
        new Date(taskData.dueDate).toLocaleDateString('en-GB', { 
          day: '2-digit', 
          month: 'short', 
          year: 'numeric' 
        }) : 'No due date'

      // Helper function to get status label
      const getStatusLabel = (status) => {
        switch (status) {
          case 'todo': return 'Not Started'
          case 'inProgress': return 'On Track'
          case 'done': return 'Complete'
          default: return 'Not Started'
        }
      }

      // Get assignee data
      const getAssigneeData = (assigneeName) => {
        const assignees = [
          { name: 'Sarah Wilson', avatar: 'https://d2v5dzhdg4zhx3.cloudfront.net/web-assets/images/storypages/short/linkedin-profile-picture-maker/dummy_image/thumb/004.webp' },
          { name: 'John Doe', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face' },
          { name: 'Mike Johnson', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face' },
          { name: 'Emily Davis', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=32&h=32&fit=crop&crop=face' },
          { name: 'David Brown', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=32&h=32&fit=crop&crop=face' },
          { name: 'Lisa Anderson', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=32&h=32&fit=crop&crop=face' }
        ]
        return assignees.find(a => a.name === assigneeName) || assignees[0] // Default to first if not found
      }

      const assigneeData = taskData.assignee ? 
        getAssigneeData(taskData.assignee) : 
        { name: 'Unassigned', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face' }

      const task = {
        title: taskData.title,
        description: taskData.description || 'No description provided...',
        status: taskData.status,
        priority: taskData.priority,
        statusLabel: getStatusLabel(taskData.status),
        dueDate: formattedDate,
        assignees: [assigneeData]
      }
      
      commit('ADD_TASK', task)
    },
    updateTaskStatus({ commit }, { taskId, status }) {
      commit('UPDATE_TASK_STATUS', { taskId, status })
    },
    markTaskComplete({ commit }, taskId) {
      commit('UPDATE_TASK_STATUS', { taskId, status: 'done' })
    },
    deleteTask({ commit }, taskId) {
      commit('DELETE_TASK', taskId)
    }
  }
})