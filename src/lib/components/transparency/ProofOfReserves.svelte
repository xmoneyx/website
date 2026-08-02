<script lang="ts">
  import { Blend, ShieldEllipsis, Coins, ScanText } from '@lucide/svelte';

  const proofSteps = [
    {
      icon: Blend,
      title: 'Connection',
      description: 'Connect to the Core Settlement Network or ORIC providers.'
    },
    {
      icon: ShieldEllipsis,
      title: 'Clearing',
      description: 'Coreclear Vostro dispenses Money𐆖.'
    },
    {
      icon: Coins,
      title: 'Mint',
      description: 'The digital 𐆖 currency is transferred to the ORIC provider.'
    },
    {
      icon: ScanText,
      title: 'Public verification',
      description: 'Signed reserve reports can be independently verified.'
    }
  ];
</script>

<section class="py-20 bg-white">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="max-w-3xl mx-auto text-center mb-12">
      <h2 class="text-3xl font-bold mb-4">Proof of reserves</h2>
      <p class="text-xl text-gray-600">
        Money<span class="font-monetary">𐆖</span> transparency flow.
      </p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {#each proofSteps as step, i}
        <div class="relative">
          <div class="bg-gray-50 rounded-2xl p-6 h-full hover:shadow-lg
                      transition-all duration-300 border border-gray-100">
            <div class="w-12 h-12 rounded-lg bg-primary-gradient
                        flex items-center justify-center mb-4">
              <svelte:component this={step.icon} size={24} class="text-white" />
            </div>

            <h3 class="text-lg font-bold mb-2">{step.title}</h3>
            <p class="text-gray-600 text-sm">
              {#each step.description.split('𐆖') as part, partIndex}
                {part}{#if partIndex < step.description.split('𐆖').length - 1}<span class="font-monetary">𐆖</span>{/if}
              {/each}
            </p>
          </div>

          {#if i < proofSteps.length - 1}
            <div class="hidden lg:block absolute top-1/2 left-full w-full h-0.5
                        bg-gray-300 -translate-y-1/2 z-0"
                 style="width: calc(100% - 1.5rem);">
              <div class="absolute right-0 top-1/2 w-2 h-2 bg-gray-300 rounded-full -translate-y-1/2"></div>
            </div>
          {/if}
        </div>
      {/each}
    </div>
  </div>
</section>
