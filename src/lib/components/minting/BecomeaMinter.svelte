<script lang="ts">
  import { ArrowRight, Mail, MessageSquare } from 'lucide-svelte';
  import IntersectionObserver from 'svelte-intersection-observer/IntersectionObserver.svelte';
  import gsap from 'gsap';
  
  let element: HTMLElement;
  let intersecting: boolean;
  
  $: if (intersecting) {
    gsap.from('.cta-content', {
      scale: 0.95,
      opacity: 0,
      duration: 1,
      ease: 'power3.out'
    });
  }
</script>

<IntersectionObserver {element} bind:intersecting>
  <section bind:this={element} id="become-minter" class="py-20 bg-gradient-to-br from-purple-50 via-white to-cyan-50">
    <div class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
      <div class="cta-content bg-gradient-to-br from-primary to-primary-dark rounded-3xl 
                  shadow-2xl p-12 text-center text-white">
        <h2 class="text-4xl font-bold mb-4">Ready to Start Minting?</h2>
        <p class="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
          Join our network of trusted minters and help expand the Money𐆖 ecosystem
        </p>
        
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="/contact" 
             class="bg-white text-primary px-8 py-4 rounded-lg font-semibold 
                    inline-flex items-center justify-center space-x-2 group
                    hover:bg-gray-100 transition-all duration-300">
            <Mail size={20} />
            <span>Apply Now</span>
            <ArrowRight size={20} class="transition-transform group-hover:translate-x-1" />
          </a>
          
          <a href="/docs/minting" 
             class="bg-white/20 backdrop-blur text-white border-2 border-white/30 
                    px-8 py-4 rounded-lg font-semibold inline-flex items-center 
                    justify-center space-x-2 hover:bg-white/30 transition-all duration-300">
            <MessageSquare size={20} />
            <span>Learn More</span>
          </a>
        </div>
        
        <p class="mt-8 text-sm opacity-75">
          Questions? Contact us at <a href="mailto:minting@moneyx.com" 
                                       class="underline hover:no-underline">
            minting@moneyx.com
          </a>
        </p>
      </div>
    </div>
  </section>
</IntersectionObserver>