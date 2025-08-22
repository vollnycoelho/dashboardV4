<!-- App.vue -->
<template>
  <div class="min-h-screen bg-gray-50 flex">
    <!-- Sidebar -->
    <Sidebar :currentView="currentView" @navigate="handleNavigation" />
    
    <!-- Main Content -->
    <div class="flex-1 ml-64">
      <Header :currentView="currentView" />
      <Dashboard v-if="currentView === 'dashboard'" />
      <KanbanBoard v-else-if="currentView === 'kanban'" />
      <div v-else class="p-6 bg-white min-h-screen">
        <h1 class="text-3xl font-bold text-gray-800 mb-2">{{ currentView.charAt(0).toUpperCase() + currentView.slice(1) }}</h1>
        <p class="text-gray-600">This page is under construction.</p>
      </div>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue'
import Sidebar from './components/Sidebar.vue'
import Header from './components/Header.vue'
import Dashboard from './components/Dashboard.vue'
import KanbanBoard from './components/KanbanBoard.vue'

export default {
  name: 'App',
  components: {
    Sidebar,
    Header,
    Dashboard,
    KanbanBoard
  },
  setup() {
    const currentView = ref('dashboard')

    const handleNavigation = (view) => {
      console.log('Navigation clicked:', view) // Debug log
      currentView.value = view
    }

    return {
      currentView,
      handleNavigation
    }
  }
}
</script>