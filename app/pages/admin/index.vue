<template>
  <div>
    <h1 class="text-3xl font-bold text-white mb-8">Dashboard Overview</h1>

    <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
      <div class="glass-card p-6 rounded-2xl border-l-4 border-l-neon-blue">
        <p class="text-gray-400 text-sm mb-1">Total Revenue</p>
        <p class="text-3xl font-black text-white">฿ 145,200</p>
        <p class="text-xs text-green-400 mt-2 flex items-center gap-1"><svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 10l7-7m0 0l7 7m-7-7v18" /></svg> +12% from last month</p>
      </div>
      <div class="glass-card p-6 rounded-2xl border-l-4 border-l-neon-purple">
        <p class="text-gray-400 text-sm mb-1">Pending Orders</p>
        <p class="text-3xl font-black text-white">14</p>
        <p class="text-xs text-yellow-400 mt-2 flex items-center gap-1">Requires your attention</p>
      </div>
      <div class="glass-card p-6 rounded-2xl border-l-4 border-l-green-500">
        <p class="text-gray-400 text-sm mb-1">Active Users</p>
        <p class="text-3xl font-black text-white">1,240</p>
        <p class="text-xs text-green-400 mt-2 flex items-center gap-1"><svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 10l7-7m0 0l7 7m-7-7v18" /></svg> +5% from last week</p>
      </div>
      <div class="glass-card p-6 rounded-2xl border-l-4 border-l-red-500">
        <p class="text-gray-400 text-sm mb-1">Failed Transactions</p>
        <p class="text-3xl font-black text-white">3</p>
        <p class="text-xs text-red-400 mt-2 flex items-center gap-1"><svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg> -2% from last week</p>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div class="glass-card p-6 rounded-2xl">
        <h2 class="text-xl font-bold text-white mb-6">Recent Sales</h2>
        <div class="space-y-4">
          <div v-for="i in 5" :key="i" class="flex items-center justify-between pb-4 border-b border-white/5 last:border-0">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-full bg-gradient-premium flex items-center justify-center p-0.5">
                <img :src="`https://api.dicebear.com/7.x/avataaars/svg?seed=User${i}`" class="w-full h-full rounded-full bg-dark-surface" />
              </div>
              <div>
                <p class="text-sm font-bold text-white">Order #NX-{{ 90000 - i }}</p>
                <p class="text-xs text-gray-400">User{{ i }} • Valorant 1600 VP</p>
              </div>
            </div>
            <div class="text-right">
              <p class="text-sm font-bold text-green-400">+ ฿499.00</p>
              <p class="text-xs text-gray-500">2 mins ago</p>
            </div>
          </div>
        </div>
      </div>

      <div class="glass-card p-6 rounded-2xl">
        <h2 class="text-xl font-bold text-white mb-6">System Status</h2>
        <div class="space-y-4">
          <div class="flex justify-between items-center p-4 bg-white/5 rounded-xl">
            <div class="flex items-center gap-3">
              <div class="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <span class="font-medium text-gray-300">API Servers</span>
            </div>
            <span class="text-sm text-green-400 font-mono">99.9% Uptime</span>
          </div>
          <div class="flex justify-between items-center p-4 bg-white/5 rounded-xl">
            <div class="flex items-center gap-3">
              <div class="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <span class="font-medium text-gray-300">Payment Gateway</span>
            </div>
            <span class="text-sm text-green-400 font-mono">Operational</span>
          </div>
          <div class="flex justify-between items-center p-4 bg-red-500/10 border border-red-500/20 rounded-xl">
            <div class="flex items-center gap-3">
              <div class="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
              <span class="font-medium text-red-400">Game Publisher Sync (Genshin)</span>
            </div>
            <span class="text-sm text-red-400 font-mono">Delayed</span>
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
</script>
