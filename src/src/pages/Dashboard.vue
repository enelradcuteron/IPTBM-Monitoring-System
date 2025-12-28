<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Welcome Header -->
    <div class="bg-white border-b border-gray-200 px-8 py-6">
      <h1 class="text-gray-900 mb-1">Welcome back, {{ userName }}!</h1>
      <p class="text-gray-600 text-sm">Administrator Dashboard</p>
    </div>

    <div class="p-8">
      <!-- Quick Action Cards -->
      <div class="grid grid-cols-3 gap-6 mb-8">
        <button
          @click="onNavigate('archive')"
          class="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow text-left group"
        >
          <div class="flex items-start justify-between mb-4">
            <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-600 transition-colors">
              <Database class="w-6 h-6 text-blue-600 group-hover:text-white transition-colors" />
            </div>
          </div>
          <h3 class="text-gray-900 mb-2">IP Archive</h3>
          <p class="text-sm text-gray-600 mb-3">Central repository for all IP records</p>
          <div class="flex items-center text-blue-600 text-sm">
            <span>Manage Records</span>
            <ArrowRight class="w-4 h-4 ml-1" />
          </div>
        </button>

        <button
          @click="onNavigate('projects')"
          class="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow text-left group"
        >
          <div class="flex items-start justify-between mb-4">
            <div class="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center group-hover:bg-purple-600 transition-colors">
              <FolderKanban class="w-6 h-6 text-purple-600 group-hover:text-white transition-colors" />
            </div>
          </div>
          <h3 class="text-gray-900 mb-2">Project Tracking</h3>
          <p class="text-sm text-gray-600 mb-3">Monitor ongoing university projects</p>
          <div class="flex items-center text-purple-600 text-sm">
            <span>Track Projects</span>
            <ArrowRight class="w-4 h-4 ml-1" />
          </div>
        </button>

        <button
          @click="onNavigate('alerts')"
          class="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow text-left group"
        >
          <div class="flex items-start justify-between mb-4">
            <div class="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center group-hover:bg-orange-600 transition-colors">
              <AlertCircle class="w-6 h-6 text-orange-600 group-hover:text-white transition-colors" />
            </div>
            <span v-if="activeAlertsCount > 0" class="px-2 py-1 bg-red-500 text-white rounded-full text-xs">
              {{ activeAlertsCount }}
            </span>
          </div>
          <h3 class="text-gray-900 mb-2">Alerts & Deadlines</h3>
          <p class="text-sm text-gray-600 mb-3">Monitor critical deadlines</p>
          <div class="flex items-center text-orange-600 text-sm">
            <span>View Alerts</span>
            <ArrowRight class="w-4 h-4 ml-1" />
          </div>
        </button>
      </div>

      <!-- Summary Section -->
      <div class="mb-8">
        <h2 class="text-gray-900 mb-4">IP Records Summary</h2>
        <div class="grid grid-cols-4 gap-6">
          <div class="bg-white rounded-xl border border-gray-200 p-6">
            <div class="flex items-center justify-between mb-2">
              <div class="text-sm text-gray-600">Total IP Records</div>
              <Database class="w-5 h-5 text-gray-400" />
            </div>
            <div class="text-3xl text-blue-600 mb-1">{{ totalIPRecords }}</div>
            <div class="text-xs text-gray-500">All types</div>
          </div>

          <div class="bg-white rounded-xl border border-gray-200 p-6">
            <div class="flex items-center justify-between mb-2">
              <div class="text-sm text-gray-600">Granted</div>
              <CheckCircle class="w-5 h-5 text-green-500" />
            </div>
            <div class="text-3xl text-green-600 mb-1">{{ grantedCount }}</div>
            <div class="text-xs text-gray-500">{{ getPercentage(grantedCount, totalIPRecords) }}% success rate</div>
          </div>

          <div class="bg-white rounded-xl border border-gray-200 p-6">
            <div class="flex items-center justify-between mb-2">
              <div class="text-sm text-gray-600">Ongoing</div>
              <Clock class="w-5 h-5 text-purple-500" />
            </div>
            <div class="text-3xl text-purple-600 mb-1">{{ ongoingCount }}</div>
            <div class="text-xs text-gray-500">In process</div>
          </div>

          <div class="bg-white rounded-xl border border-gray-200 p-6">
            <div class="flex items-center justify-between mb-2">
              <div class="text-sm text-gray-600">Active Alerts</div>
              <Bell class="w-5 h-5 text-orange-500" />
            </div>
            <div class="text-3xl text-orange-600 mb-1">{{ activeAlertsCount }}</div>
            <div class="text-xs text-gray-500">Requires attention</div>
          </div>
        </div>
      </div>

      <!-- IP Type Breakdown -->
      <div class="mb-8">
        <h2 class="text-gray-900 mb-4">IP Type Distribution</h2>
        <div class="bg-white rounded-xl border border-gray-200 p-6">
          <div class="grid grid-cols-4 gap-6">
            <div class="text-center">
              <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <FileText class="w-8 h-8 text-blue-600" />
              </div>
              <div class="text-2xl text-gray-900 mb-1">{{ patentCount }}</div>
              <div class="text-sm text-gray-600">Patents</div>
            </div>
            <div class="text-center">
              <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Copyright class="w-8 h-8 text-green-600" />
              </div>
              <div class="text-2xl text-gray-900 mb-1">{{ copyrightCount }}</div>
              <div class="text-sm text-gray-600">Copyright</div>
            </div>
            <div class="text-center">
              <div class="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Award class="w-8 h-8 text-purple-600" />
              </div>
              <div class="text-2xl text-gray-900 mb-1">{{ trademarkCount }}</div>
              <div class="text-sm text-gray-600">Trademarks</div>
            </div>
            <div class="text-center">
              <div class="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Lightbulb class="w-8 h-8 text-orange-600" />
              </div>
              <div class="text-2xl text-gray-900 mb-1">{{ utilityModelCount }}</div>
              <div class="text-sm text-gray-600">Utility Models</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Two Column Layout -->
      <div class="grid grid-cols-2 gap-6 mb-8">
        <!-- Recent Activity -->
        <div class="bg-white rounded-xl border border-gray-200">
          <div class="p-6 border-b border-gray-200 flex items-center justify-between">
            <h2 class="text-gray-900">Recent IP Activity</h2>
            <button
              @click="onNavigate('archive')"
              class="text-blue-600 hover:text-blue-700 text-sm"
            >
              View All
            </button>
          </div>
          <div class="divide-y divide-gray-100">
            <div
              v-for="activity in recentActivity"
              :key="activity.id"
              class="p-6 hover:bg-gray-50 transition-colors cursor-pointer"
              @click="onNavigate('archive')"
            >
              <div class="flex items-start justify-between mb-2">
                <h3 class="text-gray-900 text-sm">{{ activity.title }}</h3>
                <span :class="`px-2 py-1 rounded text-xs ${getStatusBadgeClass(activity.status)}`">
                  {{ activity.status }}
                </span>
              </div>
              <div class="text-xs text-gray-600 mb-1">{{ activity.applicant }} • {{ activity.date }}</div>
              <div class="flex items-center gap-2">
                <span :class="`px-2 py-1 rounded text-xs ${getTypeBadgeClass(activity.type)}`">
                  {{ activity.type }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- Project Status -->
        <div class="bg-white rounded-xl border border-gray-200">
          <div class="p-6 border-b border-gray-200 flex items-center justify-between">
            <h2 class="text-gray-900">Ongoing Projects</h2>
            <button
              @click="onNavigate('projects')"
              class="text-purple-600 hover:text-purple-700 text-sm"
            >
              View All
            </button>
          </div>
          <div class="p-6">
            <div class="grid grid-cols-2 gap-4 mb-6">
              <div class="bg-blue-50 rounded-lg p-4">
                <div class="text-blue-600 text-sm mb-1">Total Projects</div>
                <div class="text-2xl text-blue-900">{{ totalProjects }}</div>
              </div>
              <div class="bg-green-50 rounded-lg p-4">
                <div class="text-green-600 text-sm mb-1">Ready for Filing</div>
                <div class="text-2xl text-green-900">{{ readyForFilingCount }}</div>
              </div>
            </div>
            <div class="space-y-3">
              <div
                v-for="project in featuredProjects"
                :key="project.id"
                class="p-4 border border-gray-200 rounded-lg hover:border-purple-300 transition-colors cursor-pointer"
                @click="onNavigate('projects')"
              >
                <div class="flex items-center justify-between mb-2">
                  <div class="text-sm text-gray-900">{{ project.title }}</div>
                  <span :class="`px-2 py-1 rounded text-xs ${getPriorityBadgeClass(project.priority)}`">
                    {{ project.priority }}
                  </span>
                </div>
                <div class="flex items-center gap-2">
                  <div class="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      :class="`h-full ${getReadinessColor(project.readiness)}`"
                      :style="{ width: project.readiness + '%' }"
                    ></div>
                  </div>
                  <span class="text-xs text-gray-600">{{ project.readiness }}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Analytics & Reports -->
      <div class="bg-white rounded-xl border border-gray-200">
        <div class="p-6 border-b border-gray-200 flex items-center justify-between">
          <h2 class="text-gray-900">Quick Analytics</h2>
          <button
            @click="onNavigate('reports')"
            class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm flex items-center gap-2"
          >
            <BarChart3 class="w-4 h-4" />
            Full Reports
          </button>
        </div>
        <div class="p-6">
          <div class="grid grid-cols-4 gap-6">
            <div class="text-center">
              <div class="flex items-center justify-center gap-2 mb-2">
                <TrendingUp class="w-5 h-5 text-blue-600" />
                <span class="text-sm text-gray-600">Total Filings</span>
              </div>
              <div class="text-3xl text-gray-900 mb-1">{{ totalIPRecords }}</div>
              <div class="text-xs text-green-600">All time</div>
            </div>

            <div class="text-center">
              <div class="flex items-center justify-center gap-2 mb-2">
                <CheckCircle class="w-5 h-5 text-green-600" />
                <span class="text-sm text-gray-600">Success Rate</span>
              </div>
              <div class="text-3xl text-gray-900 mb-1">{{ getPercentage(grantedCount, totalIPRecords) }}%</div>
              <div class="text-xs text-gray-600">Granted IPs</div>
            </div>

            <div class="text-center">
              <div class="flex items-center justify-center gap-2 mb-2">
                <Clock class="w-5 h-5 text-purple-600" />
                <span class="text-sm text-gray-600">Avg. Processing</span>
              </div>
              <div class="text-3xl text-gray-900 mb-1">{{ avgProcessingDays }}</div>
              <div class="text-xs text-gray-600">days</div>
            </div>

            <div class="text-center">
              <div class="flex items-center justify-center gap-2 mb-2">
                <DollarSign class="w-5 h-5 text-orange-600" />
                <span class="text-sm text-gray-600">Total Funding</span>
              </div>
              <div class="text-3xl text-gray-900 mb-1">₱{{ (totalFunding / 1000).toFixed(0) }}K</div>
              <div class="text-xs text-gray-600">Allocated</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import {
  Database,
  FolderKanban,
  AlertCircle,
  ArrowRight,
  CheckCircle,
  Clock,
  Bell,
  FileText,
  Copyright,
  Award,
  Lightbulb,
  BarChart3,
  TrendingUp,
  DollarSign
} from 'lucide-vue-next'
import { generateSampleIPRecords } from '../utils/ipData'
import { generateSampleProjects } from '../utils/projectData'

defineProps({
  userName: {
    type: String,
    required: true
  },
  userRole: {
    type: String,
    required: true
  },
  onNavigate: {
    type: Function,
    required: true
  }
})

// Load sample data
const ipRecords = generateSampleIPRecords()
const projects = generateSampleProjects()

// IP Record Statistics
const totalIPRecords = computed(() => ipRecords.length)
const grantedCount = computed(() => ipRecords.filter(r => r.status === 'Granted').length)
const ongoingCount = computed(() => ipRecords.filter(r => r.status === 'Ongoing').length)
const activeAlertsCount = computed(() => ipRecords.filter(r => r.alertEnabled && r.nextDeadline).length)

// IP Type Counts
const patentCount = computed(() => ipRecords.filter(r => r.type === 'Patent').length)
const copyrightCount = computed(() => ipRecords.filter(r => r.type === 'Copyright').length)
const trademarkCount = computed(() => ipRecords.filter(r => r.type === 'Trademark').length)
const utilityModelCount = computed(() => ipRecords.filter(r => r.type === 'Utility Model').length)

// Analytics
const avgProcessingDays = computed(() => {
  const total = ipRecords.reduce((sum, r) => sum + (r.daysInProcess || 0), 0)
  return Math.round(total / ipRecords.length) || 0
})

const totalFunding = computed(() => {
  return ipRecords.reduce((sum, r) => sum + (r.fundingAmount || 0), 0)
})

// Project Statistics
const totalProjects = computed(() => projects.length)
const readyForFilingCount = computed(() => projects.filter(p => p.stage === 'Ready for Filing').length)

// Recent Activity (last 3 IP records)
const recentActivity = computed(() => {
  return ipRecords
    .slice()
    .sort((a, b) => new Date(b.lastModifiedDate).getTime() - new Date(a.lastModifiedDate).getTime())
    .slice(0, 3)
    .map(record => ({
      id: record.id,
      title: record.title.length > 50 ? record.title.substring(0, 50) + '...' : record.title,
      applicant: record.creators[0]?.name || 'Unknown',
      date: formatDate(record.dateOfApplication),
      status: record.status,
      type: record.type
    }))
})

// Featured Projects (top 3 by readiness)
const featuredProjects = computed(() => {
  return projects
    .slice()
    .sort((a, b) => b.ipReadiness - a.ipReadiness)
    .slice(0, 3)
    .map(project => ({
      id: project.id,
      title: project.title.length > 40 ? project.title.substring(0, 40) + '...' : project.title,
      readiness: project.ipReadiness,
      priority: project.priority
    }))
})

// Helper Functions
const getPercentage = (value, total) => {
  if (total === 0) return 0
  return Math.round((value / total) * 100)
}

const formatDate = (dateString) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
}

