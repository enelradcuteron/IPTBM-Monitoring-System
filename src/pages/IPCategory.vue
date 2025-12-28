<template>
  <div class="max-w-7xl mx-auto px-6 py-12">
    <h1 class="text-gray-900 mb-6">IP Category</h1>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div 
        @click="onApplyClick('patent')"
        class="bg-white rounded-xl border border-gray-200 p-6 cursor-pointer hover:shadow-lg transition-shadow"
      >
        <h3 class="text-gray-900 mb-2">Patent</h3>
        <p class="text-gray-600">Apply for patent protection</p>
      </div>
      <div 
        @click="onApplyClick('copyright')"
        class="bg-white rounded-xl border border-gray-200 p-6 cursor-pointer hover:shadow-lg transition-shadow"
      >
        <h3 class="text-gray-900 mb-2">Copyright</h3>
        <p class="text-gray-600">Apply for copyright protection</p>
      </div>
      <div 
        @click="onApplyClick('trademark')"
        class="bg-white rounded-xl border border-gray-200 p-6 cursor-pointer hover:shadow-lg transition-shadow"
      >
        <h3 class="text-gray-900 mb-2">Trademark</h3>
        <p class="text-gray-600">Apply for trademark protection</p>
      </div>
      <div 
        @click="onApplyClick('utility-model')"
        class="bg-white rounded-xl border border-gray-200 p-6 cursor-pointer hover:shadow-lg transition-shadow"
      >
        <h3 class="text-gray-900 mb-2">Utility Model</h3>
        <p class="text-gray-600">Apply for utility model protection</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  onApplyClick: (type: 'patent' | 'copyright' | 'trademark' | 'utility-model') => void
}

defineProps<Props>()
</script>
