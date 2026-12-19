<script lang="ts">
  import { Coins, Mail } from '@lucide/svelte';
  import ViewportObserver from '../ViewportObserver.svelte';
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

<ViewportObserver {element} bind:intersecting>
  <section bind:this={element} id="become-minter" class="py-18">
    <div class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
      <div class="cta-content bg-indigo-500 rounded-3xl
                  shadow-2xl p-12 text-center text-white">
        <h2 class="text-4xl font-bold mb-4">Become a Minter</h2>
        <p class="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
          Use a partner platform or mint Money<span class="font-monetary">𐆖</span> on demand.
        </p>

        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="mailto:minting@moneyx.forex"
             class="bg-white/20 backdrop-blur text-white border-2 border-white/30
                    px-8 py-4 rounded-lg font-semibold inline-flex items-center
                    justify-center space-x-2 hover:bg-white/30 transition-all duration-300 !text-white !no-underline">
            <Mail size={20} />
            <span>Apply Now</span>
          </a>
          <a href="https://coreport.net/"
             target="_blank"
             rel="noopener noreferrer"
             class="bg-white/20 backdrop-blur text-white border-2 border-white/30
                    px-8 py-4 rounded-lg font-semibold inline-flex items-center
                    justify-center space-x-2 hover:bg-white/30 transition-all duration-300 !text-white !no-underline">
            <Coins size={20} />
            <span>Use CorePort</span>
          </a>
        </div>

        <p class="mt-8 text-sm opacity-75">
          Questions? Contact us at <a href="mailto:minting@moneyx.forex" class="underline hover:no-underline !text-white">
            minting@moneyx.forex
          </a>
        </p>
      </div>
    </div>
  </section>
</ViewportObserver>
