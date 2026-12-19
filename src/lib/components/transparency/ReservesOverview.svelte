<script lang="ts">
  import { Currency, Cone } from '@lucide/svelte';
  import ViewportObserver from '../ViewportObserver.svelte';
  import gsap from 'gsap';
  import { activeCurrencies } from '#lib/data/currencies.ts';

  let element: HTMLElement;
  let intersecting: boolean;
  const activeCurrencyCount = activeCurrencies.filter((currency) => !currency.isOnboarding).length;
  const stcCounts = activeCurrencies
    .filter((currency) => !currency.isOnboarding && currency.stc !== undefined)
    .reduce<Record<number, number>>((counts, currency) => {
      const stc = currency.stc as number;
      counts[stc] = (counts[stc] ?? 0) + 1;
      return counts;
    }, {});
  const stcSummary = Object.entries(stcCounts)
    .sort(([a], [b]) => Number(a) - Number(b))
    .map(([stc, count]) => `${count}×STC${stc}`)
    .join(' · ');

  const stats = [
    {
      label: 'Stable Token Class',
      value: stcSummary,
      prefix: '',
      suffix: '',
      icon: Cone,
      color: 'from-green-500 to-emerald-500',
      hasAnimation: false
    },
    {
      label: 'Active currencies',
      value: activeCurrencyCount,
      prefix: '',
      suffix: '',
      icon: Currency,
      color: 'from-purple-500 to-pink-500',
      hasAnimation: true
    }
  ];

  $: if (intersecting) {
    // Animate cards
    gsap.from('.stat-card', {
      y: 40,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      ease: 'power3.out'
    });

    // Animate numbers (only for stats with animation enabled)
    stats.forEach((stat, i) => {
      if (stat.hasAnimation && typeof stat.value === 'number') {
        gsap.to({ val: 0 }, {
          val: stat.value,
          duration: 2,
          delay: i * 0.2,
          ease: 'power2.out',
          onUpdate: function() {
            const el = document.querySelector(`#stat-${i}`);
            if (el) {
              const val = this.targets()[0].val;
              el.textContent = stat.prefix + val.toLocaleString('en-US', {
                minimumFractionDigits: stat.suffix === '%' ? 1 : 0,
                maximumFractionDigits: stat.suffix === '%' ? 1 : 0
              }) + stat.suffix;
            }
          }
        });
      }
    });
  }
</script>

<ViewportObserver {element} bind:intersecting>
  <section bind:this={element} class="py-20 bg-gray-50">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <h2 class="text-3xl font-bold text-center mb-12">Reserves overview</h2>

      <div class="mx-auto grid max-w-3xl grid-cols-1 gap-6 md:grid-cols-2">
        {#each stats as stat, i}
          <div class="stat-card bg-white rounded-2xl p-6 shadow-lg border border-gray-100 text-center">
            <div class="mb-4 flex justify-center">
              <div class="w-12 h-12 rounded-lg bg-gradient-to-br {stat.color}
                          flex items-center justify-center">
                <svelte:component this={stat.icon} size={24} class="text-white" />
              </div>
            </div>

            <p class="text-sm text-gray-600 mb-2">{stat.label}</p>
            <p id="stat-{i}" class="text-2xl font-normal text-gray-900">
              {stat.prefix}{typeof stat.value === 'number' ? stat.value.toLocaleString() : stat.value}{stat.suffix}
            </p>
          </div>
        {/each}
      </div>
    </div>
  </section>
</ViewportObserver>
