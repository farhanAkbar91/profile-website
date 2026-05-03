<template>
  <div class="relative inline-block text-left ml-4" ref="dropdownRef">
    <!-- Dropdown Toggle Button -->
    <button 
      @click="isOpen = !isOpen"
      class="flex items-center gap-2 bg-secondary/10 border border-secondary/30 hover:border-primary text-text py-2 px-4 rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all duration-300 font-medium cursor-pointer"
    >
      <img :src="currentFlag" alt="flag" class="w-5 h-auto rounded-sm shadow-sm" />
      <span class="w-6">{{ currentLocale.toUpperCase() }}</span>
      <svg class="fill-current h-4 w-4 text-primary" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
        <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
      </svg>
    </button>

    <!-- Dropdown Menu -->
    <transition
      enter-active-class="transition ease-out duration-200"
      enter-from-class="transform opacity-0 scale-95"
      enter-to-class="transform opacity-100 scale-100"
      leave-active-class="transition ease-in duration-150"
      leave-from-class="transform opacity-100 scale-100"
      leave-to-class="transform opacity-0 scale-95"
    >
      <div 
        v-if="isOpen"
        class="absolute right-0 mt-2 w-32 rounded-lg shadow-xl overflow-hidden z-50 bg-white dark:bg-[#121212] border border-secondary/30"
      >
        <button
          v-for="lang in languages"
          :key="lang.code"
          @click="selectLanguage(lang.code)"
          class="w-full flex items-center gap-3 px-4 py-3 text-left text-black dark:text-white hover:bg-primary hover:text-white transition-colors duration-200"
        >
          <img :src="lang.flag" :alt="lang.code" class="w-6 h-auto rounded-sm shadow-sm" />
          <span class="font-medium">{{ lang.label }}</span>
        </button>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useI18n } from 'vue-i18n'

const { locale } = useI18n()
const isOpen = ref(false)
const dropdownRef = ref(null)

const languages = [
  { code: 'en', label: 'EN', flag: 'https://flagcdn.com/gb.svg' },
  { code: 'id', label: 'ID', flag: 'https://flagcdn.com/id.svg' },
  { code: 'ja', label: 'JA', flag: 'https://flagcdn.com/jp.svg' },
  { code: 'es', label: 'ES', flag: 'https://flagcdn.com/es.svg' },
  { code: 'de', label: 'DE', flag: 'https://flagcdn.com/de.svg' }
]

const currentLocale = computed(() => locale.value)

const currentFlag = computed(() => {
  const lang = languages.find(l => l.code === locale.value)
  return lang ? lang.flag : languages[0].flag
})

const selectLanguage = (code) => {
  locale.value = code
  localStorage.setItem('user-locale', code)
  isOpen.value = false
}

// Close dropdown when clicking outside
const closeDropdown = (e) => {
  if (dropdownRef.value && !dropdownRef.value.contains(e.target)) {
    isOpen.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', closeDropdown)
})

onUnmounted(() => {
  document.removeEventListener('click', closeDropdown)
})
</script>
