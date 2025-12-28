<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <div class="bg-white border-b border-gray-200 px-8 py-6">
      <h1 class="text-gray-900 mb-2">Project Tracking</h1>
      <p class="text-gray-600 text-sm">Monitor ongoing university projects before formal IP filing</p>
    </div>

    <div class="p-8">
      <!-- Stats -->
      <div class="grid grid-cols-6 gap-4 mb-6">
        <div class="bg-white rounded-lg p-4 border border-gray-200">
          <div class="text-gray-600 text-sm mb-1">Total Projects</div>
          <div class="text-2xl text-gray-900">{{ projects.length }}</div>
        </div>
        <div class="bg-green-50 rounded-lg p-4 border border-green-200">
          <div class="text-green-600 text-sm mb-1">Ready for Filing</div>
          <div class="text-2xl text-green-900">{{ readyForFilingCount }}</div>
        </div>
        <div class="bg-blue-50 rounded-lg p-4 border border-blue-200">
          <div class="text-blue-600 text-sm mb-1">In Development</div>
          <div class="text-2xl text-blue-900">{{ inDevelopmentCount }}</div>
        </div>
        <div class="bg-purple-50 rounded-lg p-4 border border-purple-200">
          <div class="text-purple-600 text-sm mb-1">Testing Phase</div>
          <div class="text-2xl text-purple-900">{{ inTestingCount }}</div>
        </div>
        <div class="bg-yellow-50 rounded-lg p-4 border border-yellow-200">
          <div class="text-yellow-600 text-sm mb-1">Conceptual</div>
          <div class="text-2xl text-yellow-900">{{ conceptualCount }}</div>
        </div>
        <div class="bg-orange-50 rounded-lg p-4 border border-orange-200">
          <div class="text-orange-600 text-sm mb-1">High Priority</div>
          <div class="text-2xl text-orange-900">{{ highPriorityCount }}</div>
        </div>
      </div>

      <!-- Filters -->
      <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <div class="grid grid-cols-12 gap-4">
          <div class="col-span-4">
            <label class="block text-sm text-gray-700 mb-2">Search Projects</label>
            <div class="relative">
              <Search class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                v-model="searchQuery"
                type="text"
                placeholder="Search by title, leader, department..."
                class="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div class="col-span-2">
            <label class="block text-sm text-gray-700 mb-2">Stage</label>
            <select
              v-model="filterStage"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Stages</option>
              <option value="Conceptual">Conceptual</option>
              <option value="Development">Development</option>
              <option value="Testing">Testing</option>
              <option value="Ready for Filing">Ready for Filing</option>
              <option value="Filed">Filed</option>
            </select>
          </div>

          <div class="col-span-2">
            <label class="block text-sm text-gray-700 mb-2">Intended IP Type</label>
            <select
              v-model="filterIPType"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Types</option>
              <option value="Patent">Patent</option>
              <option value="Copyright">Copyright</option>
              <option value="Trademark">Trademark</option>
              <option value="Utility Model">Utility Model</option>
              <option value="Undecided">Undecided</option>
            </select>
          </div>

          <div class="col-span-2">
            <label class="block text-sm text-gray-700 mb-2">Priority</label>
            <select
              v-model="filterPriority"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Priorities</option>
              <option value="Critical">Critical</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>

          <div class="col-span-2 flex items-end gap-2">
            <button
              @click="clearFilters"
              class="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm"
            >
              Clear
            </button>
            <button
              @click="showAddProjectModal = true"
              class="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
            >
              <Plus class="w-4 h-4 inline mr-1" />
              Add Project
            </button>
          </div>
        </div>
      </div>

      <!-- Projects List -->
      <div class="space-y-4">
        <div
          v-for="project in filteredProjects"
          :key="project.id"
          class="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow cursor-pointer"
          @click="selectedProject = project"
        >
          <div class="flex items-start justify-between mb-4">
            <div class="flex-1">
              <div class="flex items-center gap-2 mb-2">
                <h3 class="text-gray-900">{{ project.title }}</h3>
                <span :class="`px-2 py-1 rounded text-xs ${getPriorityColor(project.priority)}`">
                  {{ project.priority }} Priority
                </span>
              </div>
              <p class="text-sm text-gray-600">{{ project.description }}</p>
            </div>
            <span :class="`px-3 py-1 rounded-full text-xs ml-4 ${getProjectStageColor(project.stage)}`">
              {{ project.stage }}
            </span>
          </div>

          <div class="grid grid-cols-4 gap-4 mb-4">
            <div>
              <div class="text-xs text-gray-600 mb-1">Project Leader</div>
              <div class="text-sm text-gray-900">{{ project.projectLeader.name }}</div>
              <div class="text-xs text-gray-600">{{ project.department }}</div>
            </div>
            <div>
              <div class="text-xs text-gray-600 mb-1">Intended IP Type</div>
              <div class="text-sm text-gray-900">{{ project.intendedIPType }}</div>
            </div>
            <div>
              <div class="text-xs text-gray-600 mb-1">IP Readiness</div>
              <div class="flex items-center gap-2">
                <div class="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    :class="`h-full transition-all ${
                      project.ipReadiness >= 80 ? 'bg-green-500' :
                      project.ipReadiness >= 50 ? 'bg-yellow-500' : 'bg-blue-500'
                    }`"
                    :style="{ width: project.ipReadiness + '%' }"
                  ></div>
                </div>
                <span class="text-sm text-gray-900">{{ project.ipReadiness }}%</span>
              </div>
            </div>
            <div>
              <div class="text-xs text-gray-600 mb-1">Willingness for IP</div>
              <div :class="`text-sm ${getWillingnessColor(project.projectLeader.willingnessForIP)}`">
                {{ project.projectLeader.willingnessForIP }}
              </div>
            </div>
          </div>

          <div class="flex items-center justify-between pt-4 border-t border-gray-200">
            <div class="flex items-center gap-4 text-sm text-gray-600">
              <div class="flex items-center gap-1">
                <Users class="w-4 h-4" />
                <span>{{ project.teamMembers.length + 1 }} members</span>
              </div>
              <div class="flex items-center gap-1">
                <Calendar class="w-4 h-4" />
                <span>Started {{ formatDate(project.startDate) }}</span>
              </div>
              <div v-if="project.nextFollowUpDate" class="flex items-center gap-1 text-orange-600">
                <AlertCircle class="w-4 h-4" />
                <span>Follow-up: {{ formatDate(project.nextFollowUpDate) }}</span>
              </div>
            </div>
            <button
              @click.stop="selectedProject = project"
              class="text-blue-600 hover:text-blue-700 text-sm"
            >
              View Details →
            </button>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div v-if="filteredProjects.length === 0" class="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
        <FolderKanban class="w-16 h-16 mx-auto text-gray-300 mb-4" />
        <h3 class="text-gray-900 mb-2">No projects found</h3>
        <p class="text-gray-600 text-sm mb-4">Start tracking university projects that may need IP protection</p>
        <button
          @click="showAddProjectModal = true"
          class="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Add First Project
        </button>
      </div>
    </div>

    <!-- Project Detail Modal (placeholder) -->
    <div
      v-if="selectedProject"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-8"
      @click.self="selectedProject = null"
    >
      <div class="bg-white rounded-xl max-w-5xl w-full max-h-[90vh] overflow-y-auto">
        <div class="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 class="text-gray-900">Project Details</h2>
          <button @click="selectedProject = null" class="text-gray-400 hover:text-gray-600">
            <X class="w-6 h-6" />
          </button>
        </div>
        <div class="p-6">
          <div class="space-y-6">
            <div>
              <h3 class="text-gray-900 mb-2">{{ selectedProject.title }}</h3>
              <p class="text-gray-600">{{ selectedProject.description }}</p>
            </div>

            <div class="grid grid-cols-2 gap-6">
              <div>
                <label class="block text-sm text-gray-600 mb-1">Project Leader</label>
                <div class="text-gray-900">{{ selectedProject.projectLeader.name }}</div>
                <div class="text-sm text-gray-600">{{ selectedProject.projectLeader.role }}</div>
                <div class="text-sm text-gray-600">{{ selectedProject.projectLeader.email }}</div>
              </div>
              <div>
                <label class="block text-sm text-gray-600 mb-1">IP Willingness</label>
                <div :class="`text-sm ${getWillingnessColor(selectedProject.projectLeader.willingnessForIP)}`">
                  {{ selectedProject.projectLeader.willingnessForIP }}
                </div>
                <div v-if="selectedProject.projectLeader.notes" class="text-sm text-gray-600 mt-1">
                  {{ selectedProject.projectLeader.notes }}
                </div>
              </div>
            </div>

            <div>
              <label class="block text-sm text-gray-600 mb-2">Assessment Notes</label>
              <ul class="space-y-1">
                <li v-for="(note, index) in selectedProject.assessmentNotes" :key="index" class="text-sm text-gray-700 flex items-start">
                  <span class="text-green-600 mr-2">✓</span>
                  {{ note }}
                </li>
              </ul>
            </div>

            <div v-if="selectedProject.barriersToFiling && selectedProject.barriersToFiling.length > 0">
              <label class="block text-sm text-gray-600 mb-2">Barriers to Filing</label>
              <ul class="space-y-1">
                <li v-for="(barrier, index) in selectedProject.barriersToFiling" :key="index" class="text-sm text-gray-700 flex items-start">
                  <span class="text-orange-600 mr-2">⚠</span>
                  {{ barrier }}
                </li>
              </ul>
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
  Users, 
  Calendar, 
  AlertCircle, 
  X,
  FolderKanban
} from 'lucide-vue-next'
import { 
  generateSampleProjects, 
  getProjectStageColor, 
  getWillingnessColor,
  getPriorityColor
} from '../utils/projectData'
import type { Project } from '../utils/projectData'

