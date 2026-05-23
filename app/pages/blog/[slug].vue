<template>
  <div v-if="post" class="max-w-4xl mx-auto space-y-8 pb-20 mt-8 px-4">
    <!-- Article Header -->
    <div class="text-center mb-12">
      <NuxtLink to="/blog" class="inline-flex items-center gap-2 text-neon-blue hover:text-white transition-colors mb-6 text-sm font-bold">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
        Back to News
      </NuxtLink>
      
      <div class="text-neon-purple text-xs font-bold tracking-wider uppercase mb-4">{{ post.category }}</div>
      <h1 class="text-4xl md:text-5xl font-black text-white mb-6 leading-tight">{{ post.title }}</h1>
      
      <div class="flex items-center justify-center gap-4 text-sm text-gray-500">
        <img :src="`https://api.dicebear.com/7.x/avataaars/svg?seed=${post.author}`" class="w-10 h-10 rounded-full bg-white/10" />
        <div class="text-left">
          <div class="text-gray-300 font-bold">{{ post.author }}</div>
          <div>{{ post.date }} • 3 min read</div>
        </div>
      </div>
    </div>

    <!-- Hero Image -->
    <div class="w-full h-64 md:h-96 rounded-3xl overflow-hidden border border-white/10 relative">
      <img :src="post.image" class="w-full h-full object-cover" />
      <div class="absolute inset-0 bg-gradient-to-t from-dark-bg to-transparent"></div>
    </div>

    <!-- Article Content -->
    <div class="glass-card p-8 md:p-12 rounded-3xl border border-white/10 prose-neon max-w-none" v-html="post.content">
    </div>
  </div>
  
  <div v-else class="min-h-[50vh] flex flex-col items-center justify-center text-center px-4">
    <h1 class="text-6xl font-black text-white mb-4">404</h1>
    <p class="text-xl text-gray-400 mb-8">Article not found.</p>
    <NuxtLink to="/blog" class="px-8 py-3 rounded-xl bg-gradient-premium text-white font-bold shadow-[0_0_15px_rgba(188,19,254,0.3)] hover:scale-105 transition-transform">
      Back to News
    </NuxtLink>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'
const route = useRoute()
const { getPostBySlug } = useBlog()

const post = getPostBySlug(route.params.slug)

if (!post) {
  // Option to throw Nuxt error if you prefer a standard 404 page:
  // throw createError({ statusCode: 404, statusMessage: 'Post Not Found' })
}
</script>
