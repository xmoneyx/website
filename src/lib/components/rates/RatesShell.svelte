<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import { replaceState } from '$app/navigation';
	import { currencies, digitalFxCurrencies } from '$lib/data/currencies';
	import { ChevronDown, Calculator, Code } from '@lucide/svelte';

	type FxType = 'global' | 'digital';
	type ExchangeRate = {
		target_currency: string;
		rate: number;
		created_at: string;
	};
	type CoreFxRate = {
		to_currency_code?: string;
		conversion_value?: number;
		effective_date?: string;
	};

	const coreFxApiUrl = 'https://core.exposed/obp/v6.0.0';
	const fxTypes: Array<{ value: FxType; label: string }> = [
		{ value: 'global', label: 'Global Fx' },
		{ value: 'digital', label: 'Digital Fx' }
	];
	const globalBaseCurrencies = currencies
		.filter((currency) => !currency.type)
		.sort((a, b) => a.code.localeCompare(b.code));
	const digitalBaseCurrencies = digitalFxCurrencies.map(({ value, name, flag }) => ({
		code: value,
		name,
		flag
	}));
	const allCurrencies = [...currencies, ...digitalBaseCurrencies];

	let selectedFxType: FxType = 'global';
	let selectedBaseCurrency = 'USD';
	let exchangeRates: ExchangeRate[] = [];
	let baseInfo = { base: '', date: '' };
	let loading = true;
	let error: string | null = null;

	$: baseCurrencies = selectedFxType === 'digital' ? digitalBaseCurrencies : globalBaseCurrencies;
	$: filteredCurrencies = allCurrencies
		.filter((currency) => currency.code !== selectedBaseCurrency)
		.sort((a, b) => a.code.localeCompare(b.code));

	onMount(() => {
		const typeFromUrl = page.url.searchParams.get('type')?.trim().toLowerCase();
		selectedFxType = typeFromUrl === 'digital' ? 'digital' : 'global';

		const currencyFromUrl = page.url.searchParams.get('base')?.trim().toUpperCase();
		const requestedCurrency = baseCurrencies.find((currency) => currency.code === currencyFromUrl);
		selectedBaseCurrency = requestedCurrency?.code ?? (selectedFxType === 'digital' ? 'USDX' : 'USD');
		fetchExchangeRates();
	});

	function syncQueryParameters() {
		const url = new URL(page.url);
		url.searchParams.set('type', selectedFxType);
		url.searchParams.set('base', selectedBaseCurrency.toLowerCase());
		replaceState(url, {});
	}

	function handleFxTypeChange() {
		selectedBaseCurrency = selectedFxType === 'digital' ? 'USDX' : 'USD';
		syncQueryParameters();
		fetchExchangeRates();
	}

	function handleBaseCurrencyChange() {
		syncQueryParameters();
		fetchExchangeRates();
	}

	async function fetchExchangeRates() {
		loading = true;
		error = null;

		try {
			const response = selectedFxType === 'digital'
				? await fetch(`/api/digital-fx?base=${encodeURIComponent(selectedBaseCurrency)}`)
				: await fetch(`${coreFxApiUrl}/fx/${selectedBaseCurrency}`);

			if (!response.ok) {
				throw new Error('Failed to fetch exchange rates');
			}

			if (selectedFxType === 'digital') {
				const data = await response.json() as {
					base?: string;
					date?: string;
					rates?: ExchangeRate[];
				};
				exchangeRates = data.rates ?? [];
				baseInfo = {
					base: data.base ?? selectedBaseCurrency,
					date: data.date ?? ''
				};
			} else {
				const data = await response.json() as {
					from_currency_code?: string;
					rates?: CoreFxRate[];
				};
				exchangeRates = (data.rates ?? [])
					.filter((rate) =>
						typeof rate.to_currency_code === 'string'
						&& typeof rate.conversion_value === 'number'
						&& Number.isFinite(rate.conversion_value)
					)
					.map((rate) => ({
						target_currency: rate.to_currency_code!,
						rate: rate.conversion_value!,
						created_at: rate.effective_date ?? ''
					}));
				baseInfo = {
					base: data.from_currency_code ?? selectedBaseCurrency,
					date: exchangeRates[0]?.created_at ?? ''
				};
			}
		} catch (err) {
			console.error('Error fetching exchange rates:', err);
			error = (err as Error).message;
		} finally {
			loading = false;
		}
	}

	function formatDateTime(dateTimeString: string) {
		if (!dateTimeString) return 'N/A';

		try {
			const date = new Date(dateTimeString);
			return new Intl.DateTimeFormat(undefined, {
				year: 'numeric',
				month: 'short',
				day: 'numeric',
				hour: '2-digit',
				minute: '2-digit',
				second: '2-digit',
				timeZoneName: 'short'
			}).format(date);
		} catch (e) {
			console.error('Error formatting date:', e);
			return dateTimeString;
		}
	}
