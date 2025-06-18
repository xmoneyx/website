<script lang="ts">
  import { TrendingUp, DollarSign, Clock } from 'lucide-svelte';
  import IntersectionObserver from 'svelte-intersection-observer/IntersectionObserver.svelte';
  import gsap from 'gsap';
  import { onMount } from 'svelte';
  
  let element: HTMLElement;
  let intersecting: boolean;
  
  // Fixed timestamp for the last audit (this would come from your API in real implementation)
  const lastAuditTime = new Date('2025-01-15T14:30:00').toLocaleString(undefined, {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    timeZoneName: 'short'
  });
  
  const stats = [
    {
      label: 'Total Value Locked',
      value: 250000000,
      prefix: '$',
      suffix: '',
      icon: DollarSign,
      color: 'from-green-500 to-emerald-500',
      change: '+12.5%',
      hasAnimation: true
    },
    {
      label: 'Latest AI Audit',
      value: 0,
      prefix: '',
      suffix: '',
      icon: Clock,
      color: 'from-blue-500 to-cyan-500',
      change: 'Verified',
      isTime: true,
      hasAnimation: false,
      timeValue: lastAuditTime
    },
    {
      label: 'Active Currencies',
      value: 1,
      prefix: '',
      suffix: '',
      icon: TrendingUp,
      color: 'from-purple-500 to-pink-500',
      change: 'USD',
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
      if (stat.hasAnimation && !stat.isTime) {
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

<IntersectionObserver {element} bind:intersecting>
  <section bind:this={element} class="py-20 bg-gray-50">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <h2 class="text-3xl font-bold text-center mb-12">Reserves Overview</h2>
      
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        {#each stats as stat, i}
          <div class="stat-card bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
            <div class="flex items-start justify-between mb-4">
              <div class="w-12 h-12 rounded-lg bg-gradient-to-br {stat.color} 
                          flex items-center justify-center">
                <svelte:component this={stat.icon} size={24} class="text-white" />
              </div>
              <span class="text-sm font-medium text-gray-500">{stat.change}</span>
            </div>
            
            <p class="text-sm text-gray-600 mb-2">{stat.label}</p>
            {#if stat.isTime}
              <p class="text-lg font-bold text-gray-900">
                {stat.timeValue}
              </p>
            {:else}
              <p id="stat-{i}" class="text-3xl font-bold text-gray-900">
                {stat.prefix}{stat.hasAnimation ? '0' : stat.value.toLocaleString()}{stat.suffix}
              </p>
            {/if}
          </div>
        {/each}
      </div>
    </div>
  </section>
</IntersectionObserver>