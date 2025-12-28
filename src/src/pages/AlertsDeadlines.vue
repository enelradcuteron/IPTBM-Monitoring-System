<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <div class="bg-white border-b border-gray-200 px-8 py-6">
      <h1 class="text-gray-900 mb-2">Alerts & Deadlines</h1>
      <p class="text-gray-600 text-sm">Monitor deadlines and never miss critical IPOPHL response dates</p>
    </div>

    <div class="p-8">
      <!-- Alert Summary Cards -->
      <div class="grid grid-cols-4 gap-6 mb-6">
        <div class="bg-red-50 rounded-xl p-6 border-2 border-red-200">
          <div class="flex items-center justify-between mb-2">
            <AlertTriangle class="w-8 h-8 text-red-600" />
            <span class="text-3xl text-red-900">{{ overdueCount }}</span>
          </div>
          <div class="text-red-700 text-sm">Overdue</div>
          <div class="text-xs text-red-600 mt-1">Immediate action required</div>
        </div>

        <div class="bg-orange-50 rounded-xl p-6 border-2 border-orange-200">
          <div class="flex items-center justify-between mb-2">
            <Clock class="w-8 h-8 text-orange-600" />
            <span class="text-3xl text-orange-900">{{ dueSoonCount }}</span>
          </div>
          <div class="text-orange-700 text-sm">Due Within 7 Days</div>
          <div class="text-xs text-orange-600 mt-1">Urgent attention needed</div>
        </div>

        <div class="bg-yellow-50 rounded-xl p-6 border-2 border-yellow-200">
          <div class="flex items-center justify-between mb-2">
            <AlertCircle class="w-8 h-8 text-yellow-600" />
            <span class="text-3xl text-yellow-900">{{ upcomingCount }}</span>
          </div>
          <div class="text-yellow-700 text-sm">Due Within 30 Days</div>
          <div class="text-xs text-yellow-600 mt-1">Plan ahead</div>
        </div>

        <div class="bg-blue-50 rounded-xl p-6 border-2 border-blue-200">
          <div class="flex items-center justify-between mb-2">
            <Bell class="w-8 h-8 text-blue-600" />
            <span class="text-3xl text-blue-900">{{ totalActiveAlerts }}</span>
          </div>
          <div class="text-blue-700 text-sm">Total Active Alerts</div>
          <div class="text-xs text-blue-600 mt-1">All monitoring enabled</div>
        </div>
      </div>

      <!-- Filter -->
      <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6 flex items-center gap-4">
        <div class="flex-1">
          <label class="block text-sm text-gray-700 mb-2">Filter by Priority</label>
          <select
            v-model="filterPriority"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Alerts</option>
            <option value="overdue">Overdue Only</option>
            <option value="due-soon">Due Within 7 Days</option>
            <option value="upcoming">Due Within 30 Days</option>
          </select>
        </div>

        <div class="flex-1">
          <label class="block text-sm text-gray-700 mb-2">Filter by Type</label>
          <select
            v-model="filterType"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Types</option>
            <option value="Patent">Patents</option>
            <option value="Copyright">Copyright</option>
            <option value="Trademark">Trademarks</option>
            <option value="Utility Model">Utility Models</option>
          </select>
        </div>

        <div class="flex-1 flex items-end">
          <button
            @click="clearFilters"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm"
          >
            Clear Filters
          </button>
        </div>
      </div>

      <!-- Overdue Section -->
      <div v-if="overdueAlerts.length > 0" class="mb-8">
        <h2 class="text-gray-900 mb-4 flex items-center gap-2">
          <AlertTriangle class="w-6 h-6 text-red-600" />
          Overdue Deadlines ({{ overdueAlerts.length }})
        </h2>
        <div class="space-y-3">
          <div
            v-for="alert in overdueAlerts"
            :key="alert.id"
            class="bg-white rounded-xl shadow-sm border-2 border-red-200 p-6 hover:shadow-md transition-shadow"
          >
            <div class="flex items-start justify-between">
              <div class="flex-1">
                <div class="flex items-center gap-2 mb-2">
                  <span :class="`px-3 py-1 rounded-full text-xs ${getIPTypeColor(alert.type)}`">
                    {{ alert.type }}
                  </span>
                  <span class="text-sm text-gray-600">{{ alert.applicationCode }}</span>
                  <span class="px-3 py-1 rounded-full text-xs bg-red-100 text-red-700">
                    {{ getDaysOverdue(alert.deadline) }} days overdue
                  </span>
                </div>
                <h3 class="text-gray-900 mb-2">{{ alert.title }}</h3>
                <p class="text-sm text-gray-600 mb-3">{{ alert.deadlineDescription }}</p>
                <div class="flex items-center gap-4 text-sm text-gray-600">
                  <div class="flex items-center gap-1">
                    <Calendar class="w-4 h-4" />
                    <span>Deadline: {{ formatDate(alert.deadline) }}</span>
                  </div>
                  <div class="flex items-center gap-1">
                    <Clock class="w-4 h-4" />
                    <span>{{ alert.daysInProcess }} days in process</span>
                  </div>
                </div>
              </div>
              <button
                class="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm"
              >
                Take Action
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Due Soon Section -->
      <div v-if="dueSoonAlerts.length > 0" class="mb-8">
        <h2 class="text-gray-900 mb-4 flex items-center gap-2">
          <Clock class="w-6 h-6 text-orange-600" />
          Due Within 7 Days ({{ dueSoonAlerts.length }})
        </h2>
        <div class="space-y-3">
          <div
            v-for="alert in dueSoonAlerts"
            :key="alert.id"
            class="bg-white rounded-xl shadow-sm border-2 border-orange-200 p-6 hover:shadow-md transition-shadow"
          >
            <div class="flex items-start justify-between">
              <div class="flex-1">
                <div class="flex items-center gap-2 mb-2">
                  <span :class="`px-3 py-1 rounded-full text-xs ${getIPTypeColor(alert.type)}`">
                    {{ alert.type }}
                  </span>
                  <span class="text-sm text-gray-600">{{ alert.applicationCode }}</span>
                  <span class="px-3 py-1 rounded-full text-xs bg-orange-100 text-orange-700">
                    {{ getDaysRemaining(alert.deadline) }} days remaining
                  </span>
                </div>
                <h3 class="text-gray-900 mb-2">{{ alert.title }}</h3>
                <p class="text-sm text-gray-600 mb-3">{{ alert.deadlineDescription }}</p>
                <div class="flex items-center gap-4 text-sm text-gray-600">
                  <div class="flex items-center gap-1">
                    <Calendar class="w-4 h-4" />
                    <span>Deadline: {{ formatDate(alert.deadline) }}</span>
                  </div>
                </div>
              </div>
              <button
                class="px-6 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors text-sm"
              >
                Prepare Response
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Upcoming Section -->
      <div v-if="upcomingAlerts.length > 0" class="mb-8">
        <h2 class="text-gray-900 mb-4 flex items-center gap-2">
          <AlertCircle class="w-6 h-6 text-yellow-600" />
          Due Within 30 Days ({{ upcomingAlerts.length }})
        </h2>
        <div class="space-y-3">
          <div
            v-for="alert in upcomingAlerts"
            :key="alert.id"
            class="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
          >
            <div class="flex items-start justify-between">
              <div class="flex-1">
                <div class="flex items-center gap-2 mb-2">
                  <span :class="`px-3 py-1 rounded-full text-xs ${getIPTypeColor(alert.type)}`">
                    {{ alert.type }}
                  </span>
                  <span class="text-sm text-gray-600">{{ alert.applicationCode }}</span>
                  <span class="px-3 py-1 rounded-full text-xs bg-yellow-100 text-yellow-700">
                    {{ getDaysRemaining(alert.deadline) }} days remaining
                  </span>
                </div>
                <h3 class="text-gray-900 mb-2">{{ alert.title }}</h3>
                <p class="text-sm text-gray-600 mb-3">{{ alert.deadlineDescription }}</p>
                <div class="flex items-center gap-4 text-sm text-gray-600">
                  <div class="flex items-center gap-1">
                    <Calendar class="w-4 h-4" />
                    <span>Deadline: {{ formatDate(alert.deadline) }}</span>
                  </div>
                </div>
              </div>
              <button
                class="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
              >
                View Details
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div v-if="filteredAlerts.length === 0" class="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
        <CheckCircle class="w-16 h-16 mx-auto text-green-500 mb-4" />
        <h3 class="text-gray-900 mb-2">All caught up!</h3>
        <p class="text-gray-600 text-sm">No active alerts or upcoming deadlines</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { 
  AlertTriangle, 
  Clock, 
  AlertCircle, 
  Bell,
  Calendar,
  CheckCircle
} from 'lucide-vue-next'
import { generateSampleIPRecords, getIPTypeColor, isDeadlineApproaching, isDeadlineOverdue } from '../utils/ipData'

