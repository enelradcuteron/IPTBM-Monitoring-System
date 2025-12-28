<template>
  <div :class="{ 'high-contrast': highContrast }">
    <!-- Admin Dashboard Layout -->
    <div v-if="isAdminLoggedIn" class="flex h-screen bg-gray-50">
      <Sidebar 
        :currentPage="currentPage" 
        :onNavigate="setCurrentPage"
        userRole="admin"
        :onLogout="handleAdminLogout"
      />
      <div class="flex-1 overflow-y-auto">
        <component 
          :is="adminPageComponent" 
          :userName="adminName"
          userRole="admin"
          :onNavigate="setCurrentPage"
        />
      </div>
    </div>

    <!-- Applicant Dashboard Layout -->
    <div v-else-if="isApplicantLoggedIn" class="min-h-screen bg-gray-50">
      <component 
        :is="applicantPageComponent" 
        :applicantEmail="applicantEmail"
        :applicantName="applicantName"
        :onNavigate="handleNavigateToPublic"
        :applicationType="selectedApplicationType"
        @back="currentPage = 'applicant-dashboard'"
      />
    </div>

    <!-- Public Layout -->
    <PublicLayout 
      v-else
      :currentPage="currentPage" 
      :onNavigate="handleNavigateToPublic"
      :onApplyClick="handleApplyClick"
      :isApplicantLoggedIn="isApplicantLoggedIn"
      :applicantName="applicantName"
      :onApplicantLogout="handleApplicantLogout"
    >
      <component 
        :is="publicPageComponent" 
        :onViewDetails="handleViewIPDetails"
        :onNavigate="handleNavigateToPublic"
        :onLogin="currentPage === 'admin-login' ? handleAdminLogin : handleApplicantLogin"
        :onApplyClick="handleApplyClick"
        :ipId="selectedIPId"
        :applicationType="selectedApplicationType"
        @back="currentPage = 'landing'"
      />
    </PublicLayout>

    <AccessibilityWidget
      :onHighContrastToggle="handleHighContrastToggle"
      :onTextSizeChange="handleTextSizeChange"
    />
  </div>
</template>

<script setup>
import { ref, computed, markRaw } from 'vue'
import PublicLayout from './components/PublicLayout.vue'
import Sidebar from './components/Sidebar.vue'
import AccessibilityWidget from './components/AccessibilityWidget.vue'

// Import all pages
import Landing from './pages/Landing.vue'
import IPDetails from './pages/IPDetails.vue'
import IPCategory from './pages/IPCategory.vue'
import About from './pages/About.vue'
import Contact from './pages/Contact.vue'
import AdminLogin from './pages/AdminLogin.vue'
import Dashboard from './pages/Dashboard.vue'
import ReviewApplications from './pages/ReviewApplications.vue'
import TrackStatus from './pages/TrackStatus.vue'
import Notifications from './pages/Notifications.vue'
import AdminSettings from './pages/AdminSettings.vue'
import NewsfeedManagement from './pages/NewsfeedManagement.vue'
import ArchiveSystem from './pages/ArchiveSystem.vue'
import IPArchive from './pages/IPArchive.vue'
import ProjectTracking from './pages/ProjectTracking.vue'
import ApplicationForm from './pages/ApplicationForm.vue'
import ApplicantLogin from './pages/ApplicantLogin.vue'
import ApplicantDashboard from './pages/ApplicantDashboard.vue'
import IPLibraries from './pages/IPLibraries.vue'
import AlertsDeadlines from './pages/AlertsDeadlines.vue'
import ReportsAnalytics from './pages/ReportsAnalytics.vue'

const currentPage = ref('landing')
const isAdminLoggedIn = ref(false)
const adminName = ref('')
const isApplicantLoggedIn = ref(false)
const applicantName = ref('')
const applicantEmail = ref('')
const selectedIPId = ref(null)
const selectedApplicationType = ref(null)
const highContrast = ref(false)
const textSize = ref('normal')

const handleAdminLogin = (email) => {
  isAdminLoggedIn.value = true
  adminName.value = email.split('@')[0]
  currentPage.value = 'dashboard'
}

const handleAdminLogout = () => {
  isAdminLoggedIn.value = false
  currentPage.value = 'landing'
  adminName.value = ''
}

const handleApplicantLogin = (email, name) => {
  isApplicantLoggedIn.value = true
  applicantEmail.value = email
  applicantName.value = name
  currentPage.value = 'applicant-dashboard'
}

const handleApplicantLogout = () => {
  isApplicantLoggedIn.value = false
  applicantEmail.value = ''
  applicantName.value = ''
  currentPage.value = 'landing'
}

const handleViewIPDetails = (ipId) => {
  selectedIPId.value = ipId
  currentPage.value = 'ip-details'
}

const handleApplyClick = (type) => {
  if (!isApplicantLoggedIn.value) {
    selectedApplicationType.value = type
    currentPage.value = 'applicant-login'
  } else {
    selectedApplicationType.value = type
    currentPage.value = 'application-form'
  }
}

const handleNavigateToPublic = (page) => {
  currentPage.value = page
}

const handleHighContrastToggle = (enabled) => {
  highContrast.value = enabled
  if (enabled) {
    document.documentElement.classList.add('high-contrast')
  } else {
    document.documentElement.classList.remove('high-contrast')
  }
}

const handleTextSizeChange = (size) => {
  textSize.value = size
  document.documentElement.classList.remove('text-normal', 'text-large', 'text-xlarge')
  document.documentElement.classList.add(`text-${size}`)
}

const setCurrentPage = (page) => {
  currentPage.value = page
}

const publicPageComponent = computed(() => {
  const page = currentPage.value
  const components = {
    'landing': markRaw(Landing),
    'ip-details': markRaw(IPDetails),
    'about': markRaw(About),
    'contact': markRaw(Contact),
    'admin-login': markRaw(AdminLogin),
    'ip-category': markRaw(IPCategory),
    'applicant-login': markRaw(ApplicantLogin),
    'ip-libraries': markRaw(IPLibraries),
    'application-form': markRaw(ApplicationForm)
  }
  return components[page] || markRaw(Landing)
})

const adminPageComponent = computed(() => {
  const page = currentPage.value
  const components = {
    'dashboard': markRaw(Dashboard),
    'review': markRaw(ReviewApplications),
    'track': markRaw(TrackStatus),
    'notifications': markRaw(Notifications),
    'settings': markRaw(AdminSettings),
    'newsfeed': markRaw(NewsfeedManagement),
    'archive': markRaw(IPArchive),
    'projects': markRaw(ProjectTracking),
    'alerts': markRaw(AlertsDeadlines),
    'reports': markRaw(ReportsAnalytics)
  }
  return components[page] || markRaw(Dashboard)
})

const applicantPageComponent = computed(() => {
  if (currentPage.value === 'application-form') {
    return markRaw(ApplicationForm)
  }
  return markRaw(ApplicantDashboard)
})
</script>
