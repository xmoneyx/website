<script lang="ts">
  import { Ticket as Pickaxe, Globe, Zap } from '@lucide/svelte';

  const functions = [
    {
      title: 'Mint',
      icon: Pickaxe,
      description: '',
      useMoneyDescription: true,
      color: 'from-purple-500 to-pink-500'
    },
    {
      title: 'Pay',
      icon: Zap,
      description: '',
      useMoneyDescription: true,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Connect',
      icon: Globe,
      description: 'Transactions work online or offline through multiple payment rails. CryptoCard functionality lets you load digital money onto your card by entering the card number and name.',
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

          <h3 class="text-2xl font-bold mb-4 text-gray-900">
            {func.title}
          </h3>

          <p class="text-gray-600 leading-relaxed">
            {#if func.title === 'Mint'}
              Money<span class="font-monetary">𐆖</span> currencies use the Core Settlement system and the PayTo Alliance toolkit. We connect banking systems and work with participants who hold issued ORIC codes worldwide.
            {:else if func.title === 'Pay'}
              The PayTo protocol can be integrated into any application, allowing anyone to send or receive <span class="font-monetary">𐆖</span> instantly through decentralized, zero-downtime payments without intermediaries.
            {:else}
              {func.description}
            {/if}
          </p>
        </div>
      {/each}
    </div>
  </div>
</section>
