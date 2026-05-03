<template>
  <nav class="sticky top-0 z-50 p-4 border-b border-secondary/30 bg-background/90 backdrop-blur-md transition-colors duration-500">
    <div class="container mx-auto flex justify-between items-center">
      <div class="text-2xl font-bold text-primary transition-colors duration-500">CYBORG.AI</div>
      <div class="hidden md:flex gap-6 items-center">
        <a href="#hero" class="hover:text-primary transition-colors duration-300 font-medium">{{ $t('nav.home') }}</a>
        <a href="#about" class="hover:text-primary transition-colors duration-300 font-medium">{{ $t('nav.about') }}</a>
        <a href="#skills" class="hover:text-primary transition-colors duration-300 font-medium">{{ $t('nav.skills') }}</a>
        <a href="#projects" class="hover:text-primary transition-colors duration-300 font-medium">{{ $t('nav.projects') }}</a>
        <a href="#contact" class="hover:text-primary transition-colors duration-300 font-medium">{{ $t('nav.contact') }}</a>
      </div>
      <div class="flex items-center">
        <ThemeToggle />
        <LanguageSwitcher />
      </div>
    </div>
  </nav>
</template>

<script setup>
import ThemeToggle from './ThemeToggle.vue'
import LanguageSwitcher from './LanguageSwitcher.vue'
</script>
