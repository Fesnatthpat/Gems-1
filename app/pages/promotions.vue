<template>
  <div class="max-w-6xl mx-auto space-y-12 pb-20 mt-8 px-4">
    <div class="text-center">
      <h1 class="text-4xl md:text-5xl font-black text-white mb-4">Current <span class="text-transparent bg-clip-text bg-gradient-premium">Promotions</span></h1>
      <p class="text-gray-400 max-w-2xl mx-auto">Grab these limited-time deals and discount codes before they expire!</p>
    </div>

    <!-- Flash Sale Banner -->
    <div class="glass-card rounded-3xl p-8 border border-red-500/30 relative overflow-hidden bg-gradient-to-r from-red-900/20 to-transparent flex flex-col md:flex-row items-center justify-between gap-8">
      <div class="absolute -left-20 -bottom-20 w-64 h-64 bg-red-500/20 rounded-full blur-[80px]"></div>
      
      <div class="relative z-10 w-full md:w-1/2">
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/20 border border-red-500/30 text-red-400 text-xs font-bold uppercase tracking-wider mb-4 animate-pulse">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
          Flash Sale
        </div>
        <h2 class="text-3xl md:text-4xl font-black text-white mb-2">Weekend Double Bonus!</h2>
        <p class="text-gray-300 mb-6">Get 10% extra on all Genshin Impact and Mobile Legends top-ups this weekend only.</p>
        <NuxtLink to="/games" class="px-6 py-3 rounded-xl bg-red-500 text-white font-bold hover:bg-red-600 transition-colors shadow-[0_0_15px_rgba(239,68,68,0.4)] inline-block">
          Top Up Now
        </NuxtLink>
      </div>

      <div class="relative z-10 w-full md:w-1/3 glass p-6 rounded-2xl text-center border border-white/10">
        <p class="text-sm text-gray-400 mb-2 uppercase tracking-wider font-bold">Ends In</p>
        <div class="flex justify-center gap-4 text-white">
          <div>
            <div class="text-3xl font-black bg-dark-bg px-3 py-2 rounded-lg border border-white/5">02</div>
            <div class="text-xs text-gray-500 mt-1">DAYS</div>
          </div>
          <div class="text-2xl font-bold mt-2">:</div>
          <div>
            <div class="text-3xl font-black bg-dark-bg px-3 py-2 rounded-lg border border-white/5">14</div>
            <div class="text-xs text-gray-500 mt-1">HRS</div>
          </div>
          <div class="text-2xl font-bold mt-2">:</div>
          <div>
            <div class="text-3xl font-black bg-dark-bg px-3 py-2 rounded-lg border border-white/5">59</div>
            <div class="text-xs text-gray-500 mt-1">MIN</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Discount Codes -->
    <div>
      <h2 class="text-2xl font-bold text-white mb-6 flex items-center gap-2">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-neon-purple" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" /></svg>
        Discount Codes
      </h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div v-for="i in 2" :key="i" class="glass-card flex rounded-2xl border border-white/10 overflow-hidden">
          <div class="bg-gradient-premium p-6 flex flex-col justify-center items-center text-white w-1/3 border-r border-dashed border-white/30">
            <span class="text-3xl font-black">{{ i === 1 ? '10%' : '฿50' }}</span>
            <span class="text-sm font-bold opacity-80">OFF</span>
          </div>
          <div class="p-6 flex-grow flex flex-col justify-between">
            <div>
              <h3 class="font-bold text-white text-lg mb-1">{{ i === 1 ? 'New User Discount' : 'Valorant Special' }}</h3>
              <p class="text-sm text-gray-400">Min. spend ฿{{ i === 1 ? '200' : '500' }}. Valid until end of month.</p>
            </div>
            <div class="mt-4 flex items-center justify-between bg-dark-bg rounded-lg border border-white/5 p-2 pl-4">
              <span class="font-mono text-neon-blue font-bold tracking-widest">{{ i === 1 ? 'NEXUSNEW' : 'VALOPAY50' }}</span>
              <button class="px-3 py-1.5 rounded-md bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-colors">Copy</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
