<template>
  <div>
    <div class="flex justify-between items-center mb-8">
      <h1 class="text-3xl font-bold text-white">Games Catalog</h1>
      <button class="px-4 py-2 rounded-xl bg-red-500 text-white font-bold shadow-[0_0_15px_rgba(239,68,68,0.4)] hover:bg-red-600 transition-colors flex items-center gap-2">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" /></svg>
        Add New Game
      </button>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      <div v-for="game in games" :key="game.id" class="glass-card rounded-2xl overflow-hidden relative group">
        <div class="absolute top-2 right-2 flex gap-1 z-20 opacity-0 group-hover:opacity-100 transition-opacity">
          <button class="w-8 h-8 rounded-lg bg-blue-500 text-white flex items-center justify-center hover:bg-blue-600 shadow-lg">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
          </button>
          <button class="w-8 h-8 rounded-lg bg-red-500 text-white flex items-center justify-center hover:bg-red-600 shadow-lg">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
          </button>
        </div>
        
        <div class="h-40 relative">
          <img :src="game.image" class="w-full h-full object-cover" />
          <div class="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors"></div>
        </div>
        <div class="p-4">
          <div class="text-xs text-gray-400 mb-1 uppercase tracking-wider">{{ game.category }}</div>
          <h3 class="text-lg font-bold text-white mb-2">{{ game.name }}</h3>
          <div class="flex justify-between items-center text-sm">
            <span class="text-gray-400">{{ game.packages }} Packages</span>
            <span class="text-green-400 flex items-center gap-1">
              <span class="w-1.5 h-1.5 rounded-full bg-green-400"></span> Active
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
definePageMeta({
  layout: 'admin'
})

const games = [
  { id: 1, name: 'Valorant', category: 'FPS', image: '/images/valorant.png', packages: 6 },
  { id: 2, name: 'Genshin Impact', category: 'RPG', image: '/images/genshin.png', packages: 8 },
  { id: 3, name: 'Mobile Legends', category: 'MOBA', image: '/images/moba.png', packages: 5 }
]
</script>
