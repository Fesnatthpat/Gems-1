<template>
  <NuxtLink :to="`/game/${game.id}`" class="block group relative rounded-2xl overflow-hidden aspect-[3/4] sm:aspect-square md:aspect-[4/5] glass-card">
    <img :src="game.image" :alt="game.name" class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100" />
    
    <div class="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-[#0a0a0f]/50 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-70"></div>
    
    <div class="absolute inset-0 flex flex-col justify-end p-5">
      <div class="transform transition-transform duration-300 translate-y-4 group-hover:translate-y-0">
        <div class="flex items-center gap-2 mb-2">
          <span class="px-2 py-1 text-xs font-bold rounded bg-white/10 text-neon-blue backdrop-blur-md border border-white/5 uppercase tracking-wider">
            {{ game.category }}
          </span>
          <span v-if="game.hot" class="px-2 py-1 text-xs font-bold rounded bg-gradient-premium text-white backdrop-blur-md uppercase tracking-wider animate-pulse">
            Hot
          </span>
        </div>
        <h3 class="text-xl font-bold text-white mb-1 group-hover:neon-text-blue transition-all">{{ game.name }}</h3>
        <p class="text-sm text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
          Instant Top-up
        </p>
      </div>
    </div>
    
    <!-- Hover Glow Border -->
    <div class="absolute inset-0 border-2 border-transparent group-hover:border-neon-purple/50 rounded-2xl transition-all duration-500 pointer-events-none"></div>
  </NuxtLink>
</template>

<script setup>
defineProps({
  game: {
    type: Object,
    required: true
  }
})
</script>
