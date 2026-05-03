<template>
  <section id="skills" class="py-20 px-4 bg-secondary/5 transition-colors duration-500">
    <div class="container mx-auto max-w-5xl">
      <h2 class="text-4xl font-bold mb-12 text-center">{{ $t('skills.title1') }} <span class="text-primary">{{ $t('skills.title2') }}</span></h2>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div v-for="skill in skills" :key="skill" class="p-6 border border-secondary/20 rounded-xl text-center hover:bg-primary hover:border-primary hover:text-background hover:-translate-y-1 transition-all duration-300 shadow-sm cursor-default">
          <span class="font-bold text-lg">{{ skill }}</span>
        </div>
      </div>
      
      <!-- Python & Top Languages Stats -->
      <div class="mt-16 flex justify-center w-full">
        <div class="p-2 border border-secondary/20 rounded-2xl bg-secondary/5 hover:border-primary hover:shadow-[0_0_30px_var(--color-primary)] transition-all duration-500 group relative">
          <!-- Glow effects -->
          <div class="absolute inset-0 bg-primary opacity-0 group-hover:opacity-10 blur-xl rounded-2xl transition-opacity duration-500 pointer-events-none"></div>
          
          <img 
            src="https://github-readme-stats.vercel.app/api/top-langs?username=farhanAkbar91&layout=compact&theme=transparent&hide_border=true&title_color=007BFF&text_color=888888" 
            alt="Farhan's Top Languages" 
            class="relative z-10 w-full max-w-md opacity-90 group-hover:opacity-100 transition-opacity duration-300"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const skills = [
  'Python', 'TensorFlow', 'PyTorch', 'Vue 3', 
  'Tailwind CSS', 'Docker', 'Kubernetes', 'AWS',
  'NLP', 'Computer Vision', 'Deep Learning', 'Reinforcement Learning'
]
</script>
