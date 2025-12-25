<script lang="ts">
  import gsap from 'gsap';
  import IntersectionObserver from 'svelte-intersection-observer';

  let element: HTMLElement;
  let intersecting: boolean;

  $: if (intersecting) {
    gsap.from('.denarius-symbol', {
      scale: 0,
      rotation: 180,
      opacity: 0,
      duration: 1.5,
      ease: 'back.out(1.7)'
    });

    gsap.from('.text-content', {
      y: 30,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      delay: 0.5,
      ease: 'power3.out'
    });
  }
</script>

<IntersectionObserver {element} bind:intersecting>
  <section bind:this={element} class="py-20 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div class="flex justify-center lg:justify-end">
          <div class="relative">
            <div class="absolute inset-0 flex items-center justify-center">
              <div class="w-64 h-64 bg-purple-200 rounded-full blur-3xl opacity-50"></div>
            </div>
            <div class="absolute inset-0 flex items-center justify-center">
              <div class="w-48 h-48 bg-cyan-200 rounded-full blur-2xl opacity-50"></div>
            </div>

            <div class="denarius-symbol relative z-10 w-48 h-48 rounded-full flex items-center justify-center shadow-2xl" style="background-color: #544ef7;">
              <span class="text-8xl text-white font-bold font-monetary">𐆖</span>
            </div>
          </div>
        </div>

        <div class="text-content">
          <h2 class="text-4xl font-bold mb-6">
            Why <span class="gradient-text font-monetary">𐆖</span>?
          </h2>

          <p class="text-lg text-gray-600 leading-relaxed">
            The symbol <span class="font-monetary">𐆖</span> originates from the ancient Roman denarius, one of the earliest widely used silver coins in the Roman Republic. The denarius symbolized trust, stability, and state-backed value - qualities that Money<span class="font-monetary">𐆖</span> brings into the digital era. By adopting <span class="font-monetary">𐆖</span>, we honor a timeless standard of sound money while reimagining it as a modern, decentralized, and programmable stable token.
          </p>
        </div>
      </div>
    </div>
  </section>
</IntersectionObserver>
