<script lang="ts">
  import { onMount } from 'svelte';
  import gsap from 'gsap';
  import { ScrollTrigger } from 'gsap/ScrollTrigger';
  import IntersectionObserver from 'svelte-intersection-observer/IntersectionObserver.svelte';
  
  let element: HTMLElement;
  let intersecting: boolean;
  
  const stats = [
    { 
      value: '$2.1B+', 
      label: 'Total Value Locked', 
      description: 'Secured in smart contracts',
      color: 'from-blue-500/10 to-blue-600/10',
      borderColor: 'from-blue-500/30 to-blue-600/30',
      glowColor: 'shadow-blue-500/20'
    },
    { 
      value: '99.9%', 
      label: 'Uptime', 
      description: 'Network reliability',
      color: 'from-green-500/10 to-green-600/10',
      borderColor: 'from-green-500/30 to-green-600/30',
      glowColor: 'shadow-green-500/20'
    },
    { 
      value: '<1s', 
      label: 'Transaction Speed', 
      description: 'Average confirmation time',
      color: 'from-yellow-500/10 to-yellow-600/10',
      borderColor: 'from-yellow-500/30 to-yellow-600/30',
      glowColor: 'shadow-yellow-500/20'
    },
    { 
      value: '150K+', 
      label: 'Active Users', 
      description: 'Growing community',
      color: 'from-purple-500/10 to-purple-600/10',
      borderColor: 'from-purple-500/30 to-purple-600/30',
      glowColor: 'shadow-purple-500/20'
    }
  ];
  
  onMount(() => {
    gsap.registerPlugin(ScrollTrigger);
  });
  
  $: if (intersecting) {
    gsap.from('.stat-item', {
      y: 30,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power3.out'
    });
  }
</script>

<IntersectionObserver {element} bind:intersecting>
  <section bind:this={element} class="py-20 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
    <!-- Background elements for depth -->
    <div class="absolute inset-0">
      <div class="absolute top-20 left-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-15 animate-pulse"></div>
      <div class="absolute bottom-20 right-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-15 animate-pulse" style="animation-delay: 2s;"></div>
      <div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-200 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse" style="animation-delay: 1s;"></div>
    </div>
    
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div class="text-center mb-16">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Trusted by the Community
        </h2>
        <p class="text-xl text-gray-600 max-w-2xl mx-auto">
          Real numbers that showcase the strength and reliability of the Money𐆖 ecosystem.
        </p>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {#each stats as stat, index}
          <div class="stat-item group relative overflow-hidden rounded-2xl">
            <!-- Base glass morphism background -->
            <div class="absolute inset-0 bg-white/80 backdrop-blur-md border border-white/30 shadow-lg rounded-2xl"></div>
            
            <!-- Hover gradient overlay - properly contained -->
            <div class="absolute inset-0 bg-gradient-to-br {stat.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
            
            <!-- Hover border glow - properly contained -->
            <div class="absolute inset-0 rounded-2xl border border-transparent bg-gradient-to-br {stat.borderColor} opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            
            <!-- Content container -->
            <div class="relative z-10 text-center p-8 transition-all duration-300 group-hover:scale-[1.02]">
              <!-- Main value with enhanced styling -->
              <div class="text-4xl md:text-5xl font-bold gradient-text mb-3 group-hover:scale-110 transition-transform duration-300">
                {stat.value}
              </div>
              
              <!-- Label -->
              <div class="text-lg font-semibold text-gray-900 mb-2 transition-colors duration-300">
                {stat.label}
              </div>
              
              <!-- Description -->
              <div class="text-gray-600 text-sm leading-relaxed transition-colors duration-300">
                {stat.description}
              </div>
              
              <!-- Subtle glow effect on hover -->
              <div class="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
            </div>
            
            <!-- Subtle inner shadow for depth -->
            <div class="absolute inset-0 rounded-2xl shadow-inner opacity-0 group-hover:opacity-20 transition-opacity duration-300 pointer-events-none"></div>
          </div>
        {/each}
      </div>
      
      <!-- Additional transparency info -->
      <div class="mt-16 text-center">
        <div class="inline-flex items-center space-x-2 bg-white/70 backdrop-blur-sm rounded-full px-6 py-3 border border-white/40 shadow-lg">
          <div class="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span class="text-sm font-medium text-gray-700">Live data • Updated in real-time • Fully transparent</span>
        </div>
      </div>
    </div>
  </section>
</IntersectionObserver>