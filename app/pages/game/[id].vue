<template>
  <div class="pb-32 lg:pb-20">
    <!-- Game Header Banner -->
    <div class="relative w-full h-[300px] rounded-3xl overflow-hidden mb-10 border border-white/10 glass-card">
      <img :src="gameInfo.image" :alt="gameInfo.name" class="absolute inset-0 w-full h-full object-cover opacity-40 blur-sm" />
      <div class="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/80 to-transparent"></div>
      
      <div class="absolute inset-0 flex items-end p-8">
        <div class="flex items-center gap-6">
          <img :src="gameInfo.image" class="w-32 h-32 rounded-2xl shadow-2xl border-2 border-white/20 object-cover" />
          <div>
            <h1 class="text-4xl font-black text-white mb-2 text-glow">{{ gameInfo.name }}</h1>
            <div class="flex items-center gap-3">
              <span class="px-3 py-1 bg-white/10 rounded-full text-sm font-medium backdrop-blur-md text-neon-blue">
                {{ gameInfo.publisher }}
              </span>
              <span class="flex items-center gap-1 text-sm text-green-400 font-medium">
                <span class="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span> Instant Delivery
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="flex flex-col lg:flex-row gap-8 relative">
      <!-- Main Content (Steps) -->
      <div class="w-full lg:w-2/3 space-y-8">
        <!-- Step 1: Account Info -->
        <div class="glass-card rounded-2xl p-6 md:p-8 relative overflow-hidden">
          <div class="absolute top-0 left-0 w-2 h-full bg-gradient-premium"></div>
          <h2 class="text-xl font-bold text-white mb-6 flex items-center gap-3">
            <span class="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-neon-purple border border-neon-purple/30">1</span>
            Enter Account Info
          </h2>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="space-y-2">
              <label class="text-sm text-gray-400 font-medium block">Player ID</label>
              <input type="text" v-model="form.playerId" placeholder="e.g. 12345678" class="w-full bg-dark-bg border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-neon-purple focus:ring-1 focus:ring-neon-purple transition-all placeholder-gray-600" />
            </div>
            <div class="space-y-2" v-if="gameInfo.requiresServer">
              <label class="text-sm text-gray-400 font-medium block">Server</label>
              <select v-model="form.server" class="w-full bg-dark-bg border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-neon-purple focus:ring-1 focus:ring-neon-purple transition-all appearance-none">
                <option value="">Select Server</option>
                <option value="asia">Asia</option>
                <option value="na">North America</option>
                <option value="eu">Europe</option>
              </select>
            </div>
          </div>
        </div>

        <!-- Step 2: Select Package -->
        <div class="glass-card rounded-2xl p-6 md:p-8 relative overflow-hidden">
          <div class="absolute top-0 left-0 w-2 h-full bg-gradient-premium"></div>
          <h2 class="text-xl font-bold text-white mb-6 flex items-center gap-3">
            <span class="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-neon-purple border border-neon-purple/30">2</span>
            Select Top-up Amount
          </h2>
          
          <div class="grid grid-cols-2 sm:grid-cols-3 gap-4">
            <button 
              v-for="pkg in packages" 
              :key="pkg.id"
              @click="form.packageId = pkg.id"
              class="relative rounded-xl border p-4 flex flex-col items-center text-center transition-all duration-300"
              :class="form.packageId === pkg.id ? 'border-neon-purple bg-neon-purple/10 scale-105 shadow-[0_0_20px_rgba(188,19,254,0.3)] z-10' : 'border-white/10 bg-dark-surface/50 hover:bg-dark-surface hover:border-white/30'"
            >
              <div v-if="pkg.bonus" class="absolute -top-3 right-[-10px] bg-gradient-to-r from-red-500 to-orange-500 text-white text-[10px] font-bold px-2 py-1 rounded-full shadow-lg transform rotate-12">
                +{{ pkg.bonus }} Bonus!
              </div>
              
              <img :src="gameInfo.currencyIcon" class="w-12 h-12 object-contain mb-3 drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]" />
              <div class="text-lg font-black text-white">{{ pkg.amount }} <span class="text-xs text-gray-400 font-normal">{{ gameInfo.currencyName }}</span></div>
              <div class="text-sm font-medium text-neon-blue mt-1">฿{{ pkg.price }}</div>
            </button>
          </div>
        </div>

        <!-- Step 3: Select Payment -->
        <div class="glass-card rounded-2xl p-6 md:p-8 relative overflow-hidden">
          <div class="absolute top-0 left-0 w-2 h-full bg-gradient-premium"></div>
          <h2 class="text-xl font-bold text-white mb-6 flex items-center gap-3">
            <span class="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-neon-purple border border-neon-purple/30">3</span>
            Select Payment Method
          </h2>
          
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <PaymentMethod 
              v-model="form.paymentMethod" 
              value="promptpay" 
              title="PromptPay" 
              description="Scan QR Code to pay" 
            />
            <PaymentMethod 
              v-model="form.paymentMethod" 
              value="truemoney" 
              title="TrueMoney Wallet" 
              description="No extra fees" 
            />
            <PaymentMethod 
              v-model="form.paymentMethod" 
              value="credit" 
              title="Credit/Debit Card" 
              description="Visa, Mastercard, JCB" 
            />
          </div>
        </div>
      </div>

      <!-- Right Sidebar (Checkout) -->
      <div class="w-full lg:w-1/3">
        <div class="sticky top-28 glass-card rounded-2xl p-6 border border-neon-blue/20 shadow-[0_0_30px_rgba(0,243,255,0.05)]">
          <h3 class="text-lg font-bold text-white mb-4 border-b border-white/10 pb-4">Order Summary</h3>
          
          <div class="space-y-4 mb-6">
            <div class="flex justify-between text-sm">
              <span class="text-gray-400">Game</span>
              <span class="text-white font-medium">{{ gameInfo.name }}</span>
            </div>
            <div class="flex justify-between text-sm" v-if="form.playerId">
              <span class="text-gray-400">Player ID</span>
              <span class="text-white font-medium">{{ form.playerId }}</span>
            </div>
            <div class="flex justify-between text-sm" v-if="selectedPackage">
              <span class="text-gray-400">Item</span>
              <span class="text-white font-medium flex items-center gap-1">
                {{ selectedPackage.amount }} <img :src="gameInfo.currencyIcon" class="w-4 h-4" />
              </span>
            </div>
            <div class="flex justify-between text-sm" v-if="form.paymentMethod">
              <span class="text-gray-400">Payment</span>
              <span class="text-white font-medium uppercase">{{ form.paymentMethod }}</span>
            </div>
          </div>
          
          <div class="border-t border-white/10 pt-4 mb-6">
            <div class="flex justify-between items-end">
              <span class="text-gray-400 font-medium">Total Payment</span>
              <span class="text-3xl font-black text-transparent bg-clip-text bg-gradient-premium">
                ฿{{ selectedPackage ? selectedPackage.price : '0.00' }}
              </span>
            </div>
          </div>
          
          <button 
            @click="processPayment"
            class="w-full py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2"
            :class="isFormValid && !isProcessing ? 'bg-gradient-premium text-white shadow-[0_0_20px_rgba(188,19,254,0.4)] hover:scale-105 active:scale-95' : 'bg-white/5 text-gray-500 cursor-not-allowed'"
            :disabled="!isFormValid || isProcessing"
          >
            <svg v-if="isProcessing" class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            {{ isProcessing ? 'Processing...' : 'Pay Now' }}
          </button>
        </div>
      </div>
    </div>
    
    <!-- Mobile Fixed Checkout Button -->
    <div class="lg:hidden fixed bottom-0 left-0 w-full glass-card p-4 border-t border-white/10 z-40 flex items-center justify-between">
      <div>
        <div class="text-xs text-gray-400">Total</div>
        <div class="text-xl font-black text-white">฿{{ selectedPackage ? selectedPackage.price : '0.00' }}</div>
      </div>
      <button 
        @click="processPayment"
        class="px-8 py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-2"
        :class="isFormValid && !isProcessing ? 'bg-gradient-premium text-white' : 'bg-white/10 text-gray-500 cursor-not-allowed'"
        :disabled="!isFormValid || isProcessing"
      >
        <svg v-if="isProcessing" class="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <span v-else>Pay Now</span>
      </button>
    </div>

    <!-- Success Modal -->
    <div v-if="showSuccessModal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div class="glass-card max-w-md w-full p-8 rounded-3xl text-center border border-white/20 transform transition-all scale-100 animate-[float_0.5s_ease-out]">
        <div class="w-20 h-20 mx-auto bg-green-500/20 rounded-full flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(34,197,94,0.4)]">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        
        <h2 class="text-3xl font-black text-white mb-2">Payment Successful!</h2>
        <p class="text-gray-400 mb-6">Your order <span class="text-white font-mono bg-white/10 px-2 py-0.5 rounded">#{{ orderId }}</span> has been processed successfully. The items have been sent to your account.</p>
        
        <div class="bg-dark-bg/50 rounded-xl p-4 mb-8 text-left border border-white/5 space-y-2">
          <div class="flex justify-between text-sm">
            <span class="text-gray-400">Game:</span>
            <span class="text-white font-medium">{{ gameInfo.name }}</span>
          </div>
          <div class="flex justify-between text-sm">
            <span class="text-gray-400">Player ID:</span>
            <span class="text-white font-medium">{{ form.playerId }}</span>
          </div>
          <div class="flex justify-between text-sm">
            <span class="text-gray-400">Item:</span>
            <span class="text-neon-blue font-bold">{{ selectedPackage?.amount }} {{ gameInfo.currencyName }}</span>
          </div>
        </div>
        
        <div class="flex gap-4">
          <NuxtLink to="/history" class="w-1/2 py-3 rounded-xl border border-white/20 text-white font-bold hover:bg-white/10 transition-colors">
            View History
          </NuxtLink>
          <NuxtLink to="/" class="w-1/2 py-3 rounded-xl bg-gradient-premium text-white font-bold shadow-[0_0_15px_rgba(188,19,254,0.3)] hover:scale-105 transition-transform">
            Back to Home
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const gameId = route.params.id

