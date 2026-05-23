<template>
  <div class="max-w-6xl mx-auto space-y-16 pb-20 mt-8 px-4">
    <div class="text-center relative">
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-yellow-500/20 rounded-full blur-[100px] pointer-events-none"></div>
      <h1 class="text-4xl md:text-6xl font-black text-white mb-4 relative z-10">Nexus<span class="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-200">VIP</span></h1>
      <p class="text-gray-400 max-w-2xl mx-auto text-lg relative z-10">Level up your account to unlock exclusive cashback, priority support, and special birthday gifts.</p>
    </div>

    <!-- User Current Status -->
    <div class="glass-card p-8 rounded-3xl border border-yellow-500/20 relative overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-r from-yellow-500/5 to-transparent"></div>
      <div class="relative z-10 flex flex-col md:flex-row items-center gap-8">
        <div class="w-32 h-32 rounded-full border-4 border-gray-400 p-2 flex-shrink-0 bg-dark-bg relative">
          <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" class="w-full h-full rounded-full object-cover" />
          <div class="absolute -bottom-2 -right-2 bg-gray-400 text-dark-bg text-xs font-bold px-3 py-1 rounded-full border-2 border-dark-bg">Silver</div>
        </div>
        <div class="flex-grow w-full">
          <div class="flex justify-between items-end mb-2">
            <div>
              <h2 class="text-2xl font-bold text-white mb-1">Your Current Tier: <span class="text-gray-300">Silver</span></h2>
              <p class="text-sm text-gray-400">Total Spent: ฿4,500.00</p>
            </div>
            <div class="text-right">
              <p class="text-sm text-yellow-400 font-bold mb-1">Next: Gold</p>
              <p class="text-xs text-gray-400">Need ฿5,500 more</p>
            </div>
          </div>
          <div class="h-4 bg-dark-bg rounded-full overflow-hidden border border-white/10">
            <div class="h-full bg-gradient-to-r from-gray-400 to-yellow-400 w-[45%] relative">
              <div class="absolute inset-0 bg-white/20 animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- VIP Tiers Grid -->
    <div>
      <h2 class="text-2xl font-bold text-white mb-8 text-center">VIP Privileges</h2>
      <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
        <!-- Bronze -->
        <div class="glass-card p-6 rounded-2xl border border-orange-700/30 hover:-translate-y-2 transition-transform">
          <div class="w-16 h-16 mx-auto bg-orange-900/50 rounded-full flex items-center justify-center mb-4 border border-orange-700/50">
            <span class="text-orange-500 font-bold text-xl">B</span>
          </div>
          <h3 class="text-xl font-bold text-white text-center mb-2">Bronze</h3>
          <p class="text-sm text-gray-400 text-center mb-6">Spend ฿0 - ฿1,000</p>
          <ul class="space-y-3 text-sm text-gray-300">
            <li class="flex items-center gap-2"><svg class="w-4 h-4 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg> Standard Support</li>
            <li class="flex items-center gap-2 text-gray-600"><svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg> No Cashback</li>
            <li class="flex items-center gap-2 text-gray-600"><svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg> No Birthday Gift</li>
          </ul>
        </div>
        
        <!-- Silver -->
        <div class="glass-card p-6 rounded-2xl border border-gray-400/50 relative overflow-hidden transform scale-105 shadow-[0_0_20px_rgba(156,163,175,0.2)]">
          <div class="absolute top-0 inset-x-0 h-1 bg-gray-400"></div>
          <div class="absolute top-3 right-3 text-[10px] bg-white/10 px-2 py-1 rounded text-white font-bold">Current</div>
          <div class="w-16 h-16 mx-auto bg-gray-600/50 rounded-full flex items-center justify-center mb-4 border border-gray-400/50 shadow-[0_0_15px_rgba(156,163,175,0.3)]">
            <span class="text-gray-300 font-bold text-xl">S</span>
          </div>
          <h3 class="text-xl font-bold text-white text-center mb-2">Silver</h3>
          <p class="text-sm text-gray-400 text-center mb-6">Spend ฿1,001 - ฿10,000</p>
          <ul class="space-y-3 text-sm text-gray-300">
            <li class="flex items-center gap-2"><svg class="w-4 h-4 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg> 24/7 Support</li>
            <li class="flex items-center gap-2"><svg class="w-4 h-4 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg> 1% Cashback</li>
            <li class="flex items-center gap-2 text-gray-600"><svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg> No Birthday Gift</li>
          </ul>
        </div>
        
        <!-- Gold -->
        <div class="glass-card p-6 rounded-2xl border border-yellow-500/30 hover:-translate-y-2 transition-transform">
          <div class="w-16 h-16 mx-auto bg-yellow-600/20 rounded-full flex items-center justify-center mb-4 border border-yellow-500/50">
            <span class="text-yellow-500 font-bold text-xl">G</span>
          </div>
          <h3 class="text-xl font-bold text-yellow-500 text-center mb-2">Gold</h3>
          <p class="text-sm text-gray-400 text-center mb-6">Spend ฿10,001 - ฿50,000</p>
          <ul class="space-y-3 text-sm text-gray-300">
            <li class="flex items-center gap-2"><svg class="w-4 h-4 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg> Priority Fast-lane Support</li>
            <li class="flex items-center gap-2"><svg class="w-4 h-4 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg> 3% Cashback</li>
            <li class="flex items-center gap-2"><svg class="w-4 h-4 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg> ฿500 Birthday Gift</li>
          </ul>
        </div>

        <!-- Diamond -->
        <div class="glass-card p-6 rounded-2xl border border-blue-400/50 hover:-translate-y-2 transition-transform relative overflow-hidden">
          <div class="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 pointer-events-none"></div>
          <div class="w-16 h-16 mx-auto bg-blue-500/20 rounded-full flex items-center justify-center mb-4 border border-blue-400/50 shadow-[0_0_20px_rgba(96,165,250,0.5)]">
            <span class="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 font-black text-xl">D</span>
          </div>
          <h3 class="text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 text-center mb-2">Diamond</h3>
          <p class="text-sm text-gray-400 text-center mb-6">Spend ฿50,001+</p>
          <ul class="space-y-3 text-sm text-gray-300 relative z-10">
            <li class="flex items-center gap-2"><svg class="w-4 h-4 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg> Personal Account Manager</li>
            <li class="flex items-center gap-2"><svg class="w-4 h-4 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg> 5% Cashback on ALL orders</li>
            <li class="flex items-center gap-2"><svg class="w-4 h-4 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg> ฿2000 Birthday Gift</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>
