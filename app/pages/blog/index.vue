<template>
  <div class="max-w-6xl mx-auto space-y-12 pb-20 mt-8 px-4">
    <div class="flex flex-col md:flex-row justify-between items-end gap-6 mb-8">
      <div>
        <h1 class="text-4xl md:text-5xl font-black text-white mb-2">Nexus<span class="text-transparent bg-clip-text bg-gradient-premium">News</span></h1>
        <p class="text-gray-400">Stay updated with the latest game patches and top-up events.</p>
      </div>
      
      <div class="flex gap-2 w-full md:w-auto">
        <button class="px-4 py-2 rounded-xl bg-neon-purple text-white text-sm font-bold shadow-[0_0_15px_rgba(188,19,254,0.4)]">All News</button>
        <button class="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 text-sm font-bold transition-colors">Games</button>
        <button class="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 text-sm font-bold transition-colors">Events</button>
      </div>
    </div>

    <!-- Featured Post -->
    <NuxtLink :to="`/blog/${featuredPost.slug}`" class="block glass-card rounded-3xl overflow-hidden border border-white/10 group">
      <div class="flex flex-col md:flex-row h-full">
        <div class="w-full md:w-2/3 h-64 md:h-96 relative overflow-hidden">
          <img :src="featuredPost.image" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
          <div class="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-dark-bg/90 to-transparent"></div>
        </div>
        <div class="w-full md:w-1/3 p-8 flex flex-col justify-center relative bg-dark-surface/50">
          <div class="text-neon-blue text-xs font-bold tracking-wider uppercase mb-3">Featured • {{ featuredPost.category }}</div>
          <h2 class="text-2xl md:text-3xl font-bold text-white mb-4 group-hover:text-neon-purple transition-colors">{{ featuredPost.title }}</h2>
          <p class="text-gray-400 mb-6 line-clamp-3">{{ featuredPost.excerpt }}</p>
          <div class="flex items-center gap-3 text-sm text-gray-500 mt-auto">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Admin" class="w-8 h-8 rounded-full bg-white/10" />
            <span>By {{ featuredPost.author }} • {{ featuredPost.date }}</span>
          </div>
        </div>
      </div>
    </NuxtLink>

    <!-- News Grid -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <NuxtLink v-for="post in regularPosts" :key="post.id" :to="`/blog/${post.slug}`" class="glass-card rounded-2xl overflow-hidden border border-white/10 group flex flex-col">
        <div class="h-48 overflow-hidden relative">
          <img :src="post.image" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
          <div class="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-2 py-1 rounded text-[10px] font-bold text-white uppercase tracking-wider">{{ post.category }}</div>
        </div>
        <div class="p-6 flex-grow flex flex-col">
          <h3 class="text-lg font-bold text-white mb-2 group-hover:text-neon-blue transition-colors">{{ post.title }}</h3>
          <p class="text-sm text-gray-400 mb-4 line-clamp-2 flex-grow">{{ post.excerpt }}</p>
          <div class="text-xs text-gray-500 flex justify-between items-center mt-auto">
            <span>{{ post.date }}</span>
            <span class="text-neon-blue group-hover:translate-x-1 transition-transform">Read more →</span>
          </div>
        </div>
      </NuxtLink>
    </div>
  </div>
</template>

<script setup>
const { getFeaturedPost, getRegularPosts } = useBlog()
const featuredPost = getFeaturedPost()
const regularPosts = getRegularPosts()
</script>
