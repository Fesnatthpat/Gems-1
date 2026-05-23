<template>
  <div class="space-y-20 pb-20">
    <!-- Hero Section -->
    <section class="relative rounded-3xl overflow-hidden glass-card mt-8 p-8 md:p-16 flex flex-col md:flex-row items-center gap-8 min-h-[500px]">
      <div class="absolute inset-0 z-0">
        <div class="absolute top-1/2 left-1/4 w-96 h-96 bg-neon-purple/20 rounded-full mix-blend-screen filter blur-[100px] animate-pulse-glow"></div>
        <div class="absolute bottom-1/4 right-1/4 w-80 h-80 bg-neon-blue/20 rounded-full mix-blend-screen filter blur-[80px] animate-float"></div>
      </div>
      
      <div class="relative z-10 w-full md:w-1/2 space-y-6">
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm">
          <span class="w-2 h-2 rounded-full bg-neon-blue animate-pulse"></span>
          <span class="text-xs font-semibold text-neon-blue uppercase tracking-wider">Fastest Top-up Platform</span>
        </div>
        
        <h1 class="text-5xl md:text-7xl font-black text-white leading-tight">
          Power Up Your <br />
          <span class="text-transparent bg-clip-text bg-gradient-premium">Gameplay</span>
        </h1>
        
        <p class="text-lg text-gray-400 max-w-lg">
          Experience instant game top-ups with zero hassle. Join over 1M+ gamers who trust NexusPay for their daily boost.
        </p>
        
        <div class="pt-4 flex flex-wrap gap-4">
          <button class="px-8 py-4 rounded-xl bg-white text-dark-bg font-bold hover:bg-gray-200 transition-all transform hover:scale-105">
            Top Up Now
          </button>
          <button class="px-8 py-4 rounded-xl glass font-bold text-white hover:bg-white/10 transition-all border border-white/20">
            View Offers
          </button>
        </div>
      </div>

      <div class="relative z-10 w-full md:w-1/2 flex justify-center">
        <!-- Floating Elements for Hero -->
        <div class="relative w-full max-w-md aspect-square animate-float">
          <div class="absolute inset-0 bg-gradient-premium opacity-20 blur-3xl rounded-full"></div>
          <img src="/images/valorant.png" alt="Hero Game" class="w-full h-full object-cover rounded-2xl shadow-2xl border border-white/10 transform rotate-[-5deg] z-10 relative" style="clip-path: polygon(10% 0, 100% 0%, 90% 100%, 0% 100%);" />
          
          <div class="absolute -right-8 top-1/4 glass-card p-4 rounded-xl flex items-center gap-3 z-20 animate-float" style="animation-delay: 1s;">
            <div class="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
            </div>
            <div>
              <p class="text-xs text-gray-400">Status</p>
              <p class="text-sm font-bold text-white">Instant Delivery</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Popular Games Section -->
    <section>
      <div class="flex items-end justify-between mb-8">
        <div>
          <h2 class="text-3xl font-bold text-white mb-2 flex items-center gap-3">
            Trending <span class="text-transparent bg-clip-text bg-gradient-premium">Games</span>
          </h2>
          <p class="text-gray-400">Choose your game and top up in seconds</p>
        </div>
        <a href="#" class="hidden sm:flex text-sm font-semibold text-neon-blue hover:text-white transition-colors items-center gap-1">
          View All <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" /></svg>
        </a>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        <GameCard 
          v-for="game in games" 
          :key="game.id" 
          :game="game" 
        />
      </div>
    </section>
  </div>
</template>

<script setup>
const games = [
  {
    id: 'valorant',
    name: 'Valorant',
    category: 'FPS',
    image: '/images/valorant.png',
    hot: true
  },
  {
    id: 'genshin',
    name: 'Genshin Impact',
    category: 'RPG',
    image: '/images/genshin.png',
    hot: true
  },
  {
    id: 'moba',
    name: 'Mobile Legends',
    category: 'MOBA',
    image: '/images/moba.png',
    hot: true
  },
  {
    id: 'pubgm',
    name: 'PUBG Mobile',
    category: 'Battle Royale',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800&h=1000',
    hot: false
  }
]
</script>
