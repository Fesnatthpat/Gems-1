<template>
  <div class="min-h-screen flex font-sans bg-dark-bg text-white">
    <!-- Sidebar -->
    <aside class="w-64 bg-dark-surface/80 border-r border-white/5 flex flex-col hidden md:flex fixed h-full z-40">
      <div class="p-6 border-b border-white/5">
        <NuxtLink to="/admin" class="flex items-center gap-2">
          <div class="w-8 h-8 rounded-lg bg-red-500 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
          </div>
          <span class="text-xl font-bold tracking-wider uppercase text-glow text-red-400">AdminPanel</span>
        </NuxtLink>
      </div>
      
      <nav class="flex-grow p-4 space-y-2">
        <NuxtLink to="/admin" class="flex items-center gap-3 px-4 py-3 rounded-xl transition-colors hover:bg-white/5" active-class="bg-red-500/10 text-red-400 border border-red-500/20">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>
          Dashboard
        </NuxtLink>
        <NuxtLink to="/admin/orders" class="flex items-center gap-3 px-4 py-3 rounded-xl transition-colors hover:bg-white/5" active-class="bg-red-500/10 text-red-400 border border-red-500/20">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg>
          Orders
          <span class="ml-auto bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">3</span>
        </NuxtLink>
        <NuxtLink to="/admin/games" class="flex items-center gap-3 px-4 py-3 rounded-xl transition-colors hover:bg-white/5" active-class="bg-red-500/10 text-red-400 border border-red-500/20">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          Games CMS
        </NuxtLink>
      </nav>
      
      <div class="p-4 border-t border-white/5">
        <NuxtLink to="/" class="flex items-center gap-3 px-4 py-3 rounded-xl transition-colors hover:bg-white/5 text-gray-400 hover:text-white">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
          Exit Admin
        </NuxtLink>
      </div>
    </aside>

    <!-- Main Content -->
    <main class="flex-grow md:ml-64 p-8 min-h-screen relative">
      <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-red-900/10 via-dark-bg to-dark-bg -z-10"></div>
      <slot />
    </main>
  </div>
</template>

<script setup>
// Admin Layout
</script>
