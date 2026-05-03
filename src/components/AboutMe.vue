<template>
  <section id="about" class="py-20 px-4 border-t border-secondary/20 transition-colors duration-500">
    <div class="container mx-auto max-w-5xl flex flex-col md:flex-row items-center gap-12">
      <div class="md:w-1/2 w-full">
        <div class="relative w-full aspect-square rounded-2xl overflow-hidden border-2 border-primary/50 group shadow-2xl shadow-primary/10">
          <div class="absolute inset-0 bg-primary/20 mix-blend-overlay group-hover:bg-transparent transition-colors duration-500 z-10"></div>
          <img src="/ai_core_glow.png" alt="AI Core" class="w-full h-full object-cover grayscale-[50%] group-hover:grayscale-0 transition-all duration-500 scale-100 group-hover:scale-110" />
        </div>
      </div>
      <div class="md:w-1/2 w-full">
        <h2 class="text-4xl font-bold mb-6">{{ $t('about.title1') }} <span class="text-primary">{{ $t('about.title2') }}</span></h2>
        <p class="text-lg text-secondary mb-4 leading-relaxed">
          {{ $t('about.p1') }}
        </p>
        <p class="text-lg text-secondary mb-6 leading-relaxed">
          {{ $t('about.p2') }}
        </p>
        <div class="grid grid-cols-2 gap-6">
          <div class="border-l-4 border-primary pl-4 py-1">
            <h4 class="text-3xl font-extrabold text-primary">{{ $t('about.stat1_value') }}</h4>
            <p class="text-xs font-bold text-secondary uppercase tracking-widest mt-1">{{ $t('about.stat1_label') }}</p>
          </div>
          <div class="border-l-4 border-primary pl-4 py-1">
            <h4 class="text-3xl font-extrabold text-primary">{{ $t('about.stat2_value') }}</h4>
            <p class="text-xs font-bold text-secondary uppercase tracking-widest mt-1">{{ $t('about.stat2_label') }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
</script>
