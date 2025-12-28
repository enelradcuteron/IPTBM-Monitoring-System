<template>
  <nav class="bg-white border-b border-gray-200 sticky top-0 z-50">
    <div class="max-w-7xl mx-auto px-6">
      <div class="flex items-center justify-between h-16">
        <div class="flex items-center gap-8">
          <button @click="onNavigate('landing')" class="flex items-center gap-2">
            <img :src="logoImage" alt="IPTBM Logo" class="w-8 h-8" />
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

<script setup lang="ts">
import { ref } from 'vue'
import { ChevronDown, User, LogOut } from 'lucide-vue-next'
import logoImage from 'figma:asset/9b5df1d0155b29a59d425bd5fe4229b1334f0b98.png'

type PublicPage = 'landing' | 'ip-details' | 'about' | 'contact' | 'admin-login' | 'application-form' | 'ip-category' | 'applicant-login' | 'ip-libraries'

interface Props {
  currentPage: PublicPage | string
  onNavigate: (page: PublicPage) => void
  onApplyClick: (type: 'patent' | 'copyright' | 'trademark' | 'utility-model') => void
  isApplicantLoggedIn?: boolean
  applicantName?: string
  onApplicantLogout?: () => void
}

const props = defineProps<Props>()

const showUserMenu = ref(false)

const handleLogout = () => {
  props.onApplicantLogout?.()
  showUserMenu.value = false
}
</script>
