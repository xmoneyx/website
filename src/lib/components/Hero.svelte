<script lang="ts">
  import { onMount } from 'svelte';
  import { ArrowRight } from '@lucide/svelte';
  import gsap from 'gsap';

  let heroRef: HTMLElement;

  onMount(() => {
    gsap.to('.float-1', {
      y: -20,
      duration: 4,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut'
    });
  });
</script>

<section bind:this={heroRef} class="relative min-h-screen flex items-center overflow-hidden pt-16 bg-gradient-to-b from-gray-50 to-white">
  <div class="absolute inset-0 overflow-hidden">
    <div class="absolute top-20 -left-40 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 float-1"></div>
    <div class="absolute -top-40 -right-40 w-96 h-96 bg-cyan-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
  </div>

  <div class="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
    <div class="text-center">
      <h1 class="text-5xl md:text-7xl font-bold mb-6">
        <span class="gradient-text">Money<span class="font-monetary">𐆖</span></span>
      </h1>

      <p class="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
        Stable, decentralized, and programmable STA1 Token.<br />Built for speed, security, and seamless PayTo executions.
      </p>

      <div class="relative mx-auto mb-12 h-56 w-64 sm:h-64 sm:w-72" aria-label="Money currency intersection">
        <div class="absolute left-1/2 top-0 h-40 w-40 -translate-x-1/2 rounded-full bg-red-500/70 mix-blend-multiply shadow-2xl shadow-red-500/20 sm:h-44 sm:w-44"></div>
        <div class="absolute bottom-0 left-4 h-40 w-40 rounded-full bg-green-500/70 mix-blend-multiply shadow-2xl shadow-green-500/20 sm:left-5 sm:h-44 sm:w-44"></div>
        <div class="absolute bottom-0 right-4 h-40 w-40 rounded-full bg-blue-500/70 mix-blend-multiply shadow-2xl shadow-blue-500/20 sm:right-5 sm:h-44 sm:w-44"></div>
        <div class="absolute left-1/2 top-11 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center text-4xl text-white drop-shadow-md sm:top-12 sm:text-5xl" aria-hidden="true">
          <span class="font-zephirum">&#xE503;</span>
        </div>
        <div class="absolute bottom-14 left-14 flex h-14 w-14 -translate-x-1/2 translate-y-1/2 items-center justify-center text-4xl text-white drop-shadow-md sm:bottom-16 sm:left-16 sm:text-5xl" aria-hidden="true">
          <span class="font-zephirum">&#xE501;</span>
        </div>
        <div class="absolute bottom-14 right-14 flex h-14 w-14 translate-x-1/2 translate-y-1/2 items-center justify-center text-4xl text-white drop-shadow-md sm:bottom-16 sm:right-16 sm:text-5xl" aria-hidden="true">
          <span class="font-zephirum">&#xE502;</span>
        </div>
        <div class="absolute left-1/2 top-[52%] flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center text-4xl font-bold text-white drop-shadow-lg sm:h-16 sm:w-16 sm:text-5xl">
          <span class="font-monetary">𐆖</span>
        </div>
      </div>

      <div class="flex flex-col sm:flex-row gap-4 justify-center">
        <a href="#features" class="btn-primary inline-flex items-center justify-center space-x-2 group shadow-lg">
          <span>Discover <span class="font-monetary">𐆖</span> in Your Money</span>
          <ArrowRight size={20} class="transition-transform group-hover:translate-x-1" />
        </a>
      </div>
    </div>
  </div>
</section>
