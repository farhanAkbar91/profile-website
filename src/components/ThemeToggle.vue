<template>
  <button 
    @click="toggleTheme" 
    class="px-4 py-2 rounded-full font-semibold transition-colors duration-500 bg-secondary text-background hover:bg-primary shadow-lg"
  >
    <span v-if="isDark" class="flex items-center gap-2">😈 Evil Cyborg</span>
    <span v-else class="flex items-center gap-2">🤖 Good Cyborg</span>
  </button>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const isDark = ref(false)

const toggleTheme = () => {
  isDark.value = !isDark.value
  if (isDark.value) {
    document.documentElement.classList.add('dark')
  } else {
    document.documentElement.classList.remove('dark')
  }
}

onMounted(() => {
  if (document.documentElement.classList.contains('dark')) {
    isDark.value = true
  }
})
</script>
