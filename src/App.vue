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
          :is="renderAdminPage()" 
          :userName="adminName"
          userRole="admin"
          :onNavigate="setCurrentPage"
        />
      </div>
    </div>

    <!-- Applicant Dashboard Layout -->
    <div v-else-if="isApplicantLoggedIn" class="min-h-screen bg-gray-50">
      <component 
        :is="renderApplicantPage()" 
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
        :is="renderPublicPage()" 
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

<script setup lang="ts">
import { ref, markRaw } from 'vue'
import PublicLayout from './components/PublicLayout.vue'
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
import Sidebar from './components/Sidebar.vue'
import ApplicationForm from './pages/ApplicationForm.vue'
import AccessibilityWidget from './components/AccessibilityWidget.vue'
import ApplicantLogin from './pages/ApplicantLogin.vue'
import ApplicantDashboard from './pages/ApplicantDashboard.vue'
import IPLibraries from './pages/IPLibraries.vue'

type PublicPage = 'landing' | 'ip-details' | 'about' | 'contact' | 'admin-login' | 'application-form' | 'ip-category' | 'applicant-login' | 'ip-libraries'
type AdminPage = 'dashboard' | 'review' | 'track' | 'notifications' | 'settings' | 'newsfeed' | 'archive'
type ApplicantPage = 'applicant-dashboard'
type Page = PublicPage | AdminPage | ApplicantPage

const currentPage = ref<Page>('landing')
const isAdminLoggedIn = ref(false)
const adminName = ref('')
const isApplicantLoggedIn = ref(false)
const applicantName = ref('')
const applicantEmail = ref('')
const selectedIPId = ref<number | null>(null)
const selectedApplicationType = ref<'patent' | 'copyright' | 'trademark' | 'utility-model' | null>(null)
const highContrast = ref(false)
const textSize = ref<'normal' | 'large' | 'xlarge'>('normal')

const handleAdminLogin = (email: string) => {
  isAdminLoggedIn.value = true
  adminName.value = email.split('@')[0]
  currentPage.value = 'dashboard'
}

const handleAdminLogout = () => {
  isAdminLoggedIn.value = false
  currentPage.value = 'landing'
  adminName.value = ''
}

const handleApplicantLogin = (email: string, name: string) => {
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

const handleViewIPDetails = (ipId: number) => {
  selectedIPId.value = ipId
  currentPage.value = 'ip-details'
}

const handleApplyClick = (type: 'patent' | 'copyright' | 'trademark' | 'utility-model') => {
  if (!isApplicantLoggedIn.value) {
    selectedApplicationType.value = type
    currentPage.value = 'applicant-login'
  } else {
    selectedApplicationType.value = type
    currentPage.value = 'application-form'
  }
}

const handleNavigateToPublic = (page: PublicPage) => {
  currentPage.value = page
}

const handleHighContrastToggle = (enabled: boolean) => {
  highContrast.value = enabled
  if (enabled) {
    document.documentElement.classList.add('high-contrast')
  } else {
    document.documentElement.classList.remove('high-contrast')
  }
}

const handleTextSizeChange = (size: 'normal' | 'large' | 'xlarge') => {
  textSize.value = size
  document.documentElement.classList.remove('text-normal', 'text-large', 'text-xlarge')
  document.documentElement.classList.add(`text-${size}`)
}

const setCurrentPage = (page: Page) => {
  currentPage.value = page
}

const renderPublicPage = () => {
  const page = currentPage.value
  switch (page) {
    case 'landing':
      return markRaw(Landing)
    case 'ip-details':
      return markRaw(IPDetails)
    case 'about':
      return markRaw(About)
    case 'contact':
      return markRaw(Contact)
    case 'admin-login':
      return markRaw(AdminLogin)
    case 'ip-category':
      return markRaw(IPCategory)
    case 'applicant-login':
      return markRaw(ApplicantLogin)
    case 'ip-libraries':
      return markRaw(IPLibraries)
    case 'application-form':
      return markRaw(ApplicationForm)
    default:
      return markRaw(Landing)
  }
}

const renderAdminPage = () => {
  const page = currentPage.value
  switch (page) {
    case 'dashboard':
      return markRaw(Dashboard)
    case 'review':
      return markRaw(ReviewApplications)
    case 'track':
      return markRaw(TrackStatus)
    case 'notifications':
      return markRaw(Notifications)
    case 'settings':
      return markRaw(AdminSettings)
    case 'newsfeed':
      return markRaw(NewsfeedManagement)
    case 'archive':
      return markRaw(ArchiveSystem)
    default:
      return markRaw(Dashboard)
  }
}

const renderApplicantPage = () => {
  const page = currentPage.value
  if (page === 'application-form') {
    return markRaw(ApplicationForm)
  }
  return markRaw(ApplicantDashboard)
}
</script>