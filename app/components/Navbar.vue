<template>
  <nav class="fixed w-full z-50 glass border-b border-white/5 transition-all duration-300" :class="{ 'py-2': scrolled, 'py-4': !scrolled }">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center">
        <!-- Logo -->
        <NuxtLink to="/" class="flex items-center gap-2 group">
          <div class="w-10 h-10 rounded-xl bg-gradient-premium flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300 shadow-[0_0_15px_rgba(188,19,254,0.5)]">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <span class="text-xl font-bold tracking-wider uppercase text-glow group-hover:neon-text-blue transition-all duration-300">
            Nexus<span class="text-neon-purple">Pay</span>
          </span>
        </NuxtLink>

        <!-- Desktop Navigation -->
        <div class="hidden lg:flex items-center gap-8 font-medium">
          <NuxtLink to="/" class="text-gray-300 hover:text-white hover:neon-text-blue transition-all">Home</NuxtLink>
          <NuxtLink to="/games" class="text-gray-300 hover:text-white hover:neon-text-blue transition-all">Games</NuxtLink>
          <NuxtLink to="/promotions" class="text-gray-300 hover:text-white hover:neon-text-blue transition-all flex items-center gap-1">
            Promos <span class="flex h-2 w-2 relative"><span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span><span class="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span></span>
          </NuxtLink>
          <NuxtLink to="/vip" class="text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-yellow-200 hover:opacity-80 transition-all font-bold">VIP</NuxtLink>
          <NuxtLink to="/blog" class="text-gray-300 hover:text-white hover:neon-text-blue transition-all">News</NuxtLink>
          <NuxtLink to="/faq" class="text-gray-300 hover:text-white hover:neon-text-blue transition-all">FAQ</NuxtLink>
        </div>

        <!-- User Profile (Logged In) -->
        <div class="flex items-center gap-4">
          <NuxtLink to="/wallet" class="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
            <span class="text-xs text-gray-400">Balance:</span>
            <span class="text-sm font-bold text-neon-blue">฿ 1,250.00</span>
          </NuxtLink>
          
          <NuxtLink to="/profile" class="w-10 h-10 rounded-full border-2 border-neon-purple/50 overflow-hidden hover:border-neon-purple transition-colors shadow-[0_0_10px_rgba(188,19,254,0.2)]">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Profile" class="w-full h-full object-cover bg-dark-surface" />
          </NuxtLink>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const scrolled = ref(false)

const handleScroll = () => {
  scrolled.value = window.scrollY > 20
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>
