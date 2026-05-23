<template>
  <div>
    <h1 class="text-3xl font-bold text-white mb-8">Manage Orders</h1>

    <div class="glass-card rounded-2xl overflow-hidden border border-white/10">
      <div class="p-4 border-b border-white/10 flex justify-between items-center bg-white/5">
        <div class="flex gap-2">
          <button class="px-4 py-1.5 rounded-lg bg-red-500 text-white text-sm font-bold">Pending (3)</button>
          <button class="px-4 py-1.5 rounded-lg bg-white/5 text-gray-400 text-sm font-bold hover:bg-white/10">Completed</button>
        </div>
        <input type="text" placeholder="Search Order ID..." class="bg-dark-bg border border-white/10 rounded-lg px-3 py-1.5 text-sm text-white focus:border-red-500 focus:outline-none">
      </div>
      
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-white/5 border-b border-white/10">
              <th class="p-4 text-xs font-semibold text-gray-400 uppercase">Order Details</th>
              <th class="p-4 text-xs font-semibold text-gray-400 uppercase">Customer</th>
              <th class="p-4 text-xs font-semibold text-gray-400 uppercase">Target Info</th>
              <th class="p-4 text-xs font-semibold text-gray-400 uppercase">Amount</th>
              <th class="p-4 text-xs font-semibold text-gray-400 uppercase text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-white/5">
            <tr v-for="i in 3" :key="i" class="hover:bg-white/5 transition-colors">
              <td class="p-4">
                <div class="text-sm font-bold text-white mb-1">#NX-8999{{ i }}</div>
                <div class="text-xs text-gray-500">2 mins ago</div>
              </td>
              <td class="p-4">
                <div class="text-sm text-white">johndoe{{ i }}@mail.com</div>
                <div class="text-xs text-gray-500">UID: U-{{ 1000 + i }}</div>
              </td>
              <td class="p-4">
                <div class="text-sm font-medium text-neon-blue">Mobile Legends (310 Diamonds)</div>
                <div class="text-xs text-gray-400">Player ID: 1234567{{ i }}</div>
              </td>
              <td class="p-4 text-sm font-bold text-white">฿99.00</td>
              <td class="p-4 text-right">
                <div class="flex items-center justify-end gap-2">
                  <button class="w-8 h-8 rounded-lg bg-green-500/20 text-green-400 hover:bg-green-500 hover:text-white transition-colors flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
                  </button>
                  <button class="w-8 h-8 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500 hover:text-white transition-colors flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
definePageMeta({
  layout: 'admin'
})
</script>
