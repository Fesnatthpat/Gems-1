<template>
  <div class="max-w-4xl mx-auto space-y-8 pb-20 mt-8">
    <div class="text-center">
      <h1 class="text-3xl md:text-5xl font-black text-white mb-4">How to <span class="text-transparent bg-clip-text bg-gradient-premium">Top Up</span></h1>
      <p class="text-gray-400">Follow these 4 simple steps to get your game credits instantly.</p>
    </div>
    
    <div class="relative mt-16">
      <!-- Connecting line -->
      <div class="absolute left-8 top-0 bottom-0 w-1 bg-white/5 md:left-1/2 md:-ml-0.5"></div>
      
      <div class="space-y-12">
        <!-- Step 1 -->
        <div class="relative flex flex-col md:flex-row items-center">
          <div class="md:w-1/2 flex justify-start md:justify-end pr-0 md:pr-12 pl-20 md:pl-0 mb-4 md:mb-0 w-full text-left md:text-right">
            <div>
              <h3 class="text-2xl font-bold text-white mb-2">1. Select Your Game</h3>
              <p class="text-gray-400">Browse our wide selection of popular games and click on the one you want to recharge.</p>
            </div>
          </div>
          <div class="absolute left-0 md:left-1/2 -ml-0 md:-ml-6 w-16 md:w-12 h-16 md:h-12 rounded-full bg-dark-bg border-4 border-neon-purple flex items-center justify-center text-xl font-bold text-neon-blue z-10 shadow-[0_0_15px_rgba(188,19,254,0.5)]">1</div>
          <div class="md:w-1/2 pl-20 md:pl-12 w-full">
            <div class="glass-card p-4 rounded-xl border border-white/10 opacity-70">
              <div class="h-24 bg-white/5 rounded-lg w-full"></div>
            </div>
          </div>
        </div>
        
        <!-- Step 2 -->
        <div class="relative flex flex-col md:flex-row-reverse items-center">
          <div class="md:w-1/2 flex justify-start pl-20 md:pl-12 mb-4 md:mb-0 w-full text-left">
            <div>
              <h3 class="text-2xl font-bold text-white mb-2">2. Enter Player Info</h3>
              <p class="text-gray-400">Carefully enter your Player ID and select your server if required by the game.</p>
            </div>
          </div>
          <div class="absolute left-0 md:left-1/2 -ml-0 md:-ml-6 w-16 md:w-12 h-16 md:h-12 rounded-full bg-dark-bg border-4 border-neon-blue flex items-center justify-center text-xl font-bold text-neon-purple z-10 shadow-[0_0_15px_rgba(0,243,255,0.5)]">2</div>
          <div class="md:w-1/2 pl-20 pr-0 md:pr-12 md:pl-0 w-full">
            <div class="glass-card p-4 rounded-xl border border-white/10 opacity-70">
              <div class="space-y-2">
                <div class="h-8 bg-white/5 rounded w-full"></div>
                <div class="h-8 bg-white/5 rounded w-full"></div>
              </div>
            </div>
          </div>
        </div>

        <!-- Step 3 -->
        <div class="relative flex flex-col md:flex-row items-center">
          <div class="md:w-1/2 flex justify-start md:justify-end pr-0 md:pr-12 pl-20 md:pl-0 mb-4 md:mb-0 w-full text-left md:text-right">
            <div>
              <h3 class="text-2xl font-bold text-white mb-2">3. Choose Package & Pay</h3>
              <p class="text-gray-400">Select the amount you want to top up and choose your preferred payment method (PromptPay, TrueMoney, etc.).</p>
            </div>
          </div>
          <div class="absolute left-0 md:left-1/2 -ml-0 md:-ml-6 w-16 md:w-12 h-16 md:h-12 rounded-full bg-dark-bg border-4 border-neon-purple flex items-center justify-center text-xl font-bold text-neon-blue z-10 shadow-[0_0_15px_rgba(188,19,254,0.5)]">3</div>
          <div class="md:w-1/2 pl-20 md:pl-12 w-full">
            <div class="glass-card p-4 rounded-xl border border-white/10 opacity-70">
              <div class="grid grid-cols-2 gap-2">
                <div class="h-16 bg-white/5 rounded"></div>
                <div class="h-16 bg-white/5 rounded"></div>
                <div class="h-16 bg-white/5 rounded"></div>
                <div class="h-16 bg-white/5 rounded"></div>
              </div>
            </div>
          </div>
        </div>

        <!-- Step 4 -->
        <div class="relative flex flex-col md:flex-row-reverse items-center">
          <div class="md:w-1/2 flex justify-start pl-20 md:pl-12 mb-4 md:mb-0 w-full text-left">
            <div>
              <h3 class="text-2xl font-bold text-white mb-2">4. Receive Instantly!</h3>
              <p class="text-gray-400">Once payment is successful, your game credits will be added to your account instantly.</p>
            </div>
          </div>
          <div class="absolute left-0 md:left-1/2 -ml-0 md:-ml-6 w-16 md:w-12 h-16 md:h-12 rounded-full bg-dark-bg border-4 border-green-500 flex items-center justify-center text-xl font-bold text-green-400 z-10 shadow-[0_0_15px_rgba(34,197,94,0.5)]">4</div>
          <div class="md:w-1/2 pl-20 pr-0 md:pr-12 md:pl-0 w-full">
            <div class="glass-card p-6 rounded-xl border border-green-500/30 bg-green-500/10 text-center">
              <div class="w-12 h-12 rounded-full bg-green-500/20 text-green-400 flex items-center justify-center mx-auto mb-2">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
              </div>
              <div class="text-green-400 font-bold">Success!</div>
            </div>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>
