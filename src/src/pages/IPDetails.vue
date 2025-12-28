<template>
  <div class="max-w-7xl mx-auto px-6 py-12">
    <button @click="props.onNavigate" class="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6">
      <ArrowLeft class="w-5 h-5" />
      Back to Home
    </button>

    <div class="bg-white rounded-xl border border-gray-200 p-8">
      <h1 class="text-gray-900 mb-4">IP Details</h1>
      <p class="text-gray-600">Viewing details for IP #{{ ipId }}</p>
    </div>
  </div>
</template>

<script setup>
import { ArrowLeft } from 'lucide-vue-next'

const props = defineProps({
  onNavigate: {
    type: Function,
    required: true
  },
  ipId: {
    type: Number,
    default: null
  }
})
</script>