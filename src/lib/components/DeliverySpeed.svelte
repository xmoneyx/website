<script lang="ts">
  import gsap from 'gsap';
  import { Wifi, Radio, Network } from '@lucide/svelte';
  import ViewportObserver from './ViewportObserver.svelte';

  let element: HTMLElement;
  let intersecting: boolean;

  const deliveryMethods = [
    {
      title: 'Via 0G Network',
      icon: Network,
      times: ['3s', '7s', '42s'],
      positions: ['7.1%', '30%', '100%'], // 3s slightly right, 7s in middle, 42s at end
      labels: ['Broadcast', 'Confirm', 'Verify'],
      description: `From 0G streaming to full verification, with
        <a href="https://payto.onl/solutions/txms?utm_source=moneyx.forex" target="_blank" rel="noopener">TxMS</a>
        and
        <a href="https://payto.onl/solutions/voicetx?utm_source=moneyx.forex" target="_blank" rel="noopener">VoiceTx</a>
        available.`,
      color: 'from-orange-500 to-red-500'
    },
    {
      title: 'Via Internet',
      icon: Wifi,
      times: ['0s', '7s', '42s'],
      positions: ['0%', '30%', '100%'], // 0s at start, 7s in middle, 42s at end
      labels: ['Broadcast', 'Confirm', 'Verify'],
      description: 'From instant broadcast to full verification.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Via Luna° Mesh',
      icon: Radio,
      times: ['3s', '7s', '42s'],
      positions: ['7.1%', '30%', '100%'], // 3s slightly right, 7s in middle, 42s at end
      labels: ['Time on Air', 'Confirm', 'Verify'],
      description: 'From Time on Air to full verification.',
      color: 'from-purple-500 to-pink-500'
    }
  ];

  // Updated colors: yellow, blue, green
  const dotColors = ['bg-yellow-500', 'bg-blue-500', 'bg-green-500'];

  $: if (intersecting) {
    // Animate cards with a slight delay to ensure visibility
    gsap.fromTo('.delivery-card',
      {
        y: 40,
        opacity: 0
      },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
        delay: 0.1
      }
    );

    // Animate timeline dots
    gsap.fromTo('.timeline-dot',
      {
        scale: 0,
        opacity: 0
      },
      {
        scale: 1,
        opacity: 1,
        duration: 0.5,
        stagger: 0.1,
        delay: 0.6,
        ease: 'back.out(1.7)'
      }
    );

    // Animate progress bars
    gsap.fromTo('.progress-bar',
      {
        scaleX: 0,
        transformOrigin: 'left'
      },
      {
        scaleX: 1,
        duration: 1.5,
        stagger: 0.3,
        delay: 0.9,
        ease: 'power2.out'
      }
    );
  }
</script>

<ViewportObserver {element} bind:intersecting>
  <section bind:this={element} class="py-20 bg-white">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="text-4xl font-bold mb-4">
          How Fast Do We Deliver <span class="gradient-text font-monetary">𐆖</span>?
        </h2>

        <p class="text-xl text-gray-600 max-w-2xl mx-auto">
          Lightning-fast transactions across any network.
        </p>
      </div>

      <div class="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {#each deliveryMethods as method}
          <div class="delivery-card bg-gray-50 rounded-2xl shadow-lg border border-gray-100
                      hover:shadow-xl transition-all duration-300 group h-full m-4">
            <!-- Content with proper margins -->
            <div class="p-8">
              <!-- Icon -->
              <div class="w-14 h-14 rounded-xl bg-gradient-to-br {method.color}
                          flex items-center justify-center mb-6
                          group-hover:scale-110 transition-transform duration-300">
                <svelte:component this={method.icon} size={28} class="text-white" />
              </div>

              <!-- Title with consistent height -->
              <div class="mb-6 h-16 flex flex-col justify-start">
                <h3 class="text-xl font-bold text-gray-900 leading-tight">{method.title}</h3>
              </div>

              <!-- Timeline with consistent height and padding -->
              <div class="relative mb-8 mx-4" style="min-height: 120px;">
                <!-- Progress bar background - positioned at exact center -->
                <div class="absolute left-0 right-0 h-1 bg-gray-200 rounded-full" style="top: 30px;"></div>

                <!-- Animated progress bar - positioned at exact center -->
                <div class="progress-bar absolute left-0 right-0 h-1 bg-gradient-to-r {method.color}
                            rounded-full origin-left" style="top: 30px;"></div>

                <!-- Time points with custom positioning and dots centered ON the line -->
                <div class="relative" style="height: 100px;">
                  {#each method.times as time, j}
                    <div class="absolute flex flex-col items-center"
                         style="left: {method.positions[j]}; transform: translateX(-50%); top: 0;">
                      <!-- Dot positioned so its CENTER aligns perfectly with the timeline line -->
                      <div class="timeline-dot w-8 h-8 bg-white border-2 border-gray-300
                                  rounded-full flex items-center justify-center shadow-sm
                                  group-hover:border-primary transition-colors duration-300 z-10"
                           style="margin-top: 16px;">
                        <div class="w-3 h-3 {dotColors[j]} rounded-full transition-colors duration-300"></div>
                      </div>
                      <!-- Labels positioned below the dots -->
                      <div class="hidden sm:block mt-6 text-center" style="max-width: 80px;">
                        <div class="text-sm font-bold text-gray-900 whitespace-nowrap">{time}</div>
                        <div class="text-xs text-gray-500 mt-1 leading-tight break-words">{method.labels[j]}</div>
                      </div>
                    </div>
                  {/each}
                </div>
              </div>

              <!-- Description with consistent height and proper margins -->
              <div class="min-h-12 mx-2">
                <p class="text-gray-600 leading-relaxed text-sm">{@html method.description}</p>
              </div>
            </div>
          </div>
        {/each}
      </div>
    </div>
  </section>
</ViewportObserver>