// Data
const projects = ref<Project[]>(generateSampleProjects())

// Filters
const searchQuery = ref('')
const filterStage = ref('')
const filterIPType = ref('')
const filterPriority = ref('')

// Modals
const showAddProjectModal = ref(false)
const selectedProject = ref<Project | null>(null)

// Computed
const filteredProjects = computed(() => {
  let results = projects.value

  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    results = results.filter(project =>
      project.title.toLowerCase().includes(query) ||
      project.projectLeader.name.toLowerCase().includes(query) ||
      project.department.toLowerCase().includes(query)
    )
  }

  if (filterStage.value) {
    results = results.filter(project => project.stage === filterStage.value)
  }

  if (filterIPType.value) {
    results = results.filter(project => project.intendedIPType === filterIPType.value)
  }

  if (filterPriority.value) {
    results = results.filter(project => project.priority === filterPriority.value)
  }

  return results
})

const readyForFilingCount = computed(() => projects.value.filter(p => p.stage === 'Ready for Filing').length)
const inDevelopmentCount = computed(() => projects.value.filter(p => p.stage === 'Development').length)
const inTestingCount = computed(() => projects.value.filter(p => p.stage === 'Testing').length)
const conceptualCount = computed(() => projects.value.filter(p => p.stage === 'Conceptual').length)
const highPriorityCount = computed(() => projects.value.filter(p => p.priority === 'High' || p.priority === 'Critical').length)

// Methods
const clearFilters = () => {
  searchQuery.value = ''
  filterStage.value = ''
  filterIPType.value = ''
  filterPriority.value = ''
}

const formatDate = (dateString: string) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
}
</script>
