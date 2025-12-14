<script lang="ts">
  import { CheckCircle2, XCircle, Search, ChevronDown, Calendar } from 'lucide-svelte';
  import { onMount } from 'svelte';
  import { exchangeCurrencies } from '$lib/data/currencies';

  type AuditRecord = {
    currency: string;
    dateTime: string;
    totalAmount: number;
  };

  let selectedCurrency = '';
  let selectedDateTime = '';
  let searchResult: 'verified' | 'not_found' | 'invalid' | null = null;
  let searchedCurrency = '';
  let searchedDateTime = '';
  let foundRecord: AuditRecord | null = null;

  // Format datetime-local input value
  function formatDateTimeLocal(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${year}-${month}-${day}T${hours}:${minutes}`;
  }

  // Initialize with current date/time when currency is selected (optional - can be left empty for latest)
  $: if (selectedCurrency && !selectedDateTime) {
    selectedDateTime = formatDateTimeLocal(new Date());
  }

  $: isValidForm = selectedCurrency !== '';

  // Listen for verify-reserves event from Footer
  onMount(() => {
    const handleVerifyReserves = (e: CustomEvent) => {
      if (e.detail?.currency) {
        selectedCurrency = e.detail.currency;
        // If datetime is provided, use it; otherwise leave empty for latest
        selectedDateTime = e.detail.datetime || '';
        // Auto-trigger search after a short delay to ensure UI is updated
        setTimeout(() => {
          handleSearch();
        }, 100);
      }
    };

    window.addEventListener('verify-reserves', handleVerifyReserves as EventListener);
    return () => {
      window.removeEventListener('verify-reserves', handleVerifyReserves as EventListener);
    };
  });

  async function handleSearch() {
    if (!isValidForm) {
      searchResult = 'invalid';
      foundRecord = null;
      return;
    }

    searchedCurrency = selectedCurrency;
    searchedDateTime = selectedDateTime || 'latest';

    // TODO: Replace with API call
    // If selectedDateTime is empty, API should return latest record
    // Example: const url = selectedDateTime ? `/api/audit?currency=${selectedCurrency}&datetime=${selectedDateTime}` : `/api/audit?currency=${selectedCurrency}&latest=true`;
    // const response = await fetch(url);
    // const data = await response.json();
    // foundRecord = data;

    // Placeholder: Return null for now (will be replaced with API call)
    foundRecord = null;

    if (foundRecord) {
      searchResult = 'verified';
    } else {
      searchResult = 'not_found';
      foundRecord = null;
    }
  }
</script>

<section id="check" class="py-20 bg-gray-50">
  <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="text-center mb-16">
      <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
        Transparency Check
      </h2>
      <p class="text-xl text-gray-600">
        Verify the integrity of the reserves by selecting the currency and optionally a date (leave empty for latest)
      </p>
    </div>

    <div class="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 mb-12">
      <form on:submit|preventDefault={handleSearch} class="flex flex-col gap-4">
        <!-- Currency Dropdown -->
        <div class="relative">
          <label for="transparency-currency" class="absolute left-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
            <span class="text-gray-400 text-sm">Currency</span>
          </label>
          <select
            id="transparency-currency"
            bind:value={selectedCurrency}
            class="w-full pl-20 pr-10 py-4 rounded-xl border border-gray-300 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-colors appearance-none bg-white cursor-pointer"
          >
            <option value="">Select currency...</option>
            {#each exchangeCurrencies as currency}
              <option value={currency.code}>{currency.flag} {currency.name}</option>
            {/each}
          </select>
          <ChevronDown class="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
        </div>

        <!-- DateTime Picker (shown only when currency is selected) -->
        {#if selectedCurrency}
          <div class="relative">
            <label for="transparency-datetime" class="absolute left-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
              <Calendar class="w-5 h-5 text-gray-400" />
            </label>
            <input
              id="transparency-datetime"
              type="datetime-local"
              bind:value={selectedDateTime}
              on:keydown={(e) => e.key === 'Enter' && handleSearch()}
              class="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-300 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-colors"
            />
          </div>
        {/if}

        <button
          type="submit"
          class="btn-primary whitespace-nowrap px-8 py-4 rounded-xl flex items-center justify-center gap-2"
          disabled={!isValidForm}
        >
          <Search size={18} />
          <span>Verify</span>
        </button>
      </form>

      {#if searchResult}
        <div class="mt-8 p-6 rounded-xl {searchResult === 'verified' ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'} border">
          <div class="flex items-start gap-4">
            <div>
              {#if searchResult === 'verified'}
                <CheckCircle2 class="w-8 h-8 text-green-500" />
              {:else}
                <XCircle class="w-8 h-8 text-red-500" />
              {/if}
            </div>
            <div>
              {#if searchResult === 'verified' && foundRecord}
                <h3 class="text-lg font-bold text-green-800">Verified</h3>
                <p class="text-green-700 mt-1">The reserves for {searchedCurrency} are verified and correspond to a published audit record. You can request a full audit report by email.</p>
                <div class="mt-4 space-y-2">
                  <div class="text-sm bg-green-50 border border-green-200 px-4 py-3 rounded-lg">
                    <div class="flex justify-between items-center mb-2">
                      <span class="font-semibold text-green-800">Date & Time:</span>
                      <span class="text-green-700">{new Date(foundRecord.dateTime).toLocaleString()}</span>
                    </div>
                    <div class="flex justify-between items-center">
                      <span class="font-semibold text-green-800">Total Amount:</span>
                      <span class="text-green-700 font-bold">{foundRecord.totalAmount.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              {:else if searchResult === 'not_found'}
                <h3 class="text-lg font-bold text-red-800">Not Found</h3>
                <p class="text-red-700 mt-1">
                  {#if searchedDateTime === 'latest'}
                    No audit record found for {searchedCurrency} (latest). Please check the currency and try again. If you believe this should be a valid record, please contact us by email.
                  {:else}
                    No audit record found for {searchedCurrency} at {new Date(searchedDateTime).toLocaleString()}. Please check the currency and date, then try again. If you believe this should be a valid record, please contact us by email.
                  {/if}
                </p>
                <div class="mt-4 space-y-2">
                  <div class="text-xs bg-gray-100/50 px-3 py-2 rounded font-mono">
                    <span class="font-semibold">Currency:</span> {searchedCurrency}
                  </div>
                  {#if searchedDateTime !== 'latest'}
                    <div class="text-xs bg-gray-100/50 px-3 py-2 rounded font-mono">
                      <span class="font-semibold">Date & Time:</span> {new Date(searchedDateTime).toLocaleString()}
                    </div>
                  {/if}
                </div>
              {:else if searchResult === 'invalid'}
                <h3 class="text-lg font-bold text-red-800">Invalid Input</h3>
                <p class="text-red-700 mt-1">Please select a currency to verify.</p>
              {/if}
            </div>
          </div>
        </div>
      {/if}
    </div>
  </div>
</section>
