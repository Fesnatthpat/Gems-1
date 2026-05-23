export const useBlog = () => {
  const posts = [
    {
      id: 'genshin-5-0-update',
      slug: 'genshin-5-0-update',
      title: 'Genshin Impact 5.0 is Here: Natlan Unveiled!',
      excerpt: 'The Nation of War is finally open. Discover new characters, mechanics, and top up your Genesis Crystals for the new banners today!',
      category: 'Patch Update',
      date: 'Oct 24, 2026',
      author: 'Nexus Admin',
      image: '/images/genshin.png',
      isFeatured: true,
      content: `
        <p class="text-xl text-gray-300 font-medium mb-8 leading-relaxed">
          The wait is over! Version 5.0 brings us to the Nation of War, Natlan. Packed with new mechanics, a massive region to explore, and highly anticipated characters.
        </p>
        <h2>What's New in Version 5.0?</h2>
        <p>Natlan introduces the "Nightsoul's Blessing" mechanic, allowing characters to traverse the terrain in unique ways, such as surfing on lava or grappling through the air.</p>
        <ul>
          <li><strong>New Region:</strong> Natlan - The Nation of Pyro</li>
          <li><strong>New Characters:</strong> Mualani (Hydro Catalyst), Kinich (Dendro Claymore), and Kachina (Geo Polearm)</li>
          <li><strong>New Artifacts:</strong> Obsidian Codex and Scroll of the Hero of Cinder City</li>
          <li><strong>Free 5-Star Character:</strong> Claim a free standard banner 5-star of your choice!</li>
        </ul>
        <h2>Top-up Bonus Reset</h2>
        <p>As with every new major region release, the initial top-up bonus for Genesis Crystals has been reset! This means you can get double the crystals on your first purchase of each tier.</p>
        <div class="my-8 p-6 bg-gradient-premium rounded-2xl text-center border border-white/20 relative overflow-hidden">
          <h3 class="text-2xl font-black text-white mb-2 relative z-10">Ready to pull for Mualani?</h3>
          <p class="text-white/80 mb-6 relative z-10">Get your Genesis Crystals instantly through NexusPay.</p>
          <a href="/game/genshin-impact" class="relative z-10 px-8 py-3 bg-white text-dark-bg font-black rounded-xl hover:scale-105 transition-transform inline-block">
            Top Up Genshin Now
          </a>
        </div>
        <p>Make sure to link your HoYoverse account and grab the limited-time rewards before they disappear. Happy exploring, Travelers!</p>
      `
    },
    {
      id: 'valorant-champions-bundle',
      slug: 'valorant-champions-bundle',
      title: 'Valorant Champions Bundle Released',
      excerpt: 'Get your hands on the limited edition Vandal and Phantom skins. Top up VP now!',
      category: 'Store Update',
      date: 'Oct 20, 2026',
      author: 'Riot Updates',
      image: '/images/valorant.png',
      isFeatured: false,
      content: `
        <p class="text-xl text-gray-300 font-medium mb-8 leading-relaxed">
          The most anticipated skin bundle of the year is finally in the store! Celebrate the VCT Champions with this exclusive collection.
        </p>
        <h2>The Champions Aura</h2>
        <p>This year's bundle features a stunning Vandal and a unique melee weapon. The skins evolve as you get more kills, with the ultimate Champions Aura unlocking for the top fragger of the match.</p>
        <ul>
          <li><strong>Champions Vandal:</strong> Features custom firing audio, kill banner, and a unique finisher that plays the VCT anthem.</li>
          <li><strong>Champions Kunai:</strong> A sleek melee weapon with a custom inspect animation.</li>
          <li><strong>Player Card & Spray:</strong> Show your support for VCT with exclusive accessories.</li>
        </ul>
        <h2>Limited Time Only</h2>
        <p>Remember, Champions bundles NEVER return to the store or the Night Market. Once they leave the store, they are gone forever. Don't miss out on securing your piece of VCT history.</p>
        <div class="my-8 p-6 bg-red-500/20 rounded-2xl text-center border border-red-500/50 relative overflow-hidden">
          <h3 class="text-2xl font-black text-white mb-2 relative z-10">Need Valorant Points?</h3>
          <p class="text-white/80 mb-6 relative z-10">We offer instant VP delivery straight to your Riot account.</p>
          <a href="/game/valorant" class="relative z-10 px-8 py-3 bg-red-500 text-white font-black rounded-xl hover:bg-red-600 transition-colors shadow-[0_0_15px_rgba(239,68,68,0.4)] inline-block">
            Top Up Valorant Points
          </a>
        </div>
      `
    },
    {
      id: 'nexuspay-new-payment-methods',
      slug: 'nexuspay-new-payment-methods',
      title: 'New Payment Methods Added',
      excerpt: 'We now support TrueMoney Wallet without any hidden fees. Learn how to connect your account.',
      category: 'Platform News',
      date: 'Oct 15, 2026',
      author: 'Nexus System',
      image: '/images/moba.png',
      isFeatured: false,
      content: `
        <p class="text-xl text-gray-300 font-medium mb-8 leading-relaxed">
          We are constantly working to make your top-up experience as smooth and accessible as possible. Today, we are thrilled to announce a major update to our payment gateway!
        </p>
        <h2>Say Hello to TrueMoney Wallet</h2>
        <p>Due to overwhelming popular demand, TrueMoney Wallet is now officially supported on NexusPay. Best of all? <strong>Zero transaction fees.</strong></p>
        <h2>How it works:</h2>
        <ul>
          <li>At checkout, select "TrueMoney" as your payment method.</li>
          <li>You will be prompted to enter your registered TrueMoney phone number.</li>
          <li>Approve the transaction directly in your TrueMoney app.</li>
          <li>Your game items or wallet balance will be credited instantly!</li>
        </ul>
        <p>This adds to our existing seamless PromptPay QR and Credit/Debit card options. We hope this makes topping up for your favorite games easier than ever.</p>
      `
    },
    {
      id: 'moba-season-end-rewards',
      slug: 'moba-season-end-rewards',
      title: 'MOBA Season Ending Soon',
      excerpt: 'Push your rank before the season ends to claim exclusive skins. Diamond sale inside!',
      category: 'Events',
      date: 'Oct 10, 2026',
      author: 'Nexus Admin',
      image: '/images/moba.png',
      isFeatured: false,
      content: `
        <p class="text-xl text-gray-300 font-medium mb-8 leading-relaxed">
          The current competitive season is drawing to a close! You have less than two weeks left to reach Mythic rank and secure this season's exclusive rewards.
        </p>
        <h2>Season End Rewards</h2>
        <p>Players who reach Epic rank or higher will receive the exclusive Season Skin, profile borders, and thousands of Battle Points to spend in the shop.</p>
        <h2>Need an edge?</h2>
        <p>To help you in your final rank push, we are hosting a massive Diamond sale. Get the heroes or skins you need to carry your team to victory.</p>
        <div class="my-8 p-6 bg-blue-500/20 rounded-2xl text-center border border-blue-500/50 relative overflow-hidden">
          <h3 class="text-2xl font-black text-white mb-2 relative z-10">Diamond Flash Sale!</h3>
          <p class="text-white/80 mb-6 relative z-10">Use code <strong>MOBARANK</strong> to get 15% off all Diamond packages above 500 Diamonds.</p>
          <a href="/game/mobile-legends" class="relative z-10 px-8 py-3 bg-gradient-premium text-white font-black rounded-xl hover:scale-105 transition-transform inline-block shadow-[0_0_15px_rgba(188,19,254,0.4)]">
            Top Up Diamonds
          </a>
        </div>
        <p>Good luck on the battlefield, heroes. See you at the top of the leaderboards!</p>
      `
    }
  ]

  const getPostBySlug = (slug) => {
    return posts.find(p => p.slug === slug) || null
  }

  const getFeaturedPost = () => {
    return posts.find(p => p.isFeatured) || posts[0]
  }

  const getRegularPosts = () => {
    return posts.filter(p => !p.isFeatured)
  }

  return {
    posts,
    getPostBySlug,
    getFeaturedPost,
    getRegularPosts
  }
}
