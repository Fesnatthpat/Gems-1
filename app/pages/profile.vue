<template>
  <div class="max-w-4xl mx-auto space-y-8 pb-20 mt-8">
    <div class="flex items-center gap-6 glass-card p-8 rounded-3xl border border-white/10 relative overflow-hidden">
      <!-- Decorative background -->
      <div class="absolute top-0 right-0 w-64 h-64 bg-neon-purple/10 rounded-full blur-[80px]"></div>
      
      <div class="relative w-24 h-24 rounded-full bg-gradient-premium p-1 flex-shrink-0 z-10">
        <div class="w-full h-full bg-dark-bg rounded-full flex items-center justify-center overflow-hidden border-2 border-dark-bg">
          <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Avatar" class="w-full h-full object-cover bg-white/5" />
        </div>
      </div>
      
      <div class="relative z-10">
        <h1 class="text-3xl font-black text-white flex items-center gap-2">
          John Doe
          <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-white/10 text-neon-blue border border-white/10 uppercase tracking-wider">Member</span>
        </h1>
        <p class="text-gray-400 mt-1">johndoe@example.com</p>
        <p class="text-sm text-gray-500 mt-1">Joined: Oct 1, 2026</p>
      </div>
      
      <div class="relative z-10 ml-auto text-right">
        <p class="text-gray-400 text-sm mb-1 uppercase tracking-wider font-semibold">Wallet Balance</p>
        <p class="text-4xl font-black text-transparent bg-clip-text bg-gradient-premium">฿ 1,250.00</p>
        <NuxtLink to="/wallet" class="inline-block mt-3 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-colors border border-white/10">
          + Add Funds
        </NuxtLink>
      </div>
    </div>

    <!-- Quick Stats -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div class="glass-card p-6 rounded-2xl border border-white/10 flex items-center gap-4">
        <div class="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-neon-blue">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
        </div>
        <div>
          <p class="text-sm text-gray-400 font-medium">Total Orders</p>
          <p class="text-2xl font-bold text-white">24</p>
        </div>
      </div>
      <div class="glass-card p-6 rounded-2xl border border-white/10 flex items-center gap-4">
        <div class="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-neon-purple">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
        </div>
        <div>
          <p class="text-sm text-gray-400 font-medium">Total Spent</p>
          <p class="text-2xl font-bold text-white">฿ 4,500</p>
        </div>
      </div>
      <div class="glass-card p-6 rounded-2xl border border-white/10 flex items-center gap-4">
        <div class="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-green-400">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
        </div>
        <div>
          <p class="text-sm text-gray-400 font-medium">Account Status</p>
          <p class="text-2xl font-bold text-white">Verified</p>
        </div>
      </div>
    </div>

    <!-- Account Settings Form -->
    <div class="glass-card p-8 rounded-3xl border border-white/10">
      <h2 class="text-xl font-bold text-white mb-6 border-b border-white/10 pb-4">Account Settings</h2>
      
      <form class="space-y-6" @submit.prevent>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label class="text-sm text-gray-400 font-medium block mb-1">Display Name</label>
            <input type="text" value="John Doe" class="w-full bg-dark-bg border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-neon-purple focus:ring-1 focus:ring-neon-purple transition-all">
          </div>
          <div>
            <label class="text-sm text-gray-400 font-medium block mb-1">Email Address</label>
            <input type="email" value="johndoe@example.com" disabled class="w-full bg-dark-bg/50 border border-white/5 rounded-xl px-4 py-3 text-gray-500 cursor-not-allowed">
          </div>
        </div>
        
        <h3 class="text-lg font-bold text-white mt-8 mb-4 border-b border-white/10 pb-2">Change Password</h3>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label class="text-sm text-gray-400 font-medium block mb-1">Current Password</label>
            <input type="password" placeholder="••••••••" class="w-full bg-dark-bg border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-neon-purple focus:ring-1 focus:ring-neon-purple transition-all">
          </div>
          <div class="hidden md:block"></div>
          <div>
            <label class="text-sm text-gray-400 font-medium block mb-1">New Password</label>
            <input type="password" placeholder="••••••••" class="w-full bg-dark-bg border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-neon-purple focus:ring-1 focus:ring-neon-purple transition-all">
          </div>
          <div>
            <label class="text-sm text-gray-400 font-medium block mb-1">Confirm New Password</label>
            <input type="password" placeholder="••••••••" class="w-full bg-dark-bg border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-neon-purple focus:ring-1 focus:ring-neon-purple transition-all">
          </div>
        </div>

        <div class="pt-4 flex justify-end">
          <button type="submit" class="px-8 py-3 rounded-xl font-bold bg-gradient-premium text-white shadow-[0_0_15px_rgba(188,19,254,0.3)] hover:shadow-[0_0_25px_rgba(188,19,254,0.5)] transform hover:-translate-y-0.5 transition-all">
            Save Changes
          </button>
        </div>
      </form>
    </div>
  </div>
</template>
