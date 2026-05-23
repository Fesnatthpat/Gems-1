<template>
  <div class="space-y-8 pb-20 mt-8">
    <div>
      <h1 class="text-3xl font-bold text-white mb-2">Transaction <span class="text-transparent bg-clip-text bg-gradient-premium">History</span></h1>
      <p class="text-gray-400">View your past top-ups and order statuses.</p>
    </div>

    <div class="glass-card rounded-2xl overflow-hidden border border-white/10">
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-white/5 border-b border-white/10">
              <th class="p-4 text-sm font-semibold text-gray-300">Order ID</th>
              <th class="p-4 text-sm font-semibold text-gray-300">Date</th>
              <th class="p-4 text-sm font-semibold text-gray-300">Game & Item</th>
              <th class="p-4 text-sm font-semibold text-gray-300">Amount</th>
              <th class="p-4 text-sm font-semibold text-gray-300">Status</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-white/5">
            <tr v-for="order in history" :key="order.id" class="hover:bg-white/5 transition-colors">
              <td class="p-4 text-sm text-gray-400 font-mono">#{{ order.id }}</td>
              <td class="p-4 text-sm text-white">{{ order.date }}</td>
              <td class="p-4">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 rounded-lg bg-dark-bg border border-white/10 overflow-hidden">
                    <img :src="order.image" class="w-full h-full object-cover" />
                  </div>
                  <div>
                    <div class="text-sm font-bold text-white">{{ order.game }}</div>
                    <div class="text-xs text-neon-blue">{{ order.item }}</div>
                  </div>
                </div>
              </td>
              <td class="p-4 text-sm font-bold text-white">฿{{ order.price }}</td>
              <td class="p-4">
                <span 
                  class="px-2 py-1 text-xs font-bold rounded-full backdrop-blur-md flex inline-flex items-center gap-1.5"
                  :class="order.status === 'Completed' ? 'bg-green-500/20 text-green-400 border border-green-500/20' : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/20'"
                >
                  <span class="w-1.5 h-1.5 rounded-full" :class="order.status === 'Completed' ? 'bg-green-400' : 'bg-yellow-400 animate-pulse'"></span>
                  {{ order.status }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      
      <!-- Pagination (Mock) -->
      <div class="p-4 border-t border-white/10 flex justify-between items-center bg-dark-bg/50">
        <span class="text-sm text-gray-400">Showing 1 to 5 of 24 entries</span>
        <div class="flex gap-2">
          <button class="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 disabled:opacity-50">&lt;</button>
          <button class="w-8 h-8 rounded-lg bg-gradient-premium border-none flex items-center justify-center text-white font-bold shadow-[0_0_10px_rgba(188,19,254,0.3)]">1</button>
          <button class="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10">2</button>
          <button class="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10">&gt;</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const history = [
  { id: 'NX-89234', date: 'Oct 24, 2026', game: 'Valorant', item: '1600 VP', price: '499.00', status: 'Completed', image: '/images/valorant.png' },
  { id: 'NX-89233', date: 'Oct 20, 2026', game: 'Genshin Impact', item: '3300 Genesis Crystals', price: '999.00', status: 'Completed', image: '/images/genshin.png' },
  { id: 'NX-89190', date: 'Oct 15, 2026', game: 'Mobile Legends', item: '310 Diamonds', price: '99.00', status: 'Completed', image: '/images/moba.png' },
  { id: 'NX-88012', date: 'Sep 30, 2026', game: 'Valorant', item: '750 VP', price: '239.00', status: 'Completed', image: '/images/valorant.png' },
  { id: 'NX-87999', date: 'Sep 28, 2026', game: 'Genshin Impact', item: '150 Genesis Crystals', price: '49.00', status: 'Completed', image: '/images/genshin.png' }
]
</script>
