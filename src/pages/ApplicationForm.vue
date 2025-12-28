<template>
  <div class="max-w-4xl mx-auto px-6 py-12">
    <button @click="$emit('back')" class="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6">
      <ArrowLeft class="w-5 h-5" />
      Back
    </button>

    <h1 class="text-gray-900 mb-6">{{ typeLabel }} Application</h1>
    
    <div class="bg-white rounded-xl border border-gray-200 p-8">
      <form @submit.prevent="handleSubmit">
        <div class="mb-4">
          <label class="block text-sm text-gray-700 mb-2">Title</label>
          <input
            v-model="title"
            type="text"
            required
            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter title"
          />
        </div>

        <div class="mb-6">
          <label class="block text-sm text-gray-700 mb-2">Description</label>
          <textarea
            v-model="description"
            required
            rows="6"
            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter description"
          />
        </div>

        <button
          type="submit"
          class="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Submit Application
        </button>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { ArrowLeft } from 'lucide-vue-next'

interface Props {
  applicationType: 'patent' | 'copyright' | 'trademark' | 'utility-model' | null
}

const props = defineProps<Props>()
const emit = defineEmits(['back'])

const title = ref('')
const description = ref('')

const typeLabel = computed(() => {
  switch (props.applicationType) {
    case 'patent':
      return 'Patent'
    case 'copyright':
      return 'Copyright'
    case 'trademark':
      return 'Trademark'
    case 'utility-model':
      return 'Utility Model'
    default:
      return 'IP'
  }
})

const handleSubmit = () => {
  console.log('Submitting application:', { title: title.value, description: description.value })
  // Handle form submission
}
</script>
