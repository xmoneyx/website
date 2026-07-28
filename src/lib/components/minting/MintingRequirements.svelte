<script lang="ts">
  import { CheckCircle2, Sparkle, Scale, ShieldUser } from '@lucide/svelte';
  import ViewportObserver from '../ViewportObserver.svelte';
  import gsap from 'gsap';

  let element: HTMLElement;
  let intersecting: boolean;

  type RequirementItem = string | {
    label: string;
    href: string;
  };

  const requirements = [
    {
      icon: ShieldUser,
      title: 'Requirements',
      items: [
        'ORIC Holder',
        'KYC & KYB verification via CorePass',
        {
          label: 'Wall Money Business account',
          href: 'https://wall.money/plans?group=business&utm_source=moneyx.forex'
        },
        'Hold a USD 100,000 reserve in the account'
      ] satisfies RequirementItem[],
      color: 'from-blue-500/10 to-blue-600/10',
      borderColor: 'from-blue-500/30 to-blue-600/30',
      iconColor: 'text-blue-600',
      glowColor: 'shadow-blue-500/20'
    },
    {
      icon: Sparkle,
      title: 'Minting',
      items: [
        'Mint on demand for any supported currency',
        'Minting requires at least USD 100,000 or its equivalent in the currency being minted, or access through a service connected to Coreclear.',
        'CBDC minting available',
        {
          label: 'PayTo Alliance support',
          href: 'https://payto.onl?utm_source=moneyx.forex'
        }
      ] satisfies RequirementItem[],
      color: 'from-purple-500/10 to-purple-600/10',
      borderColor: 'from-purple-500/30 to-purple-600/30',
      iconColor: 'text-purple-600',
      glowColor: 'shadow-purple-500/20'
    },
    {
      icon: Scale,
      title: 'Legal',
      items: [
        'KYB required',
        'Based on "Quid pro quo" principle',
        'ORIC identification for fiat transfers',
        'Non-refundable processing fee of CHF 20,000'
      ] satisfies RequirementItem[],
      color: 'from-green-500/10 to-green-600/10',
      borderColor: 'from-green-500/30 to-green-600/30',
      iconColor: 'text-green-600',
      glowColor: 'shadow-green-500/20'
    }
  ];

  $: if (intersecting) {
    gsap.from('.req-card', {
      y: 30,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: 'power3.out'
    });
  }
</script>

<ViewportObserver {element} bind:intersecting>
  <section bind:this={element} class="py-20 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
    <!-- Background elements for depth -->
    <div class="absolute inset-0">
      <div class="absolute top-32 left-20 w-64 h-64 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-15 animate-pulse"></div>
      <div class="absolute bottom-32 right-20 w-64 h-64 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-15 animate-pulse" style="animation-delay: 3s;"></div>
      <div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-200 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse" style="animation-delay: 1.5s;"></div>
    </div>

    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
      <div class="text-center mb-16">
        <h2 class="text-4xl font-bold mb-4">Minter Requirements</h2>
        <p class="text-xl text-gray-600 max-w-2xl mx-auto">
          Financial providers can mint and use Money<span class="font-monetary">𐆖</span> to serve clients with programmable digital currency.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        {#each requirements as req}
          <div class="req-card group relative overflow-hidden rounded-2xl">
            <!-- Base glass morphism background -->
            <div class="absolute inset-0 bg-white/80 backdrop-blur-md border border-white/30 shadow-lg rounded-2xl"></div>

            <!-- Hover gradient overlay - properly contained -->
            <div class="absolute inset-0 bg-gradient-to-br {req.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>

            <!-- Hover border glow - properly contained -->
            <div class="absolute inset-0 rounded-2xl border border-transparent bg-gradient-to-br {req.borderColor} opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

            <!-- Content container -->
            <div class="relative z-10 p-8 transition-all duration-300 group-hover:scale-[1.02]">
              <!-- Icon container -->
              <div class="relative mb-6">
                <!-- Icon background with proper containment -->
                <div class="relative flex items-center justify-center w-12 h-12 rounded-xl bg-white/90 backdrop-blur-sm border border-white/40 shadow-md group-hover:shadow-lg group-hover:{req.glowColor} transition-all duration-300">
                  <svelte:component this={req.icon} class="w-6 h-6 {req.iconColor} transition-transform duration-300 group-hover:scale-110" />
                </div>
              </div>

              <!-- Title -->
              <h3 class="text-xl font-bold mb-4 text-gray-900 transition-colors duration-300">{req.title}</h3>

              <!-- Requirements list -->
              <ul class="space-y-3">
                {#each req.items as item}
                  <li class="flex items-start space-x-3">
                    <div class="flex-shrink-0 mt-0.5">
                      <CheckCircle2 size={16} class="text-green-500 transition-transform duration-300 group-hover:scale-110" />
                    </div>
                    {#if typeof item === 'string'}
                      <span class="text-gray-600 text-sm leading-relaxed transition-colors duration-300">{item}</span>
                    {:else}
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener"
                        class="text-sm leading-relaxed text-primary underline-offset-4 transition-colors duration-300 hover:text-primary-dark hover:underline"
                      >
                        {item.label}
                      </a>
                    {/if}
                  </li>
                {/each}
              </ul>
            </div>

            <!-- Subtle inner shadow for depth -->
            <div class="absolute inset-0 rounded-2xl shadow-inner opacity-0 group-hover:opacity-20 transition-opacity duration-300 pointer-events-none"></div>
          </div>
        {/each}
      </div>

      <!-- Additional info -->
      <div class="mt-16 text-center">
        <div class="inline-flex items-center space-x-2 bg-white/70 backdrop-blur-sm rounded-full px-6 py-3 border border-white/40 shadow-lg">
          <div class="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
          <span class="text-sm font-medium text-gray-700">Secure • Unstoppable • Decentralized</span>
        </div>
      </div>
    </div>
  </section>
</ViewportObserver>
