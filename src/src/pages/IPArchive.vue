<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <div class="bg-white border-b border-gray-200 sticky top-0 z-10">
      <div class="px-8 py-6">
        <h1 class="text-gray-900 mb-2">IP Archive - Central Repository</h1>
        <p class="text-gray-600 text-sm">Single source of truth for all intellectual property records</p>
      </div>

      <!-- Stats Overview -->
      <div class="px-8 pb-4 grid grid-cols-5 gap-4">
        <div class="bg-blue-50 rounded-lg p-4 border border-blue-200">
          <div class="text-blue-600 text-sm mb-1">Total IP Records</div>
          <div class="text-2xl text-blue-900">{{ totalRecords }}</div>
        </div>
        <div class="bg-green-50 rounded-lg p-4 border border-green-200">
          <div class="text-green-600 text-sm mb-1">Granted</div>
          <div class="text-2xl text-green-900">{{ grantedCount }}</div>
        </div>
        <div class="bg-purple-50 rounded-lg p-4 border border-purple-200">
          <div class="text-purple-600 text-sm mb-1">Ongoing</div>
          <div class="text-2xl text-purple-900">{{ ongoingCount }}</div>
        </div>
        <div class="bg-yellow-50 rounded-lg p-4 border border-yellow-200">
          <div class="text-yellow-600 text-sm mb-1">For Filing</div>
          <div class="text-2xl text-yellow-900">{{ forFilingCount }}</div>
        </div>
        <div class="bg-orange-50 rounded-lg p-4 border border-orange-200">
          <div class="text-orange-600 text-sm mb-1">Alerts Active</div>
          <div class="text-2xl text-orange-900">{{ alertsCount }}</div>
        </div>
      </div>
    </div>

    <div class="p-8">
      <!-- Filters and Search -->
      <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <div class="grid grid-cols-12 gap-4">
          <!-- Search -->
          <div class="col-span-4">
            <label class="block text-sm text-gray-700 mb-2">Search</label>
            <div class="relative">
              <Search class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                v-model="searchQuery"
                type="text"
                placeholder="Search by code, title, author, project..."
                class="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <!-- IP Type Filter -->
          <div class="col-span-2">
            <label class="block text-sm text-gray-700 mb-2">IP Type</label>
            <select
              v-model="filterType"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Types</option>
              <option value="Patent">Patent</option>
              <option value="Copyright">Copyright</option>
              <option value="Trademark">Trademark</option>
              <option value="Utility Model">Utility Model</option>
            </select>
          </div>

          <!-- Status Filter -->
          <div class="col-span-2">
            <label class="block text-sm text-gray-700 mb-2">Status</label>
            <select
              v-model="filterStatus"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Statuses</option>
              <option value="Lacking Requirements">Lacking Requirements</option>
              <option value="Under Development">Under Development</option>
              <option value="For Filing">For Filing</option>
              <option value="Ongoing">Ongoing</option>
              <option value="Published">Published</option>
              <option value="Granted">Granted</option>
              <option value="Declined">Declined</option>
            </select>
          </div>

          <!-- Year Filter -->
          <div class="col-span-2">
            <label class="block text-sm text-gray-700 mb-2">Year</label>
            <select
              v-model="filterYear"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Years</option>
              <option value="2024">2024</option>
              <option value="2023">2023</option>
              <option value="2022">2022</option>
            </select>
          </div>

          <!-- Actions -->
          <div class="col-span-2 flex items-end gap-2">
            <button
              @click="clearFilters"
              class="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm"
            >
              Clear
            </button>
            <button
              @click="showAddRecordModal = true"
              class="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
            >
              <Plus class="w-4 h-4 inline mr-1" />
              Add IP
            </button>
          </div>
        </div>
      </div>

      <!-- Results -->
      <div class="bg-white rounded-xl shadow-sm border border-gray-200">
        <div class="p-4 border-b border-gray-200 flex items-center justify-between">
          <div class="text-sm text-gray-600">
            Showing {{ filteredRecords.length }} of {{ totalRecords }} records
          </div>
          <div class="flex gap-2">
            <button
              @click="viewMode = 'card'"
              :class="`px-3 py-1 rounded-lg text-sm transition-colors ${
                viewMode === 'card' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`"
            >
              <LayoutGrid class="w-4 h-4 inline mr-1" />
              Card View
            </button>
            <button
              @click="viewMode = 'table'"
              :class="`px-3 py-1 rounded-lg text-sm transition-colors ${
                viewMode === 'table' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`"
            >
              <List class="w-4 h-4 inline mr-1" />
              Table View
            </button>
          </div>
        </div>

        <!-- Card View -->
        <div v-if="viewMode === 'card'" class="p-6 grid grid-cols-2 gap-6">
          <div
            v-for="record in filteredRecords"
            :key="record.id"
            class="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow cursor-pointer"
            @click="selectedRecord = record"
          >
            <div class="flex items-start justify-between mb-4">
              <div>
                <div :class="`inline-block px-3 py-1 rounded-full text-xs mb-2 ${getIPTypeColor(record.type)}`">
                  {{ record.type }}
                </div>
                <div class="text-lg text-gray-900">{{ record.applicationCode }}</div>
              </div>
              <span :class="`px-3 py-1 rounded-full text-xs ${getStatusColor(record.status)}`">
                {{ record.status }}
              </span>
            </div>

            <h3 class="text-gray-900 mb-2">{{ record.title }}</h3>
            <p v-if="record.projectTitle" class="text-sm text-gray-600 mb-3">
              Project: {{ record.projectTitle }}
            </p>

            <div class="space-y-2 mb-4">
              <div class="flex items-center text-sm text-gray-600">
                <Users class="w-4 h-4 mr-2" />
                {{ record.creators.length }} Creator(s)
              </div>
              <div class="flex items-center text-sm text-gray-600">
                <Calendar class="w-4 h-4 mr-2" />
                Applied: {{ formatDate(record.dateOfApplication) }}
              </div>
              <div v-if="record.nextDeadline" class="flex items-center text-sm text-orange-600">
                <AlertCircle class="w-4 h-4 mr-2" />
                Deadline: {{ formatDate(record.nextDeadline) }}
              </div>
            </div>

            <div class="flex items-center justify-between pt-4 border-t border-gray-200">
              <span class="text-sm text-gray-600">{{ record.source }}</span>
              <span class="text-sm text-gray-600">{{ record.daysInProcess }} days in process</span>
            </div>
          </div>
        </div>

        <!-- Table View -->
        <div v-else class="overflow-x-auto">
          <table class="w-full">
            <thead class="bg-gray-50 border-b border-gray-200">
              <tr>
                <th class="px-4 py-3 text-left text-xs text-gray-600">Code</th>
                <th class="px-4 py-3 text-left text-xs text-gray-600">Type</th>
                <th class="px-4 py-3 text-left text-xs text-gray-600">Title</th>
                <th class="px-4 py-3 text-left text-xs text-gray-600">Status</th>
                <th class="px-4 py-3 text-left text-xs text-gray-600">Creators</th>
                <th class="px-4 py-3 text-left text-xs text-gray-600">Date Applied</th>
                <th class="px-4 py-3 text-left text-xs text-gray-600">Days</th>
                <th class="px-4 py-3 text-left text-xs text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="record in filteredRecords"
                :key="record.id"
                class="border-b border-gray-100 hover:bg-gray-50 cursor-pointer"
                @click="selectedRecord = record"
              >
                <td class="px-4 py-3 text-sm text-gray-900">{{ record.applicationCode }}</td>
                <td class="px-4 py-3">
                  <span :class="`px-2 py-1 rounded text-xs ${getIPTypeColor(record.type)}`">
                    {{ record.type }}
                  </span>
                </td>
                <td class="px-4 py-3 text-sm text-gray-900 max-w-xs truncate">{{ record.title }}</td>
                <td class="px-4 py-3">
                  <span :class="`px-2 py-1 rounded text-xs ${getStatusColor(record.status)}`">
                    {{ record.status }}
                  </span>
                </td>
                <td class="px-4 py-3 text-sm text-gray-600">{{ record.creators.length }}</td>
                <td class="px-4 py-3 text-sm text-gray-600">{{ formatDate(record.dateOfApplication) }}</td>
                <td class="px-4 py-3 text-sm text-gray-600">{{ record.daysInProcess }}</td>
                <td class="px-4 py-3">
                  <button
                    @click.stop="selectedRecord = record"
                    class="text-blue-600 hover:text-blue-700 text-sm"
                  >
                    View Details
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Empty State -->
        <div v-if="filteredRecords.length === 0" class="p-12 text-center">
          <Database class="w-16 h-16 mx-auto text-gray-300 mb-4" />
          <h3 class="text-gray-900 mb-2">No records found</h3>
          <p class="text-gray-600 text-sm mb-4">Try adjusting your filters or add a new IP record</p>
          <button
            @click="showAddRecordModal = true"
            class="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Add First IP Record
          </button>
        </div>
      </div>
    </div>

    <!-- Detail Modal (placeholder) -->
    <div
      v-if="selectedRecord"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-8"
      @click.self="selectedRecord = null"
    >
      <div class="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div class="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 class="text-gray-900">IP Record Details</h2>
          <button @click="selectedRecord = null" class="text-gray-400 hover:text-gray-600">
            <X class="w-6 h-6" />
          </button>
        </div>
        <div class="p-6">
          <p class="text-gray-600 text-sm mb-4">Detailed view with all fields will be implemented here...</p>
          <div class="space-y-4">
            <div>
              <label class="block text-sm text-gray-600 mb-1">Application Code</label>
              <div class="text-gray-900">{{ selectedRecord.applicationCode }}</div>
            </div>
            <div>
              <label class="block text-sm text-gray-600 mb-1">Title</label>
              <div class="text-gray-900">{{ selectedRecord.title }}</div>
            </div>
            <div>
              <label class="block text-sm text-gray-600 mb-1">Type</label>
              <span :class="`px-3 py-1 rounded-full text-sm ${getIPTypeColor(selectedRecord.type)}`">
                {{ selectedRecord.type }}
              </span>
            </div>
            <div>
              <label class="block text-sm text-gray-600 mb-1">Status</label>
              <span :class="`px-3 py-1 rounded-full text-sm ${getStatusColor(selectedRecord.status)}`">
                {{ selectedRecord.status }}
              </span>
            </div>
            <div>
              <label class="block text-sm text-gray-600 mb-1">Creators</label>
              <div class="space-y-2">
                <div v-for="creator in selectedRecord.creators" :key="creator.id" class="text-gray-900">
                  {{ creator.name }} ({{ creator.role }})
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { 
  Search, 
  Plus, 
  LayoutGrid, 
  List, 
  Database,
  Users,
  Calendar,
  AlertCircle,
  X
} from 'lucide-vue-next'
import { generateSampleIPRecords, getStatusColor, getIPTypeColor } from '../utils/ipData'
import type { IPRecord, IPType, IPStatus } from '../utils/ipData'

// Data
const ipRecords = ref<IPRecord[]>(generateSampleIPRecords())

// Filters
const searchQuery = ref('')
const filterType = ref<string>('')
const filterStatus = ref<string>('')
const filterYear = ref<string>('')
const viewMode = ref<'card' | 'table'>('card')

// Modals
const showAddRecordModal = ref(false)
const selectedRecord = ref<IPRecord | null>(null)

// Computed
const filteredRecords = computed(() => {
  let results = ipRecords.value

  // Search filter
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    results = results.filter(record => 
      record.applicationCode.toLowerCase().includes(query) ||
      record.title.toLowerCase().includes(query) ||
      record.projectTitle?.toLowerCase().includes(query) ||
      record.creators.some(c => c.name.toLowerCase().includes(query))
    )
  }

  // Type filter
  if (filterType.value) {
    results = results.filter(record => record.type === filterType.value)
  }

  // Status filter
  if (filterStatus.value) {
    results = results.filter(record => record.status === filterStatus.value)
  }

  // Year filter
  if (filterYear.value) {
    results = results.filter(record => 
      record.dateOfApplication.startsWith(filterYear.value)
    )
  }

  return results
})

const totalRecords = computed(() => ipRecords.value.length)
const grantedCount = computed(() => ipRecords.value.filter(r => r.status === 'Granted').length)
const ongoingCount = computed(() => ipRecords.value.filter(r => r.status === 'Ongoing').length)
const forFilingCount = computed(() => ipRecords.value.filter(r => r.status === 'For Filing').length)
const alertsCount = computed(() => ipRecords.value.filter(r => r.alertEnabled && r.nextDeadline).length)

// Methods
const clearFilters = () => {
  searchQuery.value = ''
  filterType.value = ''
  filterStatus.value = ''
  filterYear.value = ''
}

const formatDate = (dateString: string) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
}
</script>
