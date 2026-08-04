<script lang="ts">
  import { onMount } from 'svelte';
  import { Shield, ArrowRight } from '@lucide/svelte';
  import gsap from 'gsap';

  onMount(() => {
    // Animate hero elements
    const tl = gsap.timeline();

    tl.from('.minting-title', {
      y: 30,
      opacity: 0,
      duration: 1,
      ease: 'power3.out'
    })
    .from('.minting-subtitle', {
      y: 20,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out'
    }, '-=0.5')
    .from('.hero-graphic', {
      scale: 0.8,
      opacity: 0,
      duration: 1,
      ease: 'back.out(1.2)'
    }, '-=0.3');

    // Floating animation
    gsap.to('.float-coin', {
      y: -15,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut'
    });
  });
</script>

<section class="relative min-h-[60vh] flex items-center pt-32 pb-20 overflow-hidden
                bg-gradient-to-b from-purple-50 via-white to-white">
  <!-- Background decoration -->
  <div class="absolute inset-0">
    <div class="absolute top-20 left-10 w-64 h-64 bg-purple-200 rounded-full
                mix-blend-multiply filter blur-3xl opacity-20"></div>
    <div class="absolute bottom-10 right-10 w-64 h-64 bg-cyan-200 rounded-full
                mix-blend-multiply filter blur-3xl opacity-20"></div>
  </div>

  <div class="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      <!-- Left: Content -->
      <div>
        <h1 class="minting-title text-5xl md:text-6xl font-bold mb-6">
          <span class="gradient-text">Minting</span>
        </h1>

        <p class="minting-subtitle text-xl text-gray-600 mb-8 leading-relaxed">
          Mint Money<span class="font-family font-monetary">𐆖</span> currencies under the Stable Token Class (STC) framework.
        </p>

        <div class="flex items-center space-x-2 text-lg font-medium text-primary mb-8">
          <Shield size={24} />
          <span>Classified as STC1, STC2, or STC3</span>
        </div>

        <a href="#become-minter"
           class="btn-primary inline-flex items-center space-x-2 group">
          <span>Become a Minter Entity</span>
          <ArrowRight size={20} class="transition-transform group-hover:translate-x-1" />
        </a>
      </div>

      <!-- Right: Graphic -->
      <div class="hero-graphic flex justify-center lg:justify-end">
        <div class="relative">
          <!-- Central coin -->
          <div class="float-coin bg-indigo-500 w-48 h-48 bg-gradient-to-br from-primary to-primary-dark rounded-full flex items-center justify-center shadow-2xl">
            <span class="text-8xl text-white font-bold font-monetary">𐆖</span>
          </div>

          <!-- Orbiting currency symbols -->
          <div class="absolute -top-4 -right-4 w-16 h-16 bg-green-400 rounded-full
                      flex items-center justify-center shadow-lg animate-pulse">
            <span class="text-3xl text-white font-bold font-zephirum">&#xE501;</span>
          </div>
          <div class="absolute -bottom-4 -left-4 w-16 h-16 bg-blue-400 rounded-full
                      flex items-center justify-center shadow-lg animate-pulse animation-delay-400">
            <span class="text-3xl text-white font-bold font-zephirum">&#xE502;</span>
          </div>
          <div class="absolute top-1/2 -left-8 transform -translate-y-1/2 w-16 h-16 bg-red-400 rounded-full
                      flex items-center justify-center shadow-lg animate-pulse animation-delay-200">
            <span class="text-3xl text-white font-bold font-zephirum">&#xE503;</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
