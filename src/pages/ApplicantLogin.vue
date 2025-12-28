<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 px-6">
    <div class="w-full max-w-md">
      <div class="text-center mb-8">
        <h1 class="text-gray-900 mb-2">Applicant Login</h1>
        <p class="text-gray-600">Access your IP application dashboard</p>
      </div>

      <div class="bg-white rounded-xl border border-gray-200 p-8">
        <form @submit.prevent="handleSubmit">
          <div class="mb-4">
            <label class="block text-sm text-gray-700 mb-2">Full Name</label>
            <input
              v-model="name"
              type="text"
              required
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="John Doe"
            />
          </div>

          <div class="mb-4">
            <label class="block text-sm text-gray-700 mb-2">Email</label>
            <input
              v-model="email"
              type="email"
              required
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="applicant@email.com"
            />
          </div>

          <div class="mb-6">
            <label class="block text-sm text-gray-700 mb-2">Password</label>
            <input
              v-model="password"
              type="password"
              required
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            class="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Login
          </button>
        </form>

        <button
          @click="$emit('back')"
          class="w-full mt-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
        >
          Back to Home
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

interface Props {
  onLogin: (email: string, name: string) => void
}

const props = defineProps<Props>()
const emit = defineEmits(['back'])

const name = ref('')
const email = ref('')
const password = ref('')

const handleSubmit = () => {
  if (email.value && password.value && name.value) {
    props.onLogin(email.value, name.value)
  }
}
</script>
