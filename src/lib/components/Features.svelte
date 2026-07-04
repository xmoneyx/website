<script lang="ts">
  import { onMount } from 'svelte';
  import gsap from 'gsap';
  import { ScrollTrigger } from 'gsap/ScrollTrigger';
  import IntersectionObserver from 'svelte-intersection-observer/IntersectionObserver.svelte';
  import { Shield, Zap, Code, Globe, Lock, GitCompareArrows } from '@lucide/svelte';

  let element: HTMLElement;
  let intersecting: boolean;

  const features = [
    {
      icon: Shield,
      title: 'Decentralized Security',
      description: '',
      color: 'text-blue-600',
      bgColor: 'from-blue-500/10 to-blue-600/10',
      borderColor: 'from-blue-500/30 to-blue-600/30',
      glowColor: 'shadow-blue-500/20'
    },
    {
      icon: Zap,
      title: 'Unstoppable',
      description: '',
      color: 'text-yellow-600',
      bgColor: 'from-yellow-500/10 to-yellow-600/10',
      borderColor: 'from-yellow-500/30 to-yellow-600/30',
      glowColor: 'shadow-yellow-500/20'
    },
    {
      icon: Code,
      title: 'Programmable Tokens',
      description: 'Create and automate smart money flows with tokens designed for logic, rules, and seamless integration.',
      color: 'text-purple-600',
      bgColor: 'from-purple-500/10 to-purple-600/10',
      borderColor: 'from-purple-500/30 to-purple-600/30',
      glowColor: 'shadow-purple-500/20'
    },
    {
      icon: Globe,
      title: 'Global reach',
      description: '',
      color: 'text-green-600',
      bgColor: 'from-green-500/10 to-green-600/10',
      borderColor: 'from-green-500/30 to-green-600/30',
      glowColor: 'shadow-green-500/20'
    },
    {
      icon: Lock,
      title: 'Privacy First',
      description: '',
      color: 'text-red-600',
      bgColor: 'from-red-500/10 to-red-600/10',
      borderColor: 'from-red-500/30 to-red-600/30',
      glowColor: 'shadow-red-500/20'
    },
    {
      icon: GitCompareArrows,
      title: 'For everyone',
      description: '',
      color: 'text-indigo-600',
      bgColor: 'from-indigo-500/10 to-indigo-600/10',
      borderColor: 'from-indigo-500/30 to-indigo-600/30',
      glowColor: 'shadow-indigo-500/20'
    }
  ];

  onMount(() => {
    gsap.registerPlugin(ScrollTrigger);
  });

  $: if (intersecting) {
    gsap.from('.feature-card', {
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: 'power3.out'
    });
  }
</script>

<IntersectionObserver {element} bind:intersecting>
  <section id="features" bind:this={element} class="py-20 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
    <div class="absolute inset-0">
      <div class="absolute top-32 left-20 w-64 h-64 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-15 animate-pulse"></div>
      <div class="absolute bottom-32 right-20 w-64 h-64 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-15 animate-pulse" style="animation-delay: 3s;"></div>
      <div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-200 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse" style="animation-delay: 1.5s;"></div>
    </div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div class="text-center mb-16">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Choose Money<span class="font-monetary">𐆖</span>?</h2>
        <p class="text-xl text-gray-600 max-w-3xl mx-auto">Money<span class="font-monetary">𐆖</span> is decentralized, unstoppable, programmable, and globally available 24/7/365.</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {#each features as feature, index}
          <div class="feature-card group relative overflow-hidden rounded-2xl">
            <div class="absolute inset-0 bg-white/80 backdrop-blur-md border border-white/30 shadow-lg rounded-2xl"></div>
            <div class="absolute inset-0 bg-gradient-to-br {feature.bgColor} opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
            <div class="absolute inset-0 rounded-2xl border border-transparent bg-gradient-to-br {feature.borderColor} opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

            <div class="relative z-10 p-8 transition-all duration-300 group-hover:scale-[1.02]">
              <div class="relative mb-6">
                <div class="relative flex items-center justify-center w-12 h-12 rounded-xl bg-white/90 backdrop-blur-sm border border-white/40 shadow-md group-hover:shadow-lg group-hover:{feature.glowColor} transition-all duration-300">
                  <svelte:component this={feature.icon} class="w-6 h-6 {feature.color} transition-transform duration-300 group-hover:scale-110" />
                </div>
              </div>

              <h3 class="text-xl font-semibold text-gray-900 mb-3 transition-colors duration-300">{feature.title}</h3>
              <p class="text-gray-600 leading-relaxed transition-colors duration-300">
                {#if feature.title === 'Decentralized Security'}
                  Money<span class="font-monetary">𐆖</span> uses the Core Settlement Network, which communicates directly with financial providers to ensure your funds are processed and can move between digital and fiat rails.
                {:else if feature.title === 'Unstoppable'}
                  Built on decentralized infrastructure, Money<span class="font-monetary">𐆖</span> operates 24/7/365 with no central control or downtime anywhere.
                {:else if feature.title === 'Global reach'}
                  Send and receive Money<span class="font-monetary">𐆖</span> through the PayTo Alliance toolkit with online or offline connectivity. ORIC addresses connect financial providers through a unique settlement ID.
                {:else if feature.title === 'Privacy First'}
                  Money<span class="font-monetary">𐆖</span> respects your sovereignty. No surveillance by default - each financial provider can work with your Core ID as your identification point and wallet for exchanging funds. Extendable with KYC and KYB if needed.
                {:else if feature.title === 'For everyone'}
                  Open to all, everywhere - from urban centers to remote regions. Money<span class="font-monetary">𐆖</span> ensures access without borders or barriers through the PayTo Alliance toolkit.
                {:else}
                  {feature.description}
                {/if}
              </p>
            </div>

            <div class="absolute inset-0 rounded-2xl shadow-inner opacity-0 group-hover:opacity-20 transition-opacity duration-300 pointer-events-none"></div>
          </div>
        {/each}
      </div>

      <div class="mt-16 text-center">
        <div class="inline-flex items-center space-x-2 bg-white/70 backdrop-blur-sm rounded-full px-6 py-3 border border-white/40 shadow-lg">
          <div class="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
          <span class="text-sm font-medium text-gray-700">Powered by Blockchain Technology • Decentralized</span>
        </div>
      </div>
    </div>
  </section>
</IntersectionObserver>
