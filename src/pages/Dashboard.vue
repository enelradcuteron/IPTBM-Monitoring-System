<template>
  <div class="p-8">
    <h1 class="text-gray-900 mb-6">Admin Dashboard</h1>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div class="bg-white rounded-xl border border-gray-200 p-6">
        <h3 class="text-gray-900 mb-2">Total Applications</h3>
        <p class="text-3xl text-blue-600">24</p>
      </div>
      <div class="bg-white rounded-xl border border-gray-200 p-6">
        <h3 class="text-gray-900 mb-2">Pending Review</h3>
        <p class="text-3xl text-orange-600">8</p>
      </div>
      <div class="bg-white rounded-xl border border-gray-200 p-6">
        <h3 class="text-gray-900 mb-2">Approved</h3>
        <p class="text-3xl text-green-600">16</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  userName: string
  userRole: string
  onNavigate: (page: string) => void
}

defineProps<Props>()
</script>