// Data
const ipRecords = generateSampleIPRecords()

// Generate alerts from IP records with deadlines
const allAlerts = ref(
  ipRecords
    .filter(record => record.nextDeadline && record.alertEnabled)
    .map(record => ({
      id: record.id,
      type: record.type,
      applicationCode: record.applicationCode,
      title: record.title,
      deadline: record.nextDeadline,
      deadlineDescription: record.remarks || 'Response required',
      daysInProcess: record.daysInProcess || 0
    }))
)

// Filters
const filterPriority = ref('')
const filterType = ref('')

// Computed
const overdueAlerts = computed(() => {
  let alerts = allAlerts.value.filter(alert => isDeadlineOverdue(alert.deadline))
  if (filterType.value) {
    alerts = alerts.filter(alert => alert.type === filterType.value)
  }
  return alerts
})

const dueSoonAlerts = computed(() => {
  let alerts = allAlerts.value.filter(alert => {
    if (isDeadlineOverdue(alert.deadline)) return false
    const days = getDaysRemaining(alert.deadline)
    return days <= 7 && days >= 0
  })
  if (filterType.value) {
    alerts = alerts.filter(alert => alert.type === filterType.value)
  }
  return alerts
})

const upcomingAlerts = computed(() => {
  let alerts = allAlerts.value.filter(alert => {
    if (isDeadlineOverdue(alert.deadline)) return false
    const days = getDaysRemaining(alert.deadline)
    return days > 7 && days <= 30
  })
  if (filterType.value) {
    alerts = alerts.filter(alert => alert.type === filterType.value)
  }
  return alerts
})

