<template>
  <div class="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-md w-full space-y-8 glass-card p-8 rounded-3xl relative overflow-hidden">
      <!-- Decorative blobs -->
      <div class="absolute -top-10 -left-10 w-40 h-40 bg-neon-purple/20 rounded-full blur-[50px]"></div>
      <div class="absolute -bottom-10 -right-10 w-40 h-40 bg-neon-blue/20 rounded-full blur-[50px]"></div>
      
      <div class="relative z-10 text-center">
        <h2 class="text-3xl font-black text-white">Create Account</h2>
        <p class="mt-2 text-sm text-gray-400">Join NexusPay for faster checkouts</p>
      </div>
      
      <form class="relative z-10 mt-8 space-y-6" @submit.prevent="register">
        <div class="space-y-4">
          <div>
            <label class="text-sm text-gray-400 font-medium block mb-1">Full Name</label>
            <input type="text" required class="w-full bg-dark-bg border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-neon-purple focus:ring-1 focus:ring-neon-purple transition-all" placeholder="John Doe">
          </div>
          <div>
            <label class="text-sm text-gray-400 font-medium block mb-1">Email Address</label>
            <input type="email" required class="w-full bg-dark-bg border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-neon-purple focus:ring-1 focus:ring-neon-purple transition-all" placeholder="you@example.com">
          </div>
          <div>
            <label class="text-sm text-gray-400 font-medium block mb-1">Password</label>
            <input type="password" required class="w-full bg-dark-bg border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-neon-purple focus:ring-1 focus:ring-neon-purple transition-all" placeholder="••••••••">
          </div>
          <div>
            <label class="text-sm text-gray-400 font-medium block mb-1">Confirm Password</label>
            <input type="password" required class="w-full bg-dark-bg border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-neon-purple focus:ring-1 focus:ring-neon-purple transition-all" placeholder="••••••••">
          </div>
        </div>

        <button type="submit" class="w-full py-3.5 rounded-xl font-bold bg-gradient-premium text-white shadow-[0_0_15px_rgba(188,19,254,0.3)] hover:shadow-[0_0_25px_rgba(188,19,254,0.5)] transform hover:-translate-y-0.5 transition-all">
          Create Account
        </button>
      </form>
      
      <div class="relative z-10 text-center mt-6">
        <p class="text-sm text-gray-400">
          Already have an account? 
          <NuxtLink to="/login" class="font-semibold text-neon-blue hover:text-white transition-colors">Sign in</NuxtLink>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
const register = () => {
  // Mock register
}
</script>
