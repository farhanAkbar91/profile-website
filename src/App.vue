<template>
  <div class="min-h-screen font-sans selection:bg-primary selection:text-background bg-background text-text transition-colors duration-500 overflow-x-hidden">
    <Navbar />
    <main>
      <Hero />
      <AboutMe />
      <Skills />
      <Projects />
      <Contact />
    </main>
    <footer class="py-6 text-center border-t border-secondary/20 text-secondary text-sm backdrop-blur-md">
      <p>{{ $t('footer.text') }}</p>
    </footer>
  </div>
</template>

<script setup>
import Navbar from './components/Navbar.vue'
import Hero from './components/Hero.vue'
import AboutMe from './components/AboutMe.vue'
import Skills from './components/Skills.vue'
import Projects from './components/Projects.vue'
import Contact from './components/Contact.vue'
</script>
