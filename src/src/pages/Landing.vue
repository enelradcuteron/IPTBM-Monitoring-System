<template>
  <div>
    <!-- Hero Section -->
    <section class="bg-gray-100 py-8">
      <div class="max-w-7xl mx-auto px-6">
        <div class="rounded-3xl overflow-hidden bg-gradient-to-r from-blue-600 to-blue-800 p-12 text-white text-center">
          <h1 class="text-4xl mb-4">IPTBM Monitoring System</h1>
          <p class="text-xl text-yellow-300 font-semibold">INTELLECTUAL PROPERTY TECHNOLOGY AND BUSINESS MANAGEMENT</p>
        </div>
      </div>
    </section>

    <!-- Main Content -->
    <div class="max-w-7xl mx-auto px-6 py-12">
      <div class="mb-8">
        <h2 class="text-gray-900 mb-6">Approved Intellectual Properties</h2>

        <!-- Search and Filter -->
        <div class="flex flex-col md:flex-row gap-4 mb-6">
          <div class="relative flex-1">
            <Search class="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              v-model="searchTerm"
              type="text"
              class="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Search approved IPs..."
            />
          </div>

          <div class="relative md:w-64">
            <Filter class="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <select
              v-model="selectedType"
              class="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
            >
              <option value="all">All Types</option>
              <option value="Patent">Patent</option>
              <option value="Copyright">Copyright</option>
              <option value="Trademark">Trademark</option>
              <option value="Utility Model">Utility Model</option>
            </select>
          </div>
        </div>

        <!-- Advanced Filters -->
        <div v-if="showAdvancedFilters" class="flex flex-col md:flex-row gap-4 mb-6">
          <div class="relative md:w-64">
            <Filter class="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <select
              v-model="selectedYear"
              class="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
            >
              <option value="all">All Years</option>
              <option v-for="year in uniqueYears" :key="year" :value="year.toString()">{{ year }}</option>
            </select>
          </div>

          <div class="relative md:w-64">
            <Filter class="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <select
              v-model="selectedAuthor"
              class="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
            >
              <option value="all">All Authors</option>
              <option v-for="author in uniqueAuthors" :key="author" :value="author">{{ author }}</option>
            </select>
          </div>

          <div class="relative md:w-64">
            <Filter class="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <select
              v-model="selectedStatus"
              class="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
            >
              <option value="all">All Statuses</option>
              <option value="Approved">Approved</option>
              <option value="Published">Published</option>
            </select>
          </div>
        </div>

        <!-- Toggle Advanced Filters -->
        <button
          @click="showAdvancedFilters = !showAdvancedFilters"
          class="text-sm text-gray-500 hover:text-gray-700 mb-4"
        >
          <SlidersHorizontal class="w-4 h-4 inline mr-1" />
          {{ showAdvancedFilters ? 'Hide Advanced Filters' : 'Show Advanced Filters' }}
        </button>

        <!-- Results count -->
        <p class="text-sm text-gray-600 mb-6">
          Showing {{ filteredIPs.length }} of {{ mockApprovedIPs.length }} approved IPs
        </p>
      </div>

      <!-- IP Newsfeed -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="ip in filteredIPs"
          :key="ip.id"
          class="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow"
        >
          <!-- Placeholder for Image -->
          <div class="relative h-48 overflow-hidden bg-gradient-to-br from-blue-100 to-blue-50 flex items-center justify-center">
            <FileText class="w-16 h-16 text-blue-300" />
            <div class="absolute top-3 right-3">
              <span :class="`px-3 py-1 rounded-full text-xs ${getTypeColor(ip.type)} backdrop-blur-sm`">
                {{ ip.type }}
              </span>
            </div>
          </div>

          <div class="p-6">
            <div class="flex items-center justify-between mb-3">
              <div class="flex items-center gap-1 text-xs text-gray-500">
                <Calendar class="w-3 h-3" />
                {{ ip.dateApproved }}
              </div>
            </div>

            <h3 class="text-gray-900 mb-2 line-clamp-2">{{ ip.title }}</h3>
            
            <p class="text-sm text-gray-600 mb-4 line-clamp-3">
              {{ ip.description }}
            </p>

            <div class="flex items-center gap-2 text-sm text-gray-500 mb-4">
              <FileText class="w-4 h-4" />
              {{ ip.inventor }}
            </div>

            <button
              @click="onViewDetails(ip.id)"
              class="w-full py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
            >
              View Details
            </button>
          </div>
        </div>
      </div>

      <div v-if="filteredIPs.length === 0" class="text-center py-12">
        <FileText class="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <p class="text-gray-500">No approved IPs found matching your criteria.</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { Search, Filter, Calendar, FileText, SlidersHorizontal } from 'lucide-vue-next'

