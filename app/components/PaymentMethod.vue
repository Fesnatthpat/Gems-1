<template>
  <button 
    class="w-full relative overflow-hidden rounded-xl border transition-all duration-300 flex items-center p-4 text-left"
    :class="[
      modelValue === value 
        ? 'border-neon-purple bg-neon-purple/10 shadow-[0_0_15px_rgba(188,19,254,0.2)]' 
        : 'border-white/10 bg-dark-surface/50 hover:bg-dark-surface hover:border-white/20'
    ]"
    @click="$emit('update:modelValue', value)"
  >
    <div class="flex-shrink-0 w-12 h-12 bg-white/5 rounded-lg flex items-center justify-center mr-4">
      <img v-if="icon" :src="icon" :alt="title" class="w-8 h-8 object-contain" />
      <div v-else class="w-6 h-6 rounded-full border-2 border-current opacity-50"></div>
    </div>
    
    <div class="flex-grow">
      <h4 class="text-white font-semibold" :class="{'neon-text-purple': modelValue === value}">{{ title }}</h4>
      <p class="text-sm text-gray-400">{{ description }}</p>
    </div>
    
    <div class="flex-shrink-0 ml-4">
      <div 
        class="w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all"
        :class="modelValue === value ? 'border-neon-purple' : 'border-white/20'"
      >
        <div v-if="modelValue === value" class="w-3 h-3 rounded-full bg-neon-purple animate-pulse"></div>
      </div>
    </div>

    <!-- Active highlight gradient -->
    <div v-if="modelValue === value" class="absolute inset-0 bg-gradient-to-r from-neon-purple/10 to-transparent pointer-events-none"></div>
  </button>
</template>

<script setup>
defineProps({
  modelValue: {
    type: String,
    required: true
  },
  value: {
    type: String,
    required: true
  },
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    default: ''
  },
  icon: {
    type: String,
    default: null
  }
})

defineEmits(['update:modelValue'])
</script>