const getStatusBadgeClass = (status) => {
  const classes = {
    'Granted': 'bg-green-100 text-green-700',
    'Ongoing': 'bg-purple-100 text-purple-700',
    'For Filing': 'bg-blue-100 text-blue-700',
    'Under Development': 'bg-yellow-100 text-yellow-700',
    'Lacking Requirements': 'bg-red-100 text-red-700',
    'Declined': 'bg-gray-100 text-gray-700',
    'Published': 'bg-indigo-100 text-indigo-700'
  }
  return classes[status] || 'bg-gray-100 text-gray-700'
}

const getTypeBadgeClass = (type) => {
  const classes = {
    'Patent': 'bg-blue-600 text-white',
    'Copyright': 'bg-green-600 text-white',
    'Trademark': 'bg-purple-600 text-white',
    'Utility Model': 'bg-orange-600 text-white'
  }
  return classes[type] || 'bg-gray-600 text-white'
}

const getPriorityBadgeClass = (priority) => {
  const classes = {
    'Critical': 'bg-red-100 text-red-700',
    'High': 'bg-orange-100 text-orange-700',
    'Medium': 'bg-blue-100 text-blue-700',
    'Low': 'bg-gray-100 text-gray-700'
  }
  return classes[priority] || 'bg-gray-100 text-gray-700'
}

const getReadinessColor = (readiness) => {
  if (readiness >= 80) return 'bg-green-500'
  if (readiness >= 50) return 'bg-yellow-500'
  return 'bg-blue-500'
}
</script>