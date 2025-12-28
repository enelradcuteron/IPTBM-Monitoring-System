<template>
  <nav class="bg-white border-b border-gray-200 sticky top-0 z-50">
    <div class="max-w-7xl mx-auto px-6">
      <div class="flex items-center justify-between h-16">
        <div class="flex items-center gap-8">
          <button @click="onNavigate('landing')" class="flex items-center gap-2">
            <div class="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
              IP
            </div>
            <h2 class="text-blue-600">IPTBM</h2>
          </button>

          <div class="hidden md:flex items-center gap-6">
            <button
              @click="onNavigate('landing')"
              :class="`text-sm transition-colors ${
                currentPage === 'landing' ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'
              }`"
            >
              Home
            </button>

            <button
              @click="onNavigate('ip-libraries')"
              :class="`text-sm transition-colors ${
                currentPage === 'ip-libraries' ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'
              }`"
            >
              IP Libraries
            </button>

            <button
              @click="onNavigate('ip-category')"
              :class="`text-sm transition-colors ${
                currentPage === 'ip-category' || currentPage === 'application-form' ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'
              }`"
            >
              IP Category
            </button>

            <button
              @click="onNavigate('about')"
              :class="`text-sm transition-colors ${
                currentPage === 'about' ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'
              }`"
            >
              About IPTBM
            </button>

            <button
              @click="onNavigate('contact')"
              :class="`text-sm transition-colors ${
                currentPage === 'contact' ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'
              }`"
            >
              Contact
            </button>
          </div>
        </div>

        <div class="flex items-center gap-3">
          <div v-if="isApplicantLoggedIn" class="relative">
            <button
              @click="showUserMenu = !showUserMenu"
              class="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <User class="w-4 h-4" />
              <span class="text-sm">{{ applicantName }}</span>
              <ChevronDown class="w-4 h-4" />
            </button>

            <div v-if="showUserMenu" class="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-10">
              <button
                @click="handleLogout"
                class="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
              >
                <LogOut class="w-4 h-4" />
                Logout
              </button>
            </div>
          </div>
          
          <template v-else>
            <button
              @click="onNavigate('applicant-login')"
              class="px-4 py-2 border border-blue-600 text-blue-600 text-sm rounded-lg hover:bg-blue-50 transition-colors"
            >
              Applicant Login
            </button>
            <button
              @click="onNavigate('admin-login')"
              class="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
            >
              Admin Login
            </button>
          </template>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref } from 'vue'
import { ChevronDown, User, LogOut } from 'lucide-vue-next'

const props = defineProps({
  currentPage: {
    type: String,
    required: true
  },
  onNavigate: {
    type: Function,
    required: true
  },
  onApplyClick: {
    type: Function,
    required: true
  },
  isApplicantLoggedIn: {
    type: Boolean,
    default: false
  },
  applicantName: {
    type: String,
    default: ''
  },
  onApplicantLogout: {
    type: Function,
    default: () => {}
  }
})

const showUserMenu = ref(false)

const handleLogout = () => {
  if (props.onApplicantLogout) {
    props.onApplicantLogout()
  }
  showUserMenu.value = false
}
</script>
