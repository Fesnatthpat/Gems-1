<template>
  <div class="max-w-4xl mx-auto space-y-8 pb-20 mt-8">
    <div class="text-center">
      <h1 class="text-3xl md:text-5xl font-black text-white mb-4">Contact <span class="text-transparent bg-clip-text bg-gradient-premium">Support</span></h1>
      <p class="text-gray-400">We're here to help! Send us a message and we'll get back to you within 24 hours.</p>
    </div>
    
    <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
      <!-- Contact Info -->
      <div class="space-y-6">
        <div class="glass-card p-6 rounded-2xl flex items-start gap-4 border border-white/10">
          <div class="w-12 h-12 rounded-xl bg-gradient-premium flex items-center justify-center flex-shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
          </div>
          <div>
            <h3 class="text-lg font-bold text-white mb-1">Email Us</h3>
            <p class="text-gray-400 text-sm">support@nexuspay.com</p>
          </div>
        </div>
        
        <div class="glass-card p-6 rounded-2xl flex items-start gap-4 border border-white/10">
          <div class="w-12 h-12 rounded-xl bg-gradient-premium flex items-center justify-center flex-shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" /></svg>
          </div>
          <div>
            <h3 class="text-lg font-bold text-white mb-1">Live Chat</h3>
            <p class="text-gray-400 text-sm">Available 24/7 on our Facebook Page or Line Official</p>
          </div>
        </div>
      </div>
      
      <!-- Contact Form -->
      <div class="glass-card p-8 rounded-2xl border border-white/10">
        <form class="space-y-4" @submit.prevent="submitForm">
          <div>
            <label class="text-sm text-gray-400 font-medium block mb-1">Your Name</label>
            <input type="text" required class="w-full bg-dark-bg border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-neon-purple focus:ring-1 focus:ring-neon-purple transition-all" placeholder="John Doe">
          </div>
          <div>
            <label class="text-sm text-gray-400 font-medium block mb-1">Email Address</label>
            <input type="email" required class="w-full bg-dark-bg border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-neon-purple focus:ring-1 focus:ring-neon-purple transition-all" placeholder="you@example.com">
          </div>
          <div>
            <label class="text-sm text-gray-400 font-medium block mb-1">Message</label>
            <textarea required rows="4" class="w-full bg-dark-bg border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-neon-purple focus:ring-1 focus:ring-neon-purple transition-all" placeholder="How can we help you?"></textarea>
          </div>
          <button type="submit" class="w-full py-3.5 rounded-xl font-bold bg-gradient-premium text-white shadow-[0_0_15px_rgba(188,19,254,0.3)] hover:shadow-[0_0_25px_rgba(188,19,254,0.5)] transform hover:-translate-y-0.5 transition-all">
            Send Message
          </button>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
const submitForm = () => {
  // Mock submission
  alert('Message sent successfully!')
}
</script>
