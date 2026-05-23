<template>
  <footer class="mt-20 border-t border-white/5 bg-dark-surface/50 py-12">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div class="col-span-1 md:col-span-2">
          <div class="flex items-center gap-2 mb-4">
            <div class="w-8 h-8 rounded-lg bg-gradient-premium flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span class="text-lg font-bold tracking-wider uppercase text-glow">
              Nexus<span class="text-neon-purple">Pay</span>
            </span>
          </div>
          <p class="text-gray-400 text-sm max-w-md">
            The fastest, safest, and most premium way to recharge your favorite games. 
            Instant delivery, secure payments, 24/7 support.
          </p>
        </div>
        
        <div>
          <h3 class="text-white font-semibold mb-4 tracking-wider text-sm uppercase">Quick Links</h3>
          <ul class="space-y-2">
            <li><NuxtLink to="/about" class="text-gray-400 hover:text-neon-blue transition-colors text-sm">About Us</NuxtLink></li>
            <li><NuxtLink to="/contact" class="text-gray-400 hover:text-neon-blue transition-colors text-sm">Contact Support</NuxtLink></li>
            <li><NuxtLink to="/how-to-top-up" class="text-gray-400 hover:text-neon-blue transition-colors text-sm">How to Top Up</NuxtLink></li>
          </ul>
        </div>
        
        <div>
          <h3 class="text-white font-semibold mb-4 tracking-wider text-sm uppercase">Legal</h3>
          <ul class="space-y-2">
            <li><NuxtLink to="/terms" class="text-gray-400 hover:text-neon-blue transition-colors text-sm">Terms of Service</NuxtLink></li>
            <li><NuxtLink to="/privacy" class="text-gray-400 hover:text-neon-blue transition-colors text-sm">Privacy Policy</NuxtLink></li>
            <li><NuxtLink to="/refund" class="text-gray-400 hover:text-neon-blue transition-colors text-sm">Refund Policy</NuxtLink></li>
          </ul>
        </div>
      </div>
      
      <div class="mt-12 pt-8 border-t border-white/5 text-center text-gray-500 text-sm">
        &copy; {{ new Date().getFullYear() }} NexusPay. All rights reserved.
      </div>
    </div>
  </footer>
</template>
