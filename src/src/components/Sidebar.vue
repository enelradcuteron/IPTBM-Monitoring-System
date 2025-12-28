<template>
  <aside class="w-64 bg-white border-r border-gray-200 flex flex-col">
    <div class="p-6 border-b border-gray-200">
      <div class="flex items-center gap-2">
        <div class="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white text-sm">
          IP
        </div>
        <h2 class="text-blue-600">IPTBM Admin</h2>
      </div>
    </div>

    <nav class="flex-1 p-4 space-y-2 overflow-y-auto">
      <button
        @click="onNavigate('dashboard')"
        :class="`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
          currentPage === 'dashboard' 
            ? 'bg-blue-50 text-blue-600' 
            : 'text-gray-700 hover:bg-gray-50'
        }`"
      >
        <LayoutDashboard class="w-5 h-5" />
        <span>Dashboard</span>
      </button>

      <!-- New: IP Archive (Central Repository) -->
      <button
        @click="onNavigate('archive')"
        :class="`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
          currentPage === 'archive' 
            ? 'bg-blue-50 text-blue-600' 
            : 'text-gray-700 hover:bg-gray-50'
        }`"
      >
        <Database class="w-5 h-5" />
        <span>IP Archive</span>
      </button>

      <!-- New: Project Tracking -->
      <button
        @click="onNavigate('projects')"
        :class="`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
          currentPage === 'projects' 
            ? 'bg-blue-50 text-blue-600' 
            : 'text-gray-700 hover:bg-gray-50'
        }`"
      >
        <FolderKanban class="w-5 h-5" />
        <span>Project Tracking</span>
      </button>

      <!-- New: Alerts & Deadlines -->
      <button
        @click="onNavigate('alerts')"
        :class="`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
          currentPage === 'alerts' 
            ? 'bg-blue-50 text-blue-600' 
            : 'text-gray-700 hover:bg-gray-50'
        }`"
      >
        <AlertCircle class="w-5 h-5" />
        <span>Alerts & Deadlines</span>
      </button>

      <!-- New: Reports & Analytics -->
      <button
        @click="onNavigate('reports')"
        :class="`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
          currentPage === 'reports' 
            ? 'bg-blue-50 text-blue-600' 
            : 'text-gray-700 hover:bg-gray-50'
        }`"
      >
        <BarChart3 class="w-5 h-5" />
        <span>Reports & Analytics</span>
      </button>

      <div class="border-t border-gray-200 my-2"></div>

      <button
        @click="onNavigate('review')"
        :class="`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
          currentPage === 'review' 
            ? 'bg-blue-50 text-blue-600' 
            : 'text-gray-700 hover:bg-gray-50'
        }`"
      >
        <ClipboardList class="w-5 h-5" />
        <span>Review Applications</span>
      </button>

      <button
        @click="onNavigate('track')"
        :class="`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
          currentPage === 'track' 
            ? 'bg-blue-50 text-blue-600' 
            : 'text-gray-700 hover:bg-gray-50'
        }`"
      >
        <Search class="w-5 h-5" />
        <span>Track Status</span>
      </button>

      <button
        @click="onNavigate('notifications')"
        :class="`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
          currentPage === 'notifications' 
            ? 'bg-blue-50 text-blue-600' 
            : 'text-gray-700 hover:bg-gray-50'
        }`"
      >
        <Bell class="w-5 h-5" />
        <span>Notifications</span>
      </button>

      <button
        @click="onNavigate('newsfeed')"
        :class="`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
          currentPage === 'newsfeed' 
            ? 'bg-blue-50 text-blue-600' 
            : 'text-gray-700 hover:bg-gray-50'
        }`"
      >
        <Newspaper class="w-5 h-5" />
        <span>Newsfeed Management</span>
      </button>

      <button
        @click="onNavigate('settings')"
        :class="`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
          currentPage === 'settings' 
            ? 'bg-blue-50 text-blue-600' 
            : 'text-gray-700 hover:bg-gray-50'
        }`"
      >
        <Settings class="w-5 h-5" />
        <span>Settings</span>
      </button>
    </nav>

    <div class="p-4 border-t border-gray-200">
      <button
        @click="onLogout"
        class="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
      >
        <LogOut class="w-5 h-5" />
        <span>Logout</span>
      </button>
    </div>
  </aside>
</template>

<script setup>
import { 
  LayoutDashboard, 
  ClipboardList, 
  Search, 
  Bell, 
  Settings, 
  LogOut, 
  Newspaper, 
  Database,
  FolderKanban,
  AlertCircle,
  BarChart3
} from 'lucide-vue-next'

defineProps({
  currentPage: {
    type: String,
    required: true
  },
  onNavigate: {
    type: Function,
    required: true
  },
  userRole: {
    type: String,
    required: true
  },
  onLogout: {
    type: Function,
    required: true
  }
})
</script>
