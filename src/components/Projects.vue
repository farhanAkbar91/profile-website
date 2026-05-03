<template>
  <section id="projects" class="py-20 px-4 transition-colors duration-500">
    <div class="container mx-auto max-w-6xl">
      <h2 class="text-4xl font-bold mb-12 text-center">{{ $t('projects.title1') }} <span class="text-primary">{{ $t('projects.title2') }}</span></h2>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div 
          v-for="project in projects" 
          :key="project.id" 
          class="p-6 rounded-xl border border-secondary/30 hover:border-primary hover:-translate-y-2 transition-all duration-500 bg-background group shadow-md hover:shadow-[0_0_20px_var(--color-primary)] relative overflow-hidden"
        >
          <!-- Futurustic Glow Effect Element that responds to hover and primary color -->
          <div class="absolute -top-10 -right-10 w-20 h-20 bg-primary opacity-0 group-hover:opacity-30 blur-2xl rounded-full transition-opacity duration-500"></div>
          <div class="absolute -bottom-10 -left-10 w-20 h-20 bg-primary opacity-0 group-hover:opacity-30 blur-2xl rounded-full transition-opacity duration-500"></div>

          <div class="w-full h-48 bg-secondary/10 rounded-lg mb-6 flex items-center justify-center overflow-hidden relative z-10">
            <span class="text-6xl group-hover:scale-125 transition-transform duration-500 opacity-80 group-hover:opacity-100">{{ project.icon }}</span>
          </div>
          <h3 class="text-2xl font-bold mb-3 text-primary relative z-10">{{ $t(`projects.items.${project.id}.title`) }}</h3>
          <p class="text-secondary mb-4 leading-relaxed text-sm h-28 overflow-y-auto custom-scrollbar relative z-10">
            {{ $t(`projects.items.${project.id}.desc`) }}
          </p>
          <div class="flex flex-wrap gap-2 mb-6 min-h-[3rem] relative z-10">
            <span v-for="tech in project.techStack" :key="tech" class="text-xs px-2 py-1 bg-secondary/20 rounded font-medium text-text">
              {{ tech }}
            </span>
          </div>
          <a :href="project.link" target="_blank" rel="noopener noreferrer" class="inline-flex items-center text-primary font-bold hover:underline relative z-10">
            {{ $t('projects.card_link') }} <span class="ml-2 group-hover:translate-x-1 transition-transform">&rarr;</span>
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const projects = ref([
  {
    id: 'chatbot',
    icon: '🤖',
    techStack: ['Python', 'Aiogram', 'Groq (Llama 3.1)', 'Supabase', 'SQLAlchemy'],
    link: 'https://github.com/farhanAkbar91/bot-mentoring-si'
  },
  {
    id: 'stellar',
    icon: '🌌',
    techStack: ['Python', 'scikit-learn', 'Flask', 'Streamlit'],
    link: 'https://github.com/farhanAkbar91/end-to-end-system'
  },
  {
    id: 'ml_fundamentals',
    icon: '🧠',
    techStack: ['Python', 'scikit-learn', 'Computer Vision', 'LLMs', 'Jupyter'],
    link: 'https://github.com/farhanAkbar91/ML-Fundamentals'
  }
])
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
  width: 4px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background-color: var(--color-secondary);
  border-radius: 10px;
}
</style>
