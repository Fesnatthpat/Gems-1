<template>
  <div class="space-y-12 pb-20 mt-8">
    <div class="text-center space-y-4">
      <h1 class="text-4xl md:text-5xl font-black text-white">All <span class="text-transparent bg-clip-text bg-gradient-premium">Games</span></h1>
      <p class="text-gray-400 max-w-2xl mx-auto">Browse our complete catalog of supported games. Instant delivery, secure payments, and the best prices.</p>
    </div>

    <!-- Filters & Search -->
    <div class="glass-card p-4 rounded-2xl flex flex-col md:flex-row gap-4 justify-between items-center z-20 relative">
      <div class="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 hide-scrollbar">
        <button v-for="cat in categories" :key="cat" 
          @click="activeCategory = cat"
          class="px-5 py-2 rounded-xl whitespace-nowrap transition-all duration-300 font-medium text-sm"
          :class="activeCategory === cat ? 'bg-gradient-premium text-white shadow-[0_0_15px_rgba(188,19,254,0.3)]' : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10'">
          {{ cat }}
        </button>
      </div>
      
      <div class="relative w-full md:w-64">
        <input type="text" v-model="searchQuery" placeholder="Search games..." class="w-full bg-dark-bg border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-white focus:outline-none focus:border-neon-purple focus:ring-1 focus:ring-neon-purple transition-all placeholder-gray-500 text-sm" />
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-500 absolute left-3 top-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
      </div>
    </div>

    <!-- Grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      <GameCard 
        v-for="game in filteredGames" 
        :key="game.id" 
        :game="game" 
      />
    </div>
    
    <div v-if="filteredGames.length === 0" class="text-center py-20">
      <div class="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4 border border-white/10">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
      </div>
      <h3 class="text-xl font-bold text-white mb-2">No games found</h3>
      <p class="text-gray-400">Try adjusting your search or filters.</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const categories = ['All', 'FPS', 'RPG', 'MOBA', 'Battle Royale']
const activeCategory = ref('All')
const searchQuery = ref('')

const games = [
  { id: 'valorant', name: 'Valorant', category: 'FPS', image: '/images/valorant.png', hot: true },
  { id: 'genshin', name: 'Genshin Impact', category: 'RPG', image: '/images/genshin.png', hot: true },
  { id: 'moba', name: 'Mobile Legends', category: 'MOBA', image: '/images/moba.png', hot: true },
  { id: 'pubgm', name: 'PUBG Mobile', category: 'Battle Royale', image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800&h=1000', hot: false },
  { id: 'rov', name: 'Arena of Valor (RoV)', category: 'MOBA', image: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&q=80&w=800&h=1000', hot: true },
  { id: 'ff', name: 'Free Fire', category: 'Battle Royale', image: 'https://images.unsplash.com/photo-1579373903781-fd5c0c30c4cd?auto=format&fit=crop&q=80&w=800&h=1000', hot: false }
]

const filteredGames = computed(() => {
  return games.filter(game => {
    const matchCategory = activeCategory.value === 'All' || game.category === activeCategory.value
    const matchSearch = game.name.toLowerCase().includes(searchQuery.value.toLowerCase())
    return matchCategory && matchSearch
  })
})
</script>

<style scoped>
.hide-scrollbar::-webkit-scrollbar {
  display: none;
}
.hide-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
