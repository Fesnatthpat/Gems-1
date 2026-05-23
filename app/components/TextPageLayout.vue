<template>
  <div class="max-w-4xl mx-auto space-y-8 pb-20 mt-8">
    <div class="text-center">
      <h1 class="text-3xl md:text-5xl font-black text-white mb-4">{{ title }}</h1>
      <p class="text-gray-400">Last updated: {{ new Date().toLocaleDateString() }}</p>
    </div>
    
    <div class="glass-card rounded-3xl p-8 md:p-12 prose prose-invert prose-neon max-w-none">
      <slot />
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    required: true
  }
})
</script>