interface IP {
  id: number
  title: string
  type: 'Patent' | 'Copyright' | 'Trademark' | 'Utility Model'
  description: string
  dateApproved: string
  inventor: string
  status: 'Approved' | 'Published'
  year: number
}

interface Props {
  onViewDetails: (ipId: number) => void
  onNavigate: (page: string) => void
}

const props = defineProps<Props>()

const searchTerm = ref('')
const selectedType = ref('all')
const selectedYear = ref('all')
const selectedAuthor = ref('all')
const selectedStatus = ref('all')
const showAdvancedFilters = ref(false)

const mockApprovedIPs: IP[] = [
  {
    id: 1,
    title: 'AI-Powered Image Recognition System',
    type: 'Patent',
    description: 'An advanced AI system that uses deep learning to recognize and classify images with 99% accuracy for medical diagnosis applications.',
    dateApproved: '2024-12-05',
    inventor: 'Dr. John Doe',
    status: 'Approved',
    year: 2024
  },
  {
    id: 2,
    title: 'University Logo and Brand Identity',
    type: 'Trademark',
    description: 'Official trademark registration for the university logo, symbols, and brand identity elements.',
    dateApproved: '2024-11-28',
    inventor: 'University Branding Team',
    status: 'Published',
    year: 2024
  },
  {
    id: 3,
    title: 'Research Paper: Blockchain in Education',
    type: 'Copyright',
    description: 'Comprehensive research paper on implementing blockchain technology in educational record management systems.',
    dateApproved: '2024-11-20',
    inventor: 'Dr. Jane Smith',
    status: 'Approved',
    year: 2024
  },
  {
    id: 4,
    title: 'IoT Security Protocol Enhancement',
    type: 'Patent',
    description: 'A novel security protocol for IoT devices to prevent unauthorized access while maintaining low power consumption.',
    dateApproved: '2024-11-15',
    inventor: 'Prof. Mike Johnson',
    status: 'Published',
    year: 2024
  },
  {
    id: 5,
    title: 'Eco-Friendly Water Filtration Device',
    type: 'Utility Model',
    description: 'A compact, sustainable water filtration system designed for rural communities with limited access to clean water.',
    dateApproved: '2024-11-10',
    inventor: 'Engineering Department',
    status: 'Approved',
    year: 2024
  },
  {
    id: 6,
    title: 'Educational Software Platform',
    type: 'Copyright',
    description: 'Interactive learning management system with AI-powered personalized education paths for students.',
    dateApproved: '2024-10-30',
    inventor: 'IT Development Team',
    status: 'Published',
    year: 2024
  }
]

const uniqueYears = computed(() => 
  Array.from(new Set(mockApprovedIPs.map(ip => ip.year))).sort((a, b) => b - a)
)

const uniqueAuthors = computed(() => 
  Array.from(new Set(mockApprovedIPs.map(ip => ip.inventor))).sort()
)

const filteredIPs = computed(() => {
  return mockApprovedIPs.filter(ip => {
    const matchesSearch = ip.title.toLowerCase().includes(searchTerm.value.toLowerCase()) ||
                         ip.description.toLowerCase().includes(searchTerm.value.toLowerCase()) ||
                         ip.inventor.toLowerCase().includes(searchTerm.value.toLowerCase())
    const matchesType = selectedType.value === 'all' || ip.type === selectedType.value
    const matchesYear = selectedYear.value === 'all' || ip.year.toString() === selectedYear.value
    const matchesAuthor = selectedAuthor.value === 'all' || ip.inventor === selectedAuthor.value
    const matchesStatus = selectedStatus.value === 'all' || ip.status === selectedStatus.value
    return matchesSearch && matchesType && matchesYear && matchesAuthor && matchesStatus
  })
})

const getTypeColor = (type: string) => {
  switch (type) {
    case 'Patent':
      return 'bg-blue-100 text-blue-700'
    case 'Copyright':
      return 'bg-purple-100 text-purple-700'
    case 'Trademark':
      return 'bg-green-100 text-green-700'
    case 'Utility Model':
      return 'bg-orange-100 text-orange-700'
    default:
      return 'bg-gray-100 text-gray-700'
  }
}

const onViewDetails = (ipId: number) => {
  props.onViewDetails(ipId)
}
</script>