// Mock Game Data based on route
const gamesData = {
  valorant: {
    name: 'Valorant',
    publisher: 'Riot Games',
    image: '/images/valorant.png',
    requiresServer: false,
    currencyName: 'VP',
    currencyIcon: 'https://cdn-icons-png.flaticon.com/512/5968/5968962.png' // generic star/coin icon
  },
  genshin: {
    name: 'Genshin Impact',
    publisher: 'HoYoverse',
    image: '/images/genshin.png',
    requiresServer: true,
    currencyName: 'Genesis Crystals',
    currencyIcon: 'https://cdn-icons-png.flaticon.com/512/755/755106.png'
  },
  moba: {
    name: 'Mobile Legends',
    publisher: 'Moonton',
    image: '/images/moba.png',
    requiresServer: true,
    currencyName: 'Diamonds',
    currencyIcon: 'https://cdn-icons-png.flaticon.com/512/2850/2850974.png'
  }
}

const gameInfo = computed(() => gamesData[gameId] || gamesData.valorant)

// Form State
const form = ref({
  playerId: '',
  server: '',
  packageId: null,
  paymentMethod: null
})

// Mock Packages
const packages = [
  { id: 1, amount: 150, price: 49 },
  { id: 2, amount: 310, price: 99, bonus: '10' },
  { id: 3, amount: 750, price: 239, bonus: '50' },
  { id: 4, amount: 1600, price: 499, bonus: '150' },
  { id: 5, amount: 3300, price: 999, bonus: '400' },
  { id: 6, amount: 7500, price: 2199, bonus: '1000' }
]

const selectedPackage = computed(() => {
  return packages.find(p => p.id === form.value.packageId)
})

const isFormValid = computed(() => {
  const hasId = form.value.playerId.trim() !== ''
  const hasServer = gameInfo.value.requiresServer ? form.value.server !== '' : true
  const hasPackage = form.value.packageId !== null
  const hasPayment = form.value.paymentMethod !== null
  return hasId && hasServer && hasPackage && hasPayment
})

const isProcessing = ref(false)
const showSuccessModal = ref(false)
const orderId = ref('')

const processPayment = () => {
  if (!isFormValid.value || isProcessing.value) return
  
  isProcessing.value = true
  
  // Simulate network request delay (2 seconds)
  setTimeout(() => {
    isProcessing.value = false
    orderId.value = 'NX-' + Math.floor(100000 + Math.random() * 900000)
    showSuccessModal.value = true
  }, 2000)
}
</script>
