<!-- KanbanBoard.vue -->
<template>
  <div class="p-6 bg-gray-50 min-h-screen">
    <!-- Header Section -->
    <div class="flex items-center justify-between mb-8">
      <div class="flex items-center">
        <div>
          <p class="text-gray-600 text-sm">Keep track of your team's tasks all in one place.</p>
        </div>
      </div>
      <div class="flex items-center space-x-3">
        <button class="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 flex items-center text-sm font-medium">
          <Plus class="w-4 h-4 mr-2" />
          Invite Member
        </button>
        <button class="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 flex items-center text-sm">
          <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z"></path>
          </svg>
          Share
        </button>
      </div>
    </div>

    <!-- Navigation Tabs -->
    <div class="flex items-center justify-between mb-6">
      <div class="flex space-x-8">
        <button class="text-gray-600 hover:text-gray-900 pb-2">Overview</button>
        <button class="text-purple-600 border-b-2 border-purple-600 font-medium pb-2">Board</button>
        <button class="text-gray-600 hover:text-gray-900 pb-2">List</button>
        <button class="text-gray-600 hover:text-gray-900 pb-2">Table</button>
        <button class="text-gray-600 hover:text-gray-900 pb-2">Timeline</button>
      </div>
      <div class="flex items-center space-x-3">
        <button class="flex items-center px-3 py-2 text-gray-600 hover:text-gray-900 text-sm">
          <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.207A1 1 0 013 6.5V4z"></path>
          </svg>
          Filter
        </button>
        <button class="flex items-center px-3 py-2 text-gray-600 hover:text-gray-900 text-sm">
          <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"></path>
          </svg>
          Group by
        </button>
        <div class="relative">
          <button class="flex items-center px-3 py-2 text-gray-600 hover:text-gray-900 text-sm" @click="toggleSortDropdown">
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4h13M3 8h9m-9 4h9m5-4v12m0 0l-4-4m4 4l4-4"></path>
            </svg>
            Sort {{ getSortDisplayText() }}
            <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
            </svg>
          </button>
          
          <!-- Sort Dropdown Menu -->
          <div 
            v-if="showSortDropdown" 
            class="absolute right-0 top-10 bg-white rounded-md shadow-lg border border-gray-200 py-1 z-20 min-w-48"
            @click.stop
          >
            <div class="px-3 py-2 text-xs font-medium text-gray-500 border-b border-gray-100">
              Sort by Priority
            </div>
            <button
              @click="setSortOption('priority', 'desc')"
              class="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center justify-between"
              :class="{ 'bg-purple-50 text-purple-700': sortBy === 'priority' && sortOrder === 'desc' }"
            >
              <span>High → Low Priority</span>
              <span v-if="sortBy === 'priority' && sortOrder === 'desc'" class="text-purple-600">✓</span>
            </button>
            <button
              @click="setSortOption('priority', 'asc')"
              class="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center justify-between"
              :class="{ 'bg-purple-50 text-purple-700': sortBy === 'priority' && sortOrder === 'asc' }"
            >
              <span>Low → High Priority</span>
              <span v-if="sortBy === 'priority' && sortOrder === 'asc'" class="text-purple-600">✓</span>
            </button>
            
            <div class="px-3 py-2 text-xs font-medium text-gray-500 border-b border-t border-gray-100 mt-1">
              Sort by Due Date
            </div>
            <button
              @click="setSortOption('date', 'asc')"
              class="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center justify-between"
              :class="{ 'bg-purple-50 text-purple-700': sortBy === 'date' && sortOrder === 'asc' }"
            >
              <span>Due Date (Earliest First)</span>
              <span v-if="sortBy === 'date' && sortOrder === 'asc'" class="text-purple-600">✓</span>
            </button>
            <button
              @click="setSortOption('date', 'desc')"
              class="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center justify-between"
              :class="{ 'bg-purple-50 text-purple-700': sortBy === 'date' && sortOrder === 'desc' }"
            >
              <span>Due Date (Latest First)</span>
              <span v-if="sortBy === 'date' && sortOrder === 'desc'" class="text-purple-600">✓</span>
            </button>
            
            <div class="border-t border-gray-100 mt-1">
              <button
                @click="clearSort"
                class="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center justify-between"
                :class="{ 'bg-purple-50 text-purple-700': !sortBy }"
              >
                <span>No Sorting</span>
                <span v-if="!sortBy" class="text-purple-600">✓</span>
              </button>
            </div>
          </div>
        </div>
        <button class="text-gray-400 hover:text-gray-600">
          <MoreHorizontal class="w-5 h-5" />
        </button>
      </div>
    </div>

    <!-- Kanban Board -->
    <div class="grid grid-cols-3 gap-6">
      <!-- To Do Column -->
      <div class="bg-white rounded-lg">
        <div class="flex items-center justify-between p-4 border-b border-gray-200">
          <div class="flex items-center">
            <div class="w-3 h-3 bg-orange-400 rounded-full mr-3"></div>
            <h3 class="font-semibold text-gray-900">To do</h3>
            <span class="ml-2 w-6 h-6 bg-orange-100 text-orange-800 rounded-full flex items-center justify-center text-sm font-medium">{{ todoTasks.length }}</span>
          </div>
          <div class="flex items-center space-x-2">
            <button class="text-gray-400 hover:text-gray-600" @click="openAddTaskModal('todo')">
              <Plus class="w-4 h-4" />
            </button>
            <button class="text-gray-400 hover:text-gray-600">
              <MoreHorizontal class="w-4 h-4" />
            </button>
          </div>
        </div>
        
        <div class="p-4 space-y-4 min-h-96" @drop="handleDrop($event, 'todo')" @dragover.prevent @dragenter.prevent>
          <KanbanTask
            v-for="task in todoTasks"
            :key="task.id"
            :task="task"
            @dragstart="handleDragStart"
            @delete-task="deleteTask"
          />
        </div>
        
        <div class="p-4 border-t border-gray-100">
          <button class="w-full py-2 text-gray-500 hover:text-gray-700 flex items-center justify-center text-sm" @click="openAddTaskModal('todo')">
            <Plus class="w-4 h-4 mr-1" />
          </button>
        </div>
      </div>

      <!-- In Progress Column -->
      <div class="bg-white rounded-lg">
        <div class="flex items-center justify-between p-4 border-b border-gray-200">
          <div class="flex items-center">
            <div class="w-3 h-3 bg-blue-500 rounded-full mr-3"></div>
            <h3 class="font-semibold text-gray-900">In Progress</h3>
            <span class="ml-2 w-6 h-6 bg-blue-100 text-blue-800 rounded-full flex items-center justify-center text-sm font-medium">{{ inProgressTasks.length }}</span>
          </div>
          <div class="flex items-center space-x-2">
            <button class="text-gray-400 hover:text-gray-600" @click="openAddTaskModal('inProgress')">
              <Plus class="w-4 h-4" />
            </button>
            <button class="text-gray-400 hover:text-gray-600">
              <MoreHorizontal class="w-4 h-4" />
            </button>
          </div>
        </div>
        
        <div class="p-4 space-y-4 min-h-96" @drop="handleDrop($event, 'inProgress')" @dragover.prevent @dragenter.prevent>
          <KanbanTask
            v-for="task in inProgressTasks"
            :key="task.id"
            :task="task"
            @dragstart="handleDragStart"
            @delete-task="deleteTask"
          />
        </div>
        
        <div class="p-4 border-t border-gray-100">
          <button class="w-full py-2 text-gray-500 hover:text-gray-700 flex items-center justify-center text-sm" @click="openAddTaskModal('inProgress')">
            <Plus class="w-4 h-4 mr-1" />
          </button>
        </div>
      </div>

      <!-- Done Column -->
      <div class="bg-white rounded-lg">
        <div class="flex items-center justify-between p-4 border-b border-gray-200">
          <div class="flex items-center">
            <div class="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
            <h3 class="font-semibold text-gray-900">Done</h3>
            <span class="ml-2 w-6 h-6 bg-green-100 text-green-800 rounded-full flex items-center justify-center text-sm font-medium">{{ doneTasks.length }}</span>
          </div>
          <div class="flex items-center space-x-2">
            <button class="text-gray-400 hover:text-gray-600" @click="openAddTaskModal('done')">
              <Plus class="w-4 h-4" />
            </button>
            <button class="text-gray-400 hover:text-gray-600">
              <MoreHorizontal class="w-4 h-4" />
            </button>
          </div>
        </div>
        
        <div class="p-4 space-y-4 min-h-96" @drop="handleDrop($event, 'done')" @dragover.prevent @dragenter.prevent>
          <KanbanTask
            v-for="task in doneTasks"
            :key="task.id"
            :task="task"
            @dragstart="handleDragStart"
            @delete-task="deleteTask"
          />
        </div>
        
        <div class="p-4 border-t border-gray-100">
          <button class="w-full py-2 text-gray-500 hover:text-gray-700 flex items-center justify-center text-sm" @click="openAddTaskModal('done')">
            <Plus class="w-4 h-4 mr-1" />
          </button>
        </div>
      </div>
    </div>

    <!-- Add Task Modal -->
    <div v-if="showAddTaskModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div class="bg-white rounded-lg p-6 w-96 max-w-90vw">
        <h3 class="text-lg font-semibold text-gray-900 mb-4">Add New Task</h3>
        
        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Title</label>
            <input
              v-model="newTask.title"
              type="text"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="Enter task title"
            />
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea
              v-model="newTask.description"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              rows="3"
              placeholder="Enter task description"
            ></textarea>
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Priority</label>
            <select
              v-model="newTask.priority"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Due Date</label>
            <div class="relative">
              <input
                v-model="newTask.dueDate"
                type="date"
                class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <Calendar class="absolute right-3 top-2.5 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
          </div>
        </div>
        
        <div class="flex justify-end space-x-3 mt-6">
          <button
            @click="closeAddTaskModal"
            class="px-4 py-2 text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            @click="addTask"
            class="px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700"
          >
            Add Task
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { Plus, MoreHorizontal, Calendar } from 'lucide-vue-next'
import KanbanTask from './kanbanTask.vue'

