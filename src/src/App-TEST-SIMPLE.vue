<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-600 to-blue-400 flex items-center justify-center p-8">
    <div class="bg-white rounded-2xl shadow-2xl p-12 max-w-2xl">
      <h1 class="text-4xl font-bold text-blue-600 mb-6">✅ Vue.js is Working!</h1>
      <p class="text-xl text-gray-700 mb-4">If you can see this styled page, then:</p>
      <ul class="list-disc list-inside text-gray-600 space-y-2 mb-6">
        <li>✅ npm install worked</li>
        <li>✅ npm run dev is running</li>
        <li>✅ Vue.js is compiling</li>
        <li>✅ Tailwind CSS is working</li>
        <li>✅ Your browser is loading correctly</li>
      </ul>
      
      <div class="bg-blue-50 border-l-4 border-blue-600 p-4 mb-6">
        <p class="text-blue-900 font-semibold">Counter Test: {{ count }}</p>
        <button 
          @click="count++" 
          class="mt-2 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Click Me ({{ count }})
        </button>
      </div>

      <div class="text-sm text-gray-500">
        <p>This is a minimal test version of App.vue</p>
        <p>If this works, we'll restore your full IPTBM application</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const count = ref(0)
</script>
