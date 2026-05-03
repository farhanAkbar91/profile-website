<template>
  <section id="contact" class="py-20 px-4 border-t border-secondary/20 transition-colors duration-500">
    <div class="container mx-auto max-w-3xl text-center">
      <h2 class="text-4xl font-bold mb-6">{{ $t('contact.title1') }} <span class="text-primary">{{ $t('contact.title2') }}</span></h2>
      <p class="text-lg text-secondary mb-10">
        {{ $t('contact.subtitle') }}
      </p>
      <form class="flex flex-col gap-6 text-left" @submit.prevent>
        <input type="text" :placeholder="$t('contact.form_name')" class="w-full p-4 bg-background border border-secondary/50 rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-300 text-text" />
        <input type="email" :placeholder="$t('contact.form_email')" class="w-full p-4 bg-background border border-secondary/50 rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-300 text-text" />
        <textarea rows="5" :placeholder="$t('contact.form_message')" class="w-full p-4 bg-background border border-secondary/50 rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-300 text-text resize-none"></textarea>
        <button type="submit" class="mt-2 px-8 py-4 bg-primary text-background font-bold rounded-lg hover:opacity-90 hover:shadow-[0_0_20px_rgba(var(--color-primary),0.6)] transition-all duration-300 text-lg uppercase tracking-wider">
          {{ $t('contact.btn_submit') }}
        </button>
      </form>
    </div>
  </section>
</template>

<script setup>
</script>
