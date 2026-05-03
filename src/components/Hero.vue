<template>
  <section id="hero" class="min-h-[90vh] flex items-center justify-center text-center px-4 transition-colors duration-500">
    <div class="max-w-4xl relative">
      <div class="absolute -top-20 -left-20 w-40 h-40 bg-primary opacity-20 blur-3xl rounded-full"></div>
      <div class="absolute -bottom-20 -right-20 w-40 h-40 bg-secondary opacity-20 blur-3xl rounded-full"></div>
      
      <img 
        src="https://avatars.githubusercontent.com/u/177398144?v=4" 
        alt="Mochamad Farhan Akbar" 
        class="w-32 h-32 md:w-40 md:h-40 object-cover rounded-full mx-auto mb-8 border-4 border-primary/50 shadow-[0_0_30px_var(--color-primary)] opacity-90 transition-all duration-500 hover:scale-105 hover:shadow-[0_0_50px_var(--color-primary)] hover:opacity-100 relative z-10" 
      />

      <h1 class="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight relative z-10">
        {{ $t('hero.title1') }} <span class="text-primary transition-colors duration-500">{{ $t('hero.title2') }}</span>{{ $t('hero.title3') }}
      </h1>
      <p class="text-xl md:text-2xl text-secondary mb-10 transition-colors duration-500 font-light relative z-10">
        {{ $t('hero.subtitle') }}
      </p>
      <div class="flex flex-wrap justify-center gap-6 relative z-10">
        <a href="#projects" class="px-8 py-3 bg-primary text-background font-bold rounded-lg hover:opacity-90 hover:scale-105 transition-all duration-300 shadow-lg">
          {{ $t('hero.btn_projects') }}
        </a>
        <a href="#contact" class="px-8 py-3 border-2 border-primary text-primary font-bold rounded-lg hover:bg-primary hover:text-background hover:scale-105 transition-all duration-300">
          {{ $t('hero.btn_contact') }}
        </a>
      </div>
    </div>
  </section>
</template>

<script setup>
</script>
