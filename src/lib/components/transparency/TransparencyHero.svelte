<script lang="ts">
  import { onMount } from 'svelte';
  import { Shield, Eye, Lock } from 'lucide-svelte';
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
  <!-- Background pattern -->
  <div class="absolute inset-0 opacity-10">
    <div class="absolute inset-0" 
         style='background-image: url("data:image/svg+xml,%3Csvg width=&quot;60&quot; height=&quot;60&quot; viewBox=&quot;0 0 60 60&quot; xmlns=&quot;http://www.w3.org/2000/svg&quot;%3E%3Cg fill=&quot;none&quot; fill-rule=&quot;evenodd&quot;%3E%3Cg fill=&quot;%23635BFF&quot; fill-opacity=&quot;0.1&quot;%3E%3Cpath d=&quot;M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z&quot;/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");'>
    </div>
  </div>
  
  <div class="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="hero-content text-center">
      <h1 class="text-5xl md:text-6xl font-bold mb-6">
        Digital <span class="gradient-text">Transparency</span>
      </h1>
      
      <p class="text-xl text-gray-600 max-w-3xl mx-auto mb-12">
        Every Money𐆖 token is backed 1:1 with real assets. View our reserves in real-time, 
        verify our audits, and trust in cryptographic proof.
      </p>
      
      <!-- Trust badges -->
      <div class="flex flex-wrap justify-center gap-8">
        <div class="trust-badge flex items-center space-x-3 bg-white rounded-full 
                    px-6 py-3 shadow-lg border border-gray-100">
          <Shield size={24} class="text-green-500" />
          <span class="font-semibold">100% Backed</span>
        </div>
        <div class="trust-badge flex items-center space-x-3 bg-white rounded-full 
                    px-6 py-3 shadow-lg border border-gray-100">
          <Eye size={24} class="text-blue-500" />
          <span class="font-semibold">Real-time Visibility</span>
        </div>
        <div class="trust-badge flex items-center space-x-3 bg-white rounded-full 
                    px-6 py-3 shadow-lg border border-gray-100">
          <Lock size={24} class="text-purple-500" />
          <span class="font-semibold">Cryptographic Proof</span>
        </div>
      </div>
    </div>
  </div>
</section>