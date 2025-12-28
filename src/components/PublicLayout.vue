<template>
  <div class="min-h-screen bg-gray-50">
    <PublicNavbar 
      :currentPage="currentPage" 
      :onNavigate="onNavigate" 
      :onApplyClick="onApplyClick"
      :isApplicantLoggedIn="isApplicantLoggedIn"
      :applicantName="applicantName"
      :onApplicantLogout="onApplicantLogout"
    />
    <main>
      <slot />
    </main>
    <footer class="bg-white border-t border-gray-200 mt-12">
      <div class="max-w-7xl mx-auto px-6 py-8">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 class="text-blue-600 mb-3">IPTBM</h3>
            <p class="text-sm text-gray-600">
              Intellectual Property Technology and Business Management Office
            </p>
          </div>
          <div>
            <h4 class="text-gray-900 mb-3">Quick Links</h4>
            <ul class="space-y-2">
              <li>
                <button @click="onNavigate('landing')" class="text-sm text-gray-600 hover:text-blue-600">
                  Home
                </button>
              </li>
              <li>
                <button @click="onNavigate('ip-libraries')" class="text-sm text-gray-600 hover:text-blue-600">
                  IP Libraries
                </button>
              </li>
              <li>
                <button @click="onNavigate('ip-category')" class="text-sm text-gray-600 hover:text-blue-600">
                  IP Category
                </button>
              </li>
              <li>
                <button @click="onNavigate('about')" class="text-sm text-gray-600 hover:text-blue-600">
                  About
                </button>
              </li>
            </ul>
          </div>
          <div>
            <h4 class="text-gray-900 mb-3">Contact</h4>
            <p class="text-sm text-gray-600">
              Email: iptbm@university.edu<br />
              Phone: (123) 456-7890
            </p>
          </div>
        </div>
        <div class="border-t border-gray-200 mt-8 pt-8 text-center text-sm text-gray-500">
          &copy; 2024 IPTBM. All rights reserved.
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import PublicNavbar from './PublicNavbar.vue'

type PublicPage = 'landing' | 'ip-details' | 'about' | 'contact' | 'admin-login' | 'application-form' | 'ip-category' | 'applicant-login' | 'ip-libraries'

interface Props {
  currentPage: PublicPage | string
  onNavigate: (page: PublicPage) => void
  onApplyClick: (type: 'patent' | 'copyright' | 'trademark' | 'utility-model') => void
  isApplicantLoggedIn?: boolean
  applicantName?: string
  onApplicantLogout?: () => void
}

defineProps<Props>()
</script>
