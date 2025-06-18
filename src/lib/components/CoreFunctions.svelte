<script lang="ts">
  import { Ticket as Pickaxe, Globe, Zap, ArrowUpRight } from 'lucide-svelte';
  
  const functions = [
    {
      title: 'Mint',
      icon: Pickaxe,
      description: 'Money𐆖 is powered by AI-driven proof-of-funds with oracle fingerprinting and timestamping, ensuring zero-trust verification of fiat backing. Transparent, decentralized. Anyone can become a minter!',
      color: 'from-purple-500 to-pink-500'
    },
    {
      title: 'Pay',
      icon: Zap,
      description: 'With PayTo, anyone can send or receive 𐆖 instantly through fully decentralized, zero-downtime payments — no intermediaries, just seamless execution.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Trade',
      icon: Globe,
      description: 'Ping Exchange, a Swiss-based platform, has listed 𐆖 as a stable market token - enabling seamless exchange with crypto. Fiat is also supported through alternative channels for acquiring or redeeming 𐆖.',
      color: 'from-green-500 to-emerald-500'
    }
  ];
</script>

<section class="py-20 bg-gray-50">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <h2 class="text-4xl font-bold text-center mb-16 text-gray-900">Core Functions</h2>
    
    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
      {#each functions as func}
        <div class="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 
                    hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
          <div class="w-12 h-12 rounded-lg bg-gradient-to-br {func.color} 
                      flex items-center justify-center mb-6 
                      group-hover:scale-110 transition-transform duration-300">
            <svelte:component this={func.icon} size={24} class="text-white" />
          </div>
          
          <h3 class="text-2xl font-bold mb-4 flex items-center justify-between text-gray-900">
            {func.title}
            <ArrowUpRight size={20} class="text-gray-400 group-hover:text-primary 
                                           transition-colors" />
          </h3>
          
          <p class="text-gray-600 leading-relaxed">
            {func.description}
          </p>
        </div>
      {/each}
    </div>
  </div>
</section>