export default {
  name: 'KanbanBoard',
  components: {
    Plus,
    MoreHorizontal,
    Calendar,
    KanbanTask
  },
  setup() {
    // Updated sample tasks data to match the image
    const tasks = ref([
      {
        id: 1,
        title: 'Writing an Article on AI Technology',
        description: 'Write a 1000-word article discussing the latest adv...',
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
        description: 'Design the layout for an e-commerce platform, ens...',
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
        description: 'Develop a social media campaign for the new prod...',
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
        description: 'Edit a 3-minute promotional video for marketing...',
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
        description: 'Analyze data from a recent customer survey and c...',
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
        description: 'Identify and fix bugs in the mobile app, ensuring s...',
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
        description: 'Write three blog posts (500 words each) on t...',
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
        description: 'Design a PowerPoint presentation for a client pitch...',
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
    ])

    const draggedTask = ref(null)
    
    // Add task modal state
    const showAddTaskModal = ref(false)
    const newTaskStatus = ref('')
    const newTask = ref({
      title: '',
      description: '',
      priority: 'Medium',
      dueDate: ''
    })

    // Sort functionality
    const sortOrder = ref('') // '', 'asc', 'desc'
    const sortBy = ref('') // '', 'priority', 'date'
    const showSortDropdown = ref(false)

    const priorityWeight = {
      'High': 3,
      'Medium': 2,
      'Low': 1
    }

    const parseDate = (dateStr) => {
      if (!dateStr || dateStr === 'No due date') return new Date(9999, 11, 31) // Far future for tasks without dates
      
      // Handle different date formats
      if (dateStr.includes('/')) {
        return new Date(dateStr)
      } else {
        // Parse format like "25 Mar 2023"
        const parts = dateStr.split(' ')
        if (parts.length === 3) {
          const day = parseInt(parts[0])
          const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 
                            'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
          const month = monthNames.indexOf(parts[1])
          const year = parseInt(parts[2])
          return new Date(year, month, day)
        }
      }
      return new Date(dateStr)
    }

    const sortTasks = (tasks) => {
      if (!sortBy.value || !sortOrder.value) return tasks
      
      return [...tasks].sort((a, b) => {
        if (sortBy.value === 'priority') {
          const weightA = priorityWeight[a.priority] || 0
          const weightB = priorityWeight[b.priority] || 0
          
          if (sortOrder.value === 'asc') {
            return weightA - weightB
          } else {
            return weightB - weightA
          }
        } else if (sortBy.value === 'date') {
          const dateA = parseDate(a.dueDate)
          const dateB = parseDate(b.dueDate)
          
          if (sortOrder.value === 'asc') {
            return dateA - dateB
          } else {
            return dateB - dateA
          }
        }
        return 0
      })
    }

    // Computed properties for filtered tasks
    const todoTasks = computed(() => sortTasks(tasks.value.filter(task => task.status === 'todo')))
    const inProgressTasks = computed(() => sortTasks(tasks.value.filter(task => task.status === 'inProgress')))
    const doneTasks = computed(() => sortTasks(tasks.value.filter(task => task.status === 'done')))

    // Drag and drop handlers
    const handleDragStart = (task) => {
      draggedTask.value = task
    }

    const handleDrop = (event, newStatus) => {
      event.preventDefault()
      if (draggedTask.value) {
        const taskIndex = tasks.value.findIndex(task => task.id === draggedTask.value.id)
        if (taskIndex !== -1) {
          tasks.value[taskIndex].status = newStatus
        }
        draggedTask.value = null
      }
    }

    // Add task functionality
    const openAddTaskModal = (status) => {
      newTaskStatus.value = status
      showAddTaskModal.value = true
      // Reset form
      newTask.value = {
        title: '',
        description: '',
        priority: 'Medium',
        dueDate: ''
      }
    }

    const closeAddTaskModal = () => {
      showAddTaskModal.value = false
      newTaskStatus.value = ''
    }

    const addTask = () => {
      if (newTask.value.title.trim()) {
        const maxId = Math.max(...tasks.value.map(t => t.id), 0)
        const statusLabel = getStatusLabel(newTaskStatus.value)
        
        // Format date for display
        const formattedDate = newTask.value.dueDate ? 
          new Date(newTask.value.dueDate).toLocaleDateString('en-GB', { 
            day: '2-digit', 
            month: 'short', 
            year: 'numeric' 
          }) : 'No due date'
        
        const task = {
          id: maxId + 1,
          title: newTask.value.title,
          description: newTask.value.description || 'No description provided...',
          status: newTaskStatus.value,
          priority: newTask.value.priority,
          statusLabel: statusLabel,
          assignees: [
            { name: 'You', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face' }
          ],
          dueDate: formattedDate,
          comments: 0,
          links: 0,
          attachments: 0
        }
        
        tasks.value.push(task)
        closeAddTaskModal()
      }
    }

    const getStatusLabel = (status) => {
      switch (status) {
        case 'todo':
          return 'Not Started'
        case 'inProgress':
          return 'In Progress'
        case 'done':
          return 'Complete'
        default:
          return 'Not Started'
      }
    }

    // Delete task functionality
    const deleteTask = (taskId) => {
      const taskIndex = tasks.value.findIndex(task => task.id === taskId)
      if (taskIndex !== -1) {
        tasks.value.splice(taskIndex, 1)
      }
    }

    // Sort functionality
    const toggleSortDropdown = () => {
      showSortDropdown.value = !showSortDropdown.value
    }

    const setSortOption = (type, order) => {
      sortBy.value = type
      sortOrder.value = order
      showSortDropdown.value = false
    }

    const clearSort = () => {
      sortBy.value = ''
      sortOrder.value = ''
      showSortDropdown.value = false
    }

    const getSortDisplayText = () => {
      if (!sortBy.value) return ''
      
      if (sortBy.value === 'priority') {
        return sortOrder.value === 'asc' ? '(Priority ↑)' : '(Priority ↓)'
      } else if (sortBy.value === 'date') {
        return sortOrder.value === 'asc' ? '(Date ↑)' : '(Date ↓)'
      }
      return ''
    }

    // Close dropdown when clicking outside
    const handleClickOutsideSort = (event) => {
      if (showSortDropdown.value && !event.target.closest('.relative')) {
        showSortDropdown.value = false
      }
    }

    // Add event listener for clicking outside
    onMounted(() => {
      document.addEventListener('click', handleClickOutsideSort)
    })
    onUnmounted(() => {
      document.removeEventListener('click', handleClickOutsideSort)
    })

    return {
      tasks,
      todoTasks,
      inProgressTasks,
      doneTasks,
      showAddTaskModal,
      newTask,
      sortOrder,
      sortBy,
      showSortDropdown,
      handleDragStart,
      handleDrop,
      openAddTaskModal,
      closeAddTaskModal,
      addTask,
      deleteTask,
      toggleSortDropdown,
      setSortOption,
      clearSort,
      getSortDisplayText
    }
  }
}
</script>