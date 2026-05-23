<template>
  <div class="max-w-3xl mx-auto space-y-8 pb-20 mt-8">
    <div class="text-center">
      <h1 class="text-3xl md:text-5xl font-black text-white mb-4">Top-up <span class="text-transparent bg-clip-text bg-gradient-premium">Wallet</span></h1>
      <p class="text-gray-400">Add funds to your NexusPay wallet for instant checkout anytime.</p>
    </div>

    <div class="glass-card p-8 rounded-3xl border border-white/10">
      <div class="flex items-center justify-between p-6 bg-white/5 rounded-2xl mb-8 border border-white/10">
        <div>
          <p class="text-sm text-gray-400 font-medium mb-1">Current Balance</p>
          <p class="text-3xl font-black text-white">฿ 1,250.00</p>
        </div>
        <div class="w-12 h-12 rounded-full bg-gradient-premium flex items-center justify-center shadow-[0_0_15px_rgba(188,19,254,0.4)]">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
        </div>
      </div>

      <h3 class="text-lg font-bold text-white mb-4">Select Amount</h3>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <button 
          v-for="amt in [100, 300, 500, 1000]" :key="amt"
          @click="selectedAmount = amt"
          class="py-4 rounded-xl border text-center font-bold text-lg transition-all"
          :class="selectedAmount === amt ? 'border-neon-purple bg-neon-purple/20 text-white shadow-[0_0_15px_rgba(188,19,254,0.3)]' : 'border-white/10 bg-dark-surface/50 text-gray-300 hover:bg-white/5 hover:border-white/20'"
        >
          ฿ {{ amt }}
        </button>
      </div>

      <div class="mb-8">
        <label class="text-sm text-gray-400 font-medium block mb-2">Or enter custom amount (Min: 50)</label>
        <div class="relative">
          <span class="absolute left-4 top-3.5 text-gray-400 font-bold">฿</span>
          <input type="number" v-model="selectedAmount" class="w-full bg-dark-bg border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white focus:outline-none focus:border-neon-purple focus:ring-1 focus:ring-neon-purple transition-all text-lg font-bold">
        </div>
      </div>

      <h3 class="text-lg font-bold text-white mb-4">Select Payment Method</h3>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
        <PaymentMethod v-model="paymentMethod" value="promptpay" title="PromptPay QR" description="Instant deposit" />
        <PaymentMethod v-model="paymentMethod" value="truemoney" title="TrueMoney" description="No fees" />
      </div>

      <button 
        @click="processDeposit"
        :disabled="isProcessing || !selectedAmount || selectedAmount < 50"
        class="w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all"
        :class="(selectedAmount && selectedAmount >= 50 && !isProcessing) ? 'bg-gradient-premium text-white shadow-[0_0_15px_rgba(188,19,254,0.3)] hover:shadow-[0_0_25px_rgba(188,19,254,0.5)] hover:scale-[1.02] active:scale-[0.98]' : 'bg-white/5 text-gray-500 cursor-not-allowed'"
      >
        <svg v-if="isProcessing" class="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        {{ isProcessing ? 'Processing...' : 'Confirm Deposit' }}
      </button>
    </div>

    <!-- Success Modal -->
    <div v-if="showSuccessModal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div class="glass-card max-w-sm w-full p-8 rounded-3xl text-center border border-white/20 transform transition-all scale-100 animate-[float_0.5s_ease-out]">
        <div class="w-20 h-20 mx-auto bg-green-500/20 rounded-full flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(34,197,94,0.4)]">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        
        <h2 class="text-2xl font-black text-white mb-2">Deposit Successful!</h2>
        <p class="text-gray-400 mb-6">฿{{ selectedAmount }} has been added to your wallet balance.</p>
        
        <button @click="closeModal" class="w-full py-3 rounded-xl bg-gradient-premium text-white font-bold shadow-[0_0_15px_rgba(188,19,254,0.3)] hover:scale-105 transition-transform">
          Done
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const selectedAmount = ref(500)
const paymentMethod = ref('promptpay')
const isProcessing = ref(false)
const showSuccessModal = ref(false)

const processDeposit = () => {
  if (!selectedAmount.value || selectedAmount.value < 50 || isProcessing.value) return
  
  isProcessing.value = true
  
  // Simulate network delay
  setTimeout(() => {
    isProcessing.value = false
    showSuccessModal.value = true
  }, 1500)
}

const closeModal = () => {
  showSuccessModal.value = false
}
</script>