</script>

<section class="pt-32 pb-20">
  <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="hero-content text-center">
      <h1 class="text-5xl md:text-6xl font-bold mb-6 gradient-text leading-18">
        Exchange Rates
      </h1>
      <p class="text-xl text-gray-600 max-w-3xl mx-auto mb-6">
        Foreign exchange rates for Money<span class="font-monetary">𐆖</span>.
      </p>
      <div class="flex flex-row gap-6 justify-center mb-8">
        <a href="#calculation-model" class="flex items-center gap-2 text-primary hover:underline font-medium">
          <span class="flex-shrink-0 w-7 h-7 bg-primary-gradient rounded-lg flex items-center justify-center">
            <Calculator class="w-4 h-4 text-white" />
          </span>
          Calculation Model
        </a>
        <a href="#api-access" class="flex items-center gap-2 text-primary hover:underline font-medium">
          <span class="flex-shrink-0 w-7 h-7 bg-primary-gradient rounded-lg flex items-center justify-center">
            <Code class="w-4 h-4 text-white" />
          </span>
          API Access
        </a>
      </div>
    </div>

    <div class="bg-gradient-to-b from-white to-gray-50 relative rounded-2xl shadow-lg border border-gray-100 p-6">
      <div class="mb-8 grid grid-cols-1 gap-5 md:grid-cols-2">
        <div>
          <label for="fxType" class="block text-sm font-semibold text-gray-700 mb-3">Fx Scope</label>
          <div class="relative">
            <select
              id="fxType"
              bind:value={selectedFxType}
              on:change={handleFxTypeChange}
              class="appearance-none w-full bg-white border-2 border-gray-200 rounded-xl px-4 py-3 pr-12 text-gray-900 font-medium focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all duration-200 hover:border-gray-300 cursor-pointer"
            >
              {#each fxTypes as fxType}
                <option value={fxType.value}>{fxType.label}</option>
              {/each}
            </select>
            <div class="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
              <ChevronDown class="w-5 h-5 text-gray-500 transition-transform duration-200" />
            </div>
          </div>
        </div>
        <div>
          <label for="baseCurrency" class="block text-sm font-semibold text-gray-700 mb-3">Base Currency</label>
          <div class="relative">
            <select
              id="baseCurrency"
              bind:value={selectedBaseCurrency}
              on:change={handleBaseCurrencyChange}
              class="appearance-none w-full bg-white border-2 border-gray-200 rounded-xl px-4 py-3 pr-12 text-gray-900 font-medium font-monetary focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all duration-200 hover:border-gray-300 cursor-pointer"
            >
              {#each baseCurrencies as currency}
                <option value={currency.code} class="py-2 font-monetary">
                  {currency.flag} {currency.name}
                </option>
              {/each}
            </select>
            <div class="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
              <ChevronDown class="w-5 h-5 text-gray-500 transition-transform duration-200" />
            </div>
          </div>
        </div>
      </div>

      {#if loading}
        <div class="flex justify-center my-12">
          <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      {:else if error}
        <div class="bg-red-200/20 border border-red-500 text-red-900 px-4 py-3 rounded-lg relative my-6">
          <strong class="font-bold">Error:</strong>
          <span class="block sm:inline">{error}</span>
        </div>
      {:else}
        <div>
          <table class="min-w-full">
            <thead class="border-b-2 border-gray-400">
              <tr>
                <th scope="col" class="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Currency Pair</th>
                <th scope="col" class="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Exchange Rate</th>
                <th scope="col" class="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Updated</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-400">
              {#each exchangeRates as exchangeRate}
                {#if filteredCurrencies.some((c) => c.code === exchangeRate.target_currency)}
                  <tr class="hover:bg-gray-200/50 transition-colors">
                    <td class="px-6 py-4 whitespace-nowrap font-code">
                      <div class="relative group inline-flex items-center">
                        <span class="text-2xl mr-3">{filteredCurrencies.find((c) => c.code === exchangeRate.target_currency)?.flag || ''}</span>
                        <span class="font-medium">{exchangeRate.target_currency}</span>
                        <!-- Tooltip -->
                        <span class="absolute left-1/2 -translate-x-1/2 -top-10 z-20 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-200 bg-gray-900 text-white text-base font-semibold px-4 py-2 rounded-lg shadow-lg whitespace-nowrap">
                          {filteredCurrencies.find((c) => c.code === exchangeRate.target_currency)?.name || exchangeRate.target_currency}
                        </span>
                      </div>
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap">
                      <code>
                        {exchangeRate.rate.toFixed(filteredCurrencies.find((c) => c.code === exchangeRate.target_currency)?.decimals ?? 4)}
                      </code>
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
                      {formatDateTime(exchangeRate.created_at)}
                    </td>
                  </tr>
                {/if}
              {/each}
            </tbody>
          </table>
        </div>
      {/if}
    </div>

    <div id="calculation-model" class="mt-8 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden rounded-2xl shadow-lg border border-gray-100 p-6">
      <div class="flex items-start gap-4">
        <div class="flex-shrink-0 w-12 h-12 bg-primary-gradient rounded-lg flex items-center justify-center">
          <Calculator class="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 class="text-xl font-semibold mb-2">Calculation Model</h2>
          <p>
            The exchange rates displayed here are calculated using bid and ask prices without market fees. This approach ensures the most precise rate for current market conditions. We recommend adding additional fees to cover market fees or rate fluctuations. For cryptocurrency rates, we use a weighted average calculation to obtain the most accurate rate and avoid manipulation due to market volatility. For all calculations within operations, the ceiling rounding method is applied, which always rounds up to ensure no loss of funds due to decimal precision.
          </p>
        </div>
      </div>
    </div>
    <div id="api-access" class="mt-6 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden rounded-2xl shadow-lg border border-gray-100 p-6">
      <div class="flex items-start gap-4">
        <div class="flex-shrink-0 w-12 h-12 bg-primary-gradient rounded-lg flex items-center justify-center">
          <Code class="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 class="text-xl font-semibold mb-2">API Access</h2>
          {#if selectedFxType === 'digital'}
            <p class="mb-2">
              Digital FX rates are sourced from the configured MoneyX markets on Ping Exchange.
            </p>
            <pre class="bg-gray-100 rounded-lg p-4 text-sm font-mono overflow-x-auto mb-2 select-all">GET <code class="select-text">/api/digital-fx?base=<code>from</code></code></pre>
          {:else}
            <p class="mb-2">
              Global FX rates are sourced from the public Core API.
            </p>
            <pre class="bg-gray-100 rounded-lg p-4 text-sm font-mono overflow-x-auto mb-2 select-all">GET <code class="select-text">{coreFxApiUrl}/fx/<code>from</code></code></pre>
          {/if}
          <p class="text-gray-600 text-sm">
            <code>from</code> is the selected base currency code.
          </p>
        </div>
      </div>
    </div>
  </div>
</section>
