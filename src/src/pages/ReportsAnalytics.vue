<template>
  <div class="min-h-screen bg-gray-50">
    <!--Header -->
    <div class="bg-white border-b border-gray-200 px-8 py-6">
      <h1 class="text-gray-900 mb-2">Reports & Analytics</h1>
      <p class="text-gray-600 text-sm">Generate comprehensive reports for administrative and agency submissions</p>
    </div>

    <div class="p-8">
      <!-- Report Configuration -->
      <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <h2 class="text-gray-900 mb-4">Report Configuration</h2>
        <div class="grid grid-cols-4 gap-4">
          <div>
            <label class="block text-sm text-gray-700 mb-2">Report Type</label>
            <select
              v-model="selectedReportType"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="annual-summary">Annual Summary</option>
              <option value="by-type">IP Type Breakdown</option>
              <option value="by-status">Status Summary</option>
              <option value="funding">Funding & Reimbursement</option>
              <option value="timeline">Processing Timeline</option>
              <option value="productivity">Productivity Report</option>
            </select>
          </div>

          <div>
            <label class="block text-sm text-gray-700 mb-2">Year</label>
            <select
              v-model="selectedYear"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="2024">2024</option>
              <option value="2023">2023</option>
              <option value="2022">2022</option>
              <option value="all">All Years</option>
            </select>
          </div>

          <div>
            <label class="block text-sm text-gray-700 mb-2">IP Type Filter</label>
            <select
              v-model="selectedIPType"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Types</option>
              <option value="Patent">Patents Only</option>
              <option value="Copyright">Copyright Only</option>
              <option value="Trademark">Trademarks Only</option>
              <option value="Utility Model">Utility Models Only</option>
            </select>
          </div>

          <div class="flex items-end gap-2">
            <button
              @click="generateReport"
              class="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm flex items-center justify-center gap-2"
            >
              <BarChart3 class="w-4 h-4" />
              Generate Report
            </button>
          </div>
        </div>
      </div>

      <!-- Report Output -->
      <div v-if="reportGenerated" class="space-y-6">
        <!-- Summary Stats -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div class="flex items-center justify-between mb-6">
            <h2 class="text-gray-900">{{ getReportTitle() }}</h2>
            <div class="flex gap-2">
              <button
                @click="exportPDF"
                class="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm flex items-center gap-2"
              >
                <FileDown class="w-4 h-4" />
                Export PDF
              </button>
              <button
                @click="exportExcel"
                class="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm flex items-center gap-2"
              >
                <FileSpreadsheet class="w-4 h-4" />
                Export Excel
              </button>
            </div>
          </div>

          <!-- Key Metrics -->
          <div class="grid grid-cols-5 gap-4 mb-6">
            <div class="bg-blue-50 rounded-lg p-4 border border-blue-200">
              <div class="text-blue-600 text-sm mb-1">Total Filings</div>
              <div class="text-3xl text-blue-900">{{ reportData.totalFilings }}</div>
              <div class="text-xs text-blue-600 mt-1">{{ selectedYear }}</div>
            </div>

            <div class="bg-green-50 rounded-lg p-4 border border-green-200">
              <div class="text-green-600 text-sm mb-1">Granted</div>
              <div class="text-3xl text-green-900">{{ reportData.granted }}</div>
              <div class="text-xs text-green-600 mt-1">{{ getPercentage(reportData.granted, reportData.totalFilings) }}% success rate</div>
            </div>

            <div class="bg-purple-50 rounded-lg p-4 border border-purple-200">
              <div class="text-purple-600 text-sm mb-1">Ongoing</div>
              <div class="text-3xl text-purple-900">{{ reportData.ongoing }}</div>
              <div class="text-xs text-purple-600 mt-1">In process</div>
            </div>

            <div class="bg-yellow-50 rounded-lg p-4 border border-yellow-200">
              <div class="text-yellow-600 text-sm mb-1">For Filing</div>
              <div class="text-3xl text-yellow-900">{{ reportData.forFiling }}</div>
              <div class="text-xs text-yellow-600 mt-1">Ready to submit</div>
            </div>

            <div class="bg-orange-50 rounded-lg p-4 border border-orange-200">
              <div class="text-orange-600 text-sm mb-1">Average Processing</div>
              <div class="text-3xl text-orange-900">{{ reportData.avgProcessingDays }}</div>
              <div class="text-xs text-orange-600 mt-1">days</div>
            </div>
          </div>

          <!-- IP Type Breakdown -->
          <div class="mb-6">
            <h3 class="text-gray-900 mb-4">Breakdown by IP Type</h3>
            <div class="space-y-3">
              <div v-for="item in reportData.byType" :key="item.type" class="flex items-center gap-4">
                <div class="w-32 text-sm text-gray-700">{{ item.type }}</div>
                <div class="flex-1 h-8 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    :class="`h-full flex items-center px-3 text-white text-sm ${getTypeBarColor(item.type)}`"
                    :style="{ width: getPercentage(item.count, reportData.totalFilings) + '%' }"
                  >
                    {{ item.count }}
                  </div>
                </div>
                <div class="w-16 text-sm text-gray-600 text-right">
                  {{ getPercentage(item.count, reportData.totalFilings) }}%
                </div>
              </div>
            </div>
          </div>

          <!-- Status Breakdown -->
          <div class="mb-6">
            <h3 class="text-gray-900 mb-4">Breakdown by Status</h3>
            <div class="grid grid-cols-4 gap-4">
              <div v-for="item in reportData.byStatus" :key="item.status" class="bg-gray-50 rounded-lg p-4">
                <div class="text-sm text-gray-600 mb-1">{{ item.status }}</div>
                <div class="text-2xl text-gray-900">{{ item.count }}</div>
                <div class="text-xs text-gray-500 mt-1">
                  {{ getPercentage(item.count, reportData.totalFilings) }}% of total
                </div>
              </div>
            </div>
          </div>

          <!-- Funding Summary -->
          <div v-if="selectedReportType === 'funding' || selectedReportType === 'annual-summary'">
            <h3 class="text-gray-900 mb-4">Funding & Reimbursement Summary</h3>
            <div class="grid grid-cols-3 gap-6">
              <div class="bg-blue-50 rounded-lg p-6 border border-blue-200">
                <div class="text-blue-600 text-sm mb-2">Total Funding Allocated</div>
                <div class="text-3xl text-blue-900">₱{{ reportData.funding.totalAllocated.toLocaleString() }}</div>
              </div>

              <div class="bg-green-50 rounded-lg p-6 border border-green-200">
                <div class="text-green-600 text-sm mb-2">Reimbursement Completed</div>
                <div class="text-3xl text-green-900">₱{{ reportData.funding.completed.toLocaleString() }}</div>
              </div>

              <div class="bg-orange-50 rounded-lg p-6 border border-orange-200">
                <div class="text-orange-600 text-sm mb-2">Reimbursement Pending</div>
                <div class="text-3xl text-orange-900">₱{{ reportData.funding.pending.toLocaleString() }}</div>
              </div>
            </div>

            <div class="mt-4 space-y-2">
              <div v-for="source in reportData.funding.bySources" :key="source.name" class="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div class="text-sm text-gray-700">{{ source.name }}</div>
                <div class="text-sm text-gray-900">₱{{ source.amount.toLocaleString() }} ({{ source.count }} applications)</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Detailed Table -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-200">
          <div class="p-4 border-b border-gray-200">
            <h3 class="text-gray-900">Detailed Records</h3>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full">
              <thead class="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th class="px-4 py-3 text-left text-xs text-gray-600">Code</th>
                  <th class="px-4 py-3 text-left text-xs text-gray-600">Type</th>
                  <th class="px-4 py-3 text-left text-xs text-gray-600">Title</th>
                  <th class="px-4 py-3 text-left text-xs text-gray-600">Status</th>
                  <th class="px-4 py-3 text-left text-xs text-gray-600">Date Filed</th>
                  <th class="px-4 py-3 text-left text-xs text-gray-600">Source</th>
                  <th class="px-4 py-3 text-left text-xs text-gray-600">Funding</th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="record in filteredIPRecords"
                  :key="record.id"
                  class="border-b border-gray-100 hover:bg-gray-50"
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
                  <td class="px-4 py-3 text-sm text-gray-600">{{ formatDate(record.dateOfApplication) }}</td>
                  <td class="px-4 py-3 text-sm text-gray-600">{{ record.source }}</td>
                  <td class="px-4 py-3 text-sm text-gray-600">
                    {{ record.fundingAmount ? '₱' + record.fundingAmount.toLocaleString() : 'N/A' }}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div v-else class="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
        <BarChart3 class="w-16 h-16 mx-auto text-gray-300 mb-4" />
        <h3 class="text-gray-900 mb-2">Select report parameters</h3>
        <p class="text-gray-600 text-sm">Choose report type, year, and filters above, then click "Generate Report"</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { BarChart3, FileDown, FileSpreadsheet } from 'lucide-vue-next'