const filteredAlerts = computed(() => {
  if (filterPriority.value === 'overdue') return overdueAlerts.value
  if (filterPriority.value === 'due-soon') return dueSoonAlerts.value
  if (filterPriority.value === 'upcoming') return upcomingAlerts.value
  return [...overdueAlerts.value, ...dueSoonAlerts.value, ...upcomingAlerts.value]
})

const overdueCount = computed(() => overdueAlerts.value.length)
const dueSoonCount = computed(() => dueSoonAlerts.value.length)
const upcomingCount = computed(() => upcomingAlerts.value.length)
const totalActiveAlerts = computed(() => allAlerts.value.length)

// Methods
const formatDate = (dateString) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
}

const getDaysRemaining = (deadline) => {
  const deadlineDate = new Date(deadline)
  const today = new Date()
  const diff = deadlineDate.getTime() - today.getTime()
  return Math.floor(diff / (1000 * 60 * 60 * 24))
}

const getDaysOverdue = (deadline) => {
  const deadlineDate = new Date(deadline)
  const today = new Date()
  const diff = today.getTime() - deadlineDate.getTime()
  return Math.floor(diff / (1000 * 60 * 60 * 24))
}

const clearFilters = () => {
  filterPriority.value = ''
  filterType.value = ''
}
</script>