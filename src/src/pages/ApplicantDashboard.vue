<template>
  <div class="p-8">
    <h1 class="text-gray-900 mb-6">Applicant Dashboard</h1>
    <div class="bg-white rounded-xl border border-gray-200 p-6">
      <p class="text-gray-600">Your IP applications and submissions</p>
    </div>
  </div>
</template>

<script setup>
defineProps({
  applicantEmail: {
    type: String,
    required: true
  },
  applicantName: {
    type: String,
    required: true
  },
  onNavigate: {
    type: Function,
    required: true
  }
})
</script>