<!-- KanbanTask.vue -->
<template>
  <div
    class="bg-white rounded-lg p-4 border border-gray-200 cursor-move hover:shadow-sm transition-shadow duration-200"
    draggable="true"
    
    @dragstart="handleDragStart"
    @dragend="handleDragEnd"
  >
    <!-- Status Label -->
    <div class="flex items-center justify-between mb-3">
      <span 
        :class="statusLabelClasses"
        class="px-2 py-1 rounded text-xs font-medium"
      >
        ● {{ task.statusLabel }}
      </span>
      <div class="relative">
        <button 
          class="text-gray-400 hover:text-gray-600"
          @click="toggleDropdown"
        >
          <MoreHorizontal class="w-4 h-4" />
        </button>
        
        <!-- Dropdown Menu -->
        <div 
          v-if="showDropdown" 
          class="absolute right-0 top-6 bg-white rounded-md shadow-lg border border-gray-200 py-1 z-10 min-w-24"
          @click.stop
        >
          <button
            @click="handleDelete"
            class="w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center"
          >
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
            </svg>
            Delete
          </button>
        </div>
      </div>
    </div>

    <!-- Task Title -->
    <h4 class="font-semibold text-gray-900 mb-2 text-sm leading-tight">{{ task.title }}</h4>

    <!-- Task Description -->
    <p class="text-gray-600 text-xs mb-4 leading-relaxed">{{ task.description }}</p>

    <!-- Assignees -->
    <div class="flex items-center justify-between mb-3">
      <div class="text-xs text-gray-500">
        Assignees :
      </div>
      <div class="flex items-center space-x-2">
        <div class="flex -space-x-1">
          <img
            v-for="assignee in task.assignees"
            :key="assignee.name"
            :src="assignee.avatar"
            :alt="assignee.name"
            :title="assignee.name"
            class="w-5 h-5 rounded-full border border-white"
          />
        </div>
        <div class="text-xs text-gray-600">
          <span v-for="(assignee, index) in task.assignees" :key="assignee.name">
            {{ assignee.name }}<span v-if="index < task.assignees.length - 1">, </span>
          </span>
        </div>
      </div>
    </div>

    <!-- Due Date -->
    <div class="flex items-center mb-4" v-if="task.dueDate">
      <Calendar class="w-3 h-3 text-gray-400 mr-2" />
      <span class="text-xs text-gray-600">{{ task.dueDate }}</span>
      <span 
        :class="priorityClasses"
        class="ml-auto px-2 py-1 rounded text-xs font-medium"
      >
        {{ task.priority }}
      </span>
    </div>

    <!-- Bottom Section: Stats -->
    <div class="flex items-center justify-between text-xs text-gray-500">
      <!-- Comments -->
      <div class="flex items-center" v-if="task.comments > 0">
        <MessageCircle class="w-3 h-3 mr-1" />
        <span>{{ task.comments }} Comments</span>
      </div>
      
      <!-- Links -->
      <div class="flex items-center" v-if="task.links > 0">
        <svg class="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"></path>
        </svg>
        <span>{{ task.links }} Links</span>
      </div>
      
      <!-- Attachments -->
      <div class="flex items-center" v-if="task.attachments > 0">
        <svg class="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"></path>
        </svg>
        <span>{{ task.attachments }}/3</span>
      </div>
    </div>

    <!-- Click outside to close dropdown -->
    <div 
      v-if="showDropdown" 
      class="fixed inset-0 z-5"
      @click="closeDropdown"
    ></div>
  </div>
</template>

<script>
import { computed, ref, onMounted, onUnmounted } from 'vue'
import { MoreHorizontal, Calendar, MessageCircle } from 'lucide-vue-next'

export default {
  name: 'KanbanTask',
  components: {
    MoreHorizontal,
    Calendar,
    MessageCircle
  },
  props: {
    task: {
      type: Object,
      required: true
    }
  },
  emits: ['dragstart', 'delete-task'],
  setup(props, { emit }) {
    const showDropdown = ref(false)

    const statusLabelClasses = computed(() => {
      switch (props.task.statusLabel) {
        case 'Not Started':
          return 'bg-purple-100 text-purple-800'
        case 'In Research':
          return 'bg-orange-100 text-orange-800'
        case 'On Track':
          return 'bg-pink-100 text-pink-800'
        case 'Complete':
          return 'bg-green-100 text-green-800'
        case 'In Progress':
          return 'bg-blue-100 text-blue-800'
        default:
          return 'bg-gray-100 text-gray-800'
      }
    })

    const priorityClasses = computed(() => {
      switch (props.task.priority) {
        case 'High':
          return 'bg-red-100 text-red-800'
        case 'Medium':
          return 'bg-orange-100 text-orange-800'
        case 'Low':
          return 'bg-blue-100 text-blue-800'
        default:
          return 'bg-gray-100 text-gray-800'
      }
    })

    const handleDragStart = (event) => {
      emit('dragstart', props.task)
      event.dataTransfer.effectAllowed = 'move'
      event.target.style.opacity = '0.5'
    }

    const handleDragEnd = (event) => {
      event.target.style.opacity = '1'
    }

    const toggleDropdown = () => {
      showDropdown.value = !showDropdown.value
    }

    const closeDropdown = () => {
      showDropdown.value = false
    }

    const handleDelete = () => {
      if (confirm('Are you sure you want to delete this task?')) {
        emit('delete-task', props.task.id)
      }
      closeDropdown()
    }

    // Close dropdown when clicking outside
    const handleClickOutside = (event) => {
      if (showDropdown.value && !event.target.closest('.relative')) {
        closeDropdown()
      }
    }

    onMounted(() => {
      document.addEventListener('click', handleClickOutside)
    })

    onUnmounted(() => {
      document.removeEventListener('click', handleClickOutside)
    })

    return {
      showDropdown,
      statusLabelClasses,
      priorityClasses,
      handleDragStart,
      handleDragEnd,
      toggleDropdown,
      closeDropdown,
      handleDelete
    }
  }
}
</script>

<style scoped>
.cursor-move:hover {
  cursor: grab;
}

.cursor-move:active {
  cursor: grabbing;
}
</style>