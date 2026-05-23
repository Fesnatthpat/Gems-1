<template>
  <div class="max-w-4xl mx-auto space-y-12 pb-20 mt-8 px-4">
    <div class="text-center">
      <h1 class="text-4xl md:text-5xl font-black text-white mb-4">Help <span class="text-transparent bg-clip-text bg-gradient-premium">Center</span></h1>
      <p class="text-gray-400 max-w-2xl mx-auto">Find answers to frequently asked questions below.</p>
    </div>

    <div class="space-y-4">
      <div v-for="(item, index) in faqs" :key="index" class="glass-card rounded-2xl border border-white/10 overflow-hidden transition-all duration-300">
        <button 
          @click="toggle(index)" 
          class="w-full p-6 flex justify-between items-center text-left hover:bg-white/5 transition-colors focus:outline-none"
        >
          <span class="text-lg font-bold text-white" :class="activeIndex === index ? 'text-neon-blue' : ''">{{ item.q }}</span>
          <svg 
            class="w-5 h-5 text-gray-400 transition-transform duration-300" 
            :class="activeIndex === index ? 'rotate-180 text-neon-blue' : ''" 
            fill="none" viewBox="0 0 24 24" stroke="currentColor"
          >
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        <div 
          class="overflow-hidden transition-all duration-300 ease-in-out"
          :class="activeIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'"
        >
          <div class="p-6 pt-0 text-gray-400 leading-relaxed border-t border-white/5 mx-6 mt-2">
            {{ item.a }}
          </div>
        </div>
      </div>
    </div>
    
    <div class="text-center mt-12 glass p-8 rounded-2xl border border-white/10">
      <h3 class="text-xl font-bold text-white mb-2">Still need help?</h3>
      <p class="text-gray-400 mb-6">Our support team is available 24/7 to assist you.</p>
      <NuxtLink to="/contact" class="px-8 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold transition-colors border border-white/10">
        Contact Support
      </NuxtLink>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const activeIndex = ref(0)

const toggle = (index) => {
  activeIndex.value = activeIndex.value === index ? null : index
}

const faqs = [
  { q: "How long does a top-up take?", a: "Almost all of our top-ups are processed instantly. Usually, you will receive your game credits within 1-5 seconds after a successful payment." },
  { q: "What happens if I enter the wrong Player ID?", a: "If the ID does not exist, the system will reject the transaction and refund your wallet automatically. However, if the ID belongs to another player, the transaction will be successful and cannot be reversed. Please double-check your ID before paying." },
  { q: "Which payment methods do you accept?", a: "We currently accept PromptPay QR, TrueMoney Wallet, and major Credit/Debit cards (Visa, Mastercard, JCB)." },
  { q: "Why did my transaction fail?", a: "Transactions can fail due to game server maintenance, invalid Player IDs, or insufficient bank funds. Check the error message in your History page or contact support." },
  { q: "Is NexusPay safe to use?", a: "Yes! We are an authorized reseller for many game publishers. We do not require your game password, only your public Player ID is needed." }
]
</script>
