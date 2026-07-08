<script lang="ts">
  import { ExternalLink, ChevronDown } from '@lucide/svelte';
  import { onMount } from 'svelte';
  import { activeCurrencies } from '$lib/data/currencies';

  let selectedCurrency = '';
  const operationalCurrencies = activeCurrencies.filter((currency) => !currency.isOnboarding);

  $: selectedReportUrl = operationalCurrencies.find((currency) => currency.code === selectedCurrency)?.reportUrl || '';
  $: canOpenReport = Boolean(selectedReportUrl);

  onMount(() => {
    const handleVerifyReserves = (e: CustomEvent) => {
      if (e.detail?.currency) {
        selectedCurrency = e.detail.currency;
        openSelectedReport();
      }
    };

    window.addEventListener('verify-reserves', handleVerifyReserves as EventListener);
    return () => {
      window.removeEventListener('verify-reserves', handleVerifyReserves as EventListener);
    };
  });

  function openSelectedReport() {
    const reportUrl = operationalCurrencies.find((currency) => currency.code === selectedCurrency)?.reportUrl;
    if (!reportUrl) return;
    window.open(reportUrl, '_blank', 'noopener');
  }
</script>

<section id="check" class="py-20 bg-gray-50">
  <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="text-center mb-16">
      <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
        Transparency Check
      </h2>
      <p class="text-xl text-gray-600">
        Verify fiat backing by selecting a currency and browsing signed reports.
      </p>
    </div>

    <div class="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 mb-12">
      <form on:submit|preventDefault={openSelectedReport} class="flex flex-col gap-4">
        <div class="relative">
          <label for="transparency-currency" class="absolute left-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
            <span class="text-gray-400 text-sm">Currency</span>
          </label>
          <select
            id="transparency-currency"
            bind:value={selectedCurrency}
            class="w-full pl-20 pr-10 py-4 rounded-xl border border-gray-300 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-colors appearance-none bg-white cursor-pointer font-monetary"
          >
            <option value="" class="font-monetary">Select currency...</option>
            {#each operationalCurrencies as currency}
              <option value={currency.code} class="font-monetary">{currency.flag} {currency.name}</option>
            {/each}
          </select>
          <ChevronDown class="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
        </div>

        <button
          type="submit"
          class="btn-primary whitespace-nowrap px-8 py-4 rounded-xl flex items-center justify-center gap-2"
          disabled={!canOpenReport}
          title={selectedCurrency && !canOpenReport ? 'Reports are not configured for this currency yet.' : undefined}
        >
          <ExternalLink size={18} />
          <span>View Reports</span>
        </button>
      </form>
    </div>
  </div>
</section>
