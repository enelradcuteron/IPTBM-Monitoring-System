<template>
  <div class="fixed bottom-6 right-6 z-50">
    <button
      @click="showWidget = !showWidget"
      class="bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700 transition-colors"
      aria-label="Accessibility Options"
    >
      <Settings class="w-6 h-6" />
    </button>

    <div
      v-if="showWidget"
      class="absolute bottom-16 right-0 w-80 bg-white rounded-lg shadow-xl border border-gray-200 p-6"
    >
      <h3 class="text-gray-900 mb-4">Accessibility Options</h3>

      <!-- High Contrast -->
      <div class="mb-4">
        <label class="flex items-center justify-between">
          <span class="text-sm text-gray-700">High Contrast Mode</span>
          <input
            type="checkbox"
            :checked="localHighContrast"
            @change="handleHighContrastChange"
            class="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
          />
        </label>
      </div>

      <!-- Text Size -->
      <div class="mb-4">
        <label class="text-sm text-gray-700 mb-2 block">Text Size</label>
        <div class="flex gap-2">
          <button
            @click="handleTextSizeChange('normal')"
            :class="`flex-1 py-2 px-3 border rounded-lg text-sm transition-colors ${
              localTextSize === 'normal'
                ? 'bg-blue-600 text-white border-blue-600'
                : 'border-gray-300 text-gray-700 hover:bg-gray-50'
            }`"
          >
            Normal
          </button>
          <button
            @click="handleTextSizeChange('large')"
            :class="`flex-1 py-2 px-3 border rounded-lg text-sm transition-colors ${
              localTextSize === 'large'
                ? 'bg-blue-600 text-white border-blue-600'
                : 'border-gray-300 text-gray-700 hover:bg-gray-50'
            }`"
          >
            Large
          </button>
          <button
            @click="handleTextSizeChange('xlarge')"
            :class="`flex-1 py-2 px-3 border rounded-lg text-sm transition-colors ${
              localTextSize === 'xlarge'
                ? 'bg-blue-600 text-white border-blue-600'
                : 'border-gray-300 text-gray-700 hover:bg-gray-50'
            }`"
          >
            X-Large
          </button>
        </div>
      </div>

      <!-- Keyboard Navigation Info -->
      <div class="pt-4 border-t border-gray-200">
        <p class="text-xs text-gray-600 mb-2">Keyboard Navigation:</p>
        <div class="text-xs text-gray-500 space-y-1">
          <p><kbd class="px-2 py-1 bg-gray-100 rounded">Tab</kbd> - Navigate forward</p>
          <p><kbd class="px-2 py-1 bg-gray-100 rounded">Shift + Tab</kbd> - Navigate backward</p>
          <p><kbd class="px-2 py-1 bg-gray-100 rounded">Enter</kbd> - Activate element</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Settings } from 'lucide-vue-next'

interface Props {
  onHighContrastToggle: (enabled: boolean) => void
  onTextSizeChange: (size: 'normal' | 'large' | 'xlarge') => void
}

const props = defineProps<Props>()

const showWidget = ref(false)
const localHighContrast = ref(false)
const localTextSize = ref<'normal' | 'large' | 'xlarge'>('normal')

const handleHighContrastChange = (event: Event) => {
  const target = event.target as HTMLInputElement
  localHighContrast.value = target.checked
  props.onHighContrastToggle(target.checked)
}

const handleTextSizeChange = (size: 'normal' | 'large' | 'xlarge') => {
  localTextSize.value = size
  props.onTextSizeChange(size)
}
</script>