import { generateSampleIPRecords, getIPTypeColor, getStatusColor } from '../utils/ipData'
import type { IPRecord, IPType, IPStatus } from '../utils/ipData'

// Data
const ipRecords = generateSampleIPRecords()

// State
const selectedReportType = ref('annual-summary')
const selectedYear = ref('2024')
const selectedIPType = ref('all')
const reportGenerated = ref(false)

// Report Data
const reportData = ref({
  totalFilings: 0,
  granted: 0,
  ongoing: 0,
  forFiling: 0,
  avgProcessingDays: 0,
  byType: [] as Array<{ type: IPType; count: number }>,
  byStatus: [] as Array<{ status: IPStatus; count: number }>,
  funding: {
    totalAllocated: 0,
    completed: 0,
    pending: 0,
    bySources: [] as Array<{ name: string; amount: number; count: number }>
  }
})

// Computed
const filteredIPRecords = computed(() => {
  let records = ipRecords

  // Filter by year
  if (selectedYear.value !== 'all') {
    records = records.filter(r => r.dateOfApplication.startsWith(selectedYear.value))
  }

  // Filter by IP type
  if (selectedIPType.value !== 'all') {
    records = records.filter(r => r.type === selectedIPType.value)
  }

  return records
})

// Methods
const generateReport = () => {
  const records = filteredIPRecords.value

  // Calculate totals
  reportData.value.totalFilings = records.length
  reportData.value.granted = records.filter(r => r.status === 'Granted').length
  reportData.value.ongoing = records.filter(r => r.status === 'Ongoing').length
  reportData.value.forFiling = records.filter(r => r.status === 'For Filing').length

  // Calculate average processing days
  const totalDays = records.reduce((sum, r) => sum + (r.daysInProcess || 0), 0)
  reportData.value.avgProcessingDays = Math.round(totalDays / records.length) || 0

  // By Type
  const typeGroups: Record<string, number> = {}
  records.forEach(r => {
    typeGroups[r.type] = (typeGroups[r.type] || 0) + 1
  })
  reportData.value.byType = Object.entries(typeGroups).map(([type, count]) => ({
    type: type as IPType,
    count
  }))

  // By Status
  const statusGroups: Record<string, number> = {}
  records.forEach(r => {
    statusGroups[r.status] = (statusGroups[r.status] || 0) + 1
  })
  reportData.value.byStatus = Object.entries(statusGroups).map(([status, count]) => ({
    status: status as IPStatus,
    count
  }))

  // Funding
  const totalFunding = records.reduce((sum, r) => sum + (r.fundingAmount || 0), 0)
  const completedFunding = records
    .filter(r => r.reimbursementStatus === 'Completed')
    .reduce((sum, r) => sum + (r.fundingAmount || 0), 0)
  const pendingFunding = records
    .filter(r => r.reimbursementStatus === 'Pending' || r.reimbursementStatus === 'Ongoing')
    .reduce((sum, r) => sum + (r.fundingAmount || 0), 0)

  reportData.value.funding.totalAllocated = totalFunding
  reportData.value.funding.completed = completedFunding
  reportData.value.funding.pending = pendingFunding

  // By funding source
  const sourceGroups: Record<string, { amount: number; count: number }> = {}
  records.forEach(r => {
    if (!sourceGroups[r.fundingSource]) {
      sourceGroups[r.fundingSource] = { amount: 0, count: 0 }
    }
    sourceGroups[r.fundingSource].amount += r.fundingAmount || 0
    sourceGroups[r.fundingSource].count += 1
  })

  reportData.value.funding.bySources = Object.entries(sourceGroups).map(([name, data]) => ({
    name,
    amount: data.amount,
    count: data.count
  }))

  reportGenerated.value = true
}

const getReportTitle = () => {
  const types: Record<string, string> = {
    'annual-summary': `Annual Summary Report - ${selectedYear.value}`,
    'by-type': `IP Type Breakdown - ${selectedYear.value}`,
    'by-status': `Status Summary - ${selectedYear.value}`,
    'funding': `Funding & Reimbursement Report - ${selectedYear.value}`,
    'timeline': `Processing Timeline Report - ${selectedYear.value}`,
    'productivity': `Productivity Report - ${selectedYear.value}`
  }
  return types[selectedReportType.value] || 'Report'
}

const getPercentage = (value: number, total: number) => {
  if (total === 0) return 0
  return Math.round((value / total) * 100)
}

const getTypeBarColor = (type: string) => {
  const colors: Record<string, string> = {
    'Patent': 'bg-blue-600',
    'Copyright': 'bg-green-600',
    'Trademark': 'bg-purple-600',
    'Utility Model': 'bg-orange-600'
  }
  return colors[type] || 'bg-gray-600'
}

const formatDate = (dateString: string) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
}

const exportPDF = () => {
  alert('PDF export functionality will be implemented with a library like jsPDF')
}

const exportExcel = () => {
  alert('Excel export functionality will be implemented with a library like xlsx')
}
</script>
