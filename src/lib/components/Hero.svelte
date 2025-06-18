<script lang="ts">
  import { onMount } from 'svelte';
  import { ArrowRight } from 'lucide-svelte';
  import gsap from 'gsap';
  
  let heroRef: HTMLElement;
  let circulation = 250000;
  let backed = 250000;
  
  onMount(() => {
    // Simple number animation without hiding content
    gsap.to({ val: 0 }, {
      val: 250000,
      duration: 2,
      ease: 'power2.out',
      onUpdate: function() {
        circulation = Math.floor(this.targets()[0].val);
        backed = Math.floor(this.targets()[0].val);
      }
    });
    
    // Floating animation for background elements
    gsap.to('.float-1', {
      y: -20,
      duration: 4,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut'
    });
  });
  
  function formatNumber(num: number) {
    return num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
</script>

<section bind:this={heroRef} class="relative min-h-screen flex items-center 
                                     overflow-hidden pt-16 bg-gradient-to-b from-gray-50 to-white">
  <!-- Background gradient mesh -->
  <div class="absolute inset-0 overflow-hidden">
    <div class="absolute top-20 -left-40 w-96 h-96 bg-purple-200 rounded-full 
                mix-blend-multiply filter blur-3xl opacity-30 float-1"></div>
    <div class="absolute -top-40 -right-40 w-96 h-96 bg-cyan-200 rounded-full 
                mix-blend-multiply filter blur-3xl opacity-30"></div>
  </div>
  
  <div class="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
    <div class="text-center">
      <h1 class="text-5xl md:text-7xl font-bold mb-6">
        <span class="gradient-text">Money𐆖</span>
      </h1>
      
      <p class="text-xl md:text-2xl text-gray-600 mb-12 
                max-w-3xl mx-auto leading-relaxed">
        Stable, decentralized, and programmable — built for speed, security, 
        and seamless PayTo executions.
      </p>
      
      <!-- Stats Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto mb-12">
        <div class="bg-white rounded-2xl shadow-lg border border-gray-100 
                    p-8 hover:shadow-xl transition-all duration-300">
          <div class="text-center">
            <p class="text-sm text-gray-500 mb-2">
              Total circulation
            </p>
            <p class="text-3xl font-bold text-gray-900">
              $𐆖 {formatNumber(circulation)}
            </p>
          </div>
        </div>
        
        <div class="bg-white rounded-2xl shadow-lg border border-gray-100 
                    p-8 hover:shadow-xl transition-all duration-300">
          <div class="text-center">
            <p class="text-sm text-gray-500 mb-2">
              Backed funds (Digital, Fiat)
            </p>
            <p class="text-3xl font-bold text-gray-900">
              $ {formatNumber(backed)}
            </p>
          </div>
        </div>
      </div>
      
      <!-- CTA -->
      <div class="flex flex-col sm:flex-row gap-4 justify-center">
        <a href="#discover" 
           class="btn-primary inline-flex items-center justify-center space-x-2 
                  group shadow-lg">
          <span>Discover 𐆖 in Your Money</span>
          <ArrowRight size={20} 
                      class="transition-transform group-hover:translate-x-1" />
        </a>
      </div>
    </div>
  </div>
</section>