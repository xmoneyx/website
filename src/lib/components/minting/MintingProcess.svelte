<script lang="ts">
  import { FileCheck, Lock, Zap, CircleCheck } from '@lucide/svelte';
  import IntersectionObserver from 'svelte-intersection-observer/IntersectionObserver.svelte';
  import gsap from 'gsap';

  let element: HTMLElement;
  let intersecting: boolean;

  const steps = [
    {
      icon: FileCheck,
      title: 'ORIC',
      description: 'Register with a CSN provider and apply for an ORIC.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Lock,
      title: 'Coreclear',
      description: 'Connect your application to the Coreclear network to transfer funds through Nostro-Vostro accounts.',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Zap,
      title: 'Minting',
      description: 'Issue Money𐆖 digital tokens for your clients with the PayTo Alliance toolkit.',
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: CircleCheck,
      title: 'Transparency',
      description: 'A signed reserve statement is published each month.',
      color: 'from-green-500 to-emerald-500'
    }
  ];

  function symbolParts(text: string): string[] {
    return text.split('𐆖');
  }

  $: if (intersecting) {
    // Animate process cards
    gsap.from('.process-card', {
      y: 40,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      ease: 'power3.out'
    });

    // Animate connecting lines
    gsap.from('.connect-line', {
      scaleX: 0,
      transformOrigin: 'left',
      duration: 0.6,
      stagger: 0.3,
      delay: 0.5,
      ease: 'power2.out'
    });
  }
</script>

<IntersectionObserver {element} bind:intersecting>
  <section bind:this={element} class="py-20 bg-gray-50">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="text-4xl font-bold mb-4">Onboarding process</h2>
        <p class="text-xl text-gray-600 max-w-2xl mx-auto">
          A clear flow that illustrates straightforward onboarding.
        </p>
      </div>

      <div class="relative">
        <!-- Desktop: Horizontal layout -->
        <div class="hidden lg:grid grid-cols-4 gap-8">
          {#each steps as step, i}
            <div class="process-card relative">
              <!-- Card -->
              <div class="bg-white rounded-2xl p-6 shadow-lg border border-gray-100
                          hover:shadow-xl transition-all duration-300">
                <div class="w-14 h-14 rounded-xl bg-gradient-to-br {step.color}
                            flex items-center justify-center mb-4">
                  <svelte:component this={step.icon} size={28} class="text-white" />
                </div>

                <h3 class="text-xl font-bold mb-3">{step.title}</h3>
                <p class="text-gray-600 text-sm">
                  {#each symbolParts(step.description) as part, partIndex}
                    {part}{#if partIndex < symbolParts(step.description).length - 1}<span class="font-monetary">𐆖</span>{/if}
                  {/each}
                </p>
              </div>

              <!-- Connecting line (not on last item) -->
              {#if i < steps.length - 1}
                <div class="connect-line absolute top-1/2 left-full w-full h-0.5
                            bg-gradient-to-r from-gray-300 to-gray-300 z-0"></div>
              {/if}
            </div>
          {/each}
        </div>

        <!-- Mobile: Vertical layout -->
        <div class="lg:hidden space-y-6">
          {#each steps as step}
            <div class="process-card bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
              <div class="w-14 h-14 rounded-xl bg-gradient-to-br {step.color}
                          flex items-center justify-center mb-4">
                <svelte:component this={step.icon} size={28} class="text-white" />
              </div>

              <h3 class="text-xl font-bold mb-3">{step.title}</h3>
              <p class="text-gray-600">
                {#each symbolParts(step.description) as part, partIndex}
                  {part}{#if partIndex < symbolParts(step.description).length - 1}<span class="font-monetary">𐆖</span>{/if}
                {/each}
              </p>
            </div>
          {/each}
        </div>
      </div>
    </div>
  </section>
</IntersectionObserver>
