<script lang="ts">
  import { onMount } from 'svelte';
  import { Shield, Eye, Lock } from '@lucide/svelte';
  import gsap from 'gsap';

  onMount(() => {
    const tl = gsap.timeline();

    tl.from('.hero-content', {
      y: 30,
      opacity: 0,
      duration: 1,
      ease: 'power3.out'
    })
    .from('.trust-badge', {
      scale: 0,
      opacity: 0,
      duration: 0.6,
      stagger: 0.15,
      ease: 'back.out(1.7)'
    }, '-=0.5');
  });
</script>

<section class="relative pt-32 pb-20 bg-gradient-to-b from-blue-50 via-white to-white overflow-hidden">
  <div class="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="hero-content text-center">
      <h1 class="text-5xl md:text-6xl font-bold mb-6">
        Digital <span class="gradient-text">transparency</span>
      </h1>

      <p class="text-xl text-gray-600 max-w-3xl mx-auto mb-12">
        Money<span class="font-monetary">𐆖</span> tokens follow the Stable Token Class (STC) framework, with every STC1 token backed 1:1 by fiat reserves.
      </p>

      <!-- Trust badges -->
      <div class="flex flex-wrap justify-center gap-8">
        <div class="trust-badge flex items-center space-x-3 bg-white rounded-full
                    px-6 py-3 shadow-lg border border-gray-100">
          <Shield size={24} class="text-green-500" />
          <span class="font-semibold">Cryptographic protection</span>
        </div>
        <div class="trust-badge flex items-center space-x-3 bg-white rounded-full
                    px-6 py-3 shadow-lg border border-gray-100">
          <Eye size={24} class="text-blue-500" />
          <span class="font-semibold">On-chain</span>
        </div>
        <div class="trust-badge flex items-center space-x-3 bg-white rounded-full
                    px-6 py-3 shadow-lg border border-gray-100">
          <Lock size={24} class="text-purple-500" />
          <span class="font-semibold">Digitally signed reports</span>
        </div>
      </div>
    </div>
  </div>
</section>
