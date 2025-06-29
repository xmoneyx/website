<script lang="ts">
  import { CheckCircle2, XCircle, Search, Fingerprint } from 'lucide-svelte';

  let fingerprintInput = '';
  let searchResult: 'verified' | 'not_found' | 'invalid' | null = null;
  let searchedFingerprint = '';

  // Input must match: x-{64 lowercase hex}
  $: isValidInput = /^x-[a-f0-9]{64}$/.test(fingerprintInput);

  // This would typically come from a shared store or API call
  const validFingerprints = [
    '0x7f8a9b2c4d5e6f708192a3b4c5d6e7f8091a2b3c',
    '0x2d5e6f708192a3b4c5d6e7f8091a2b3c4d5e6f70',
    '0x8192a3b4c5d6e7f8091a2b3c4d5e6f708192a3b4'
  ];

  function handleSearch() {
    searchedFingerprint = fingerprintInput;
    if (!fingerprintInput || !fingerprintInput.startsWith('0x') || fingerprintInput.length < 10) {
      searchResult = 'invalid';
      return;
    }

    if (validFingerprints.includes(fingerprintInput)) {
      searchResult = 'verified';
    } else {
      searchResult = 'not_found';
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
        Verify the integrity of the reserves by searching for an audit fingerprint
      </p>
    </div>

    <div class="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 mb-12">
      <div class="flex flex-col sm:flex-row gap-4">
        <div class="relative flex-grow">
          <label for="transparency-fingerprint" class="absolute left-4 top-1/2 transform -translate-y-1/2 cursor-text">
            <Fingerprint class="w-5 h-5 text-gray-400" />
          </label>
          <input
            id="transparency-fingerprint"
            type="text"
            bind:value={fingerprintInput}
            placeholder="x-…"
            class="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-300 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-colors"
            on:keydown={(e) => e.key === 'Enter' && handleSearch()}
            on:input={(e) => { const target = e.target as HTMLInputElement; fingerprintInput = target.value.toLowerCase(); }}
          />
        </div>
        <button
          on:click={handleSearch}
          class="btn-primary whitespace-nowrap px-8 py-4 rounded-xl flex items-center justify-center gap-2"
          disabled={!isValidInput}
        >
          <Search size={18} />
          <span>Search</span>
        </button>
      </div>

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
              {#if searchResult === 'verified'}
                <h3 class="text-lg font-bold text-green-800">Verified</h3>
                <p class="text-green-700 mt-1">This fingerprint is valid and corresponds to a published audit record. You can request a full audit report by email.</p>
              {:else if searchResult === 'not_found'}
                <h3 class="text-lg font-bold text-red-800">Not Found</h3>
                <p class="text-red-700 mt-1">This fingerprint does not match any published audit records. Please check the value and try again. If you believe this is a valid fingerprint, please contact us by email.</p>
              {:else if searchResult === 'invalid'}
                <h3 class="text-lg font-bold text-red-800">Invalid Input</h3>
                <p class="text-red-700 mt-1">Please enter a valid fingerprint hash starting with 'x-…'.</p>
              {/if}
              <code class="mt-4 text-xs bg-gray-100/50 px-3 py-2 rounded font-mono block break-all">
                {searchedFingerprint}
              </code>
            </div>
          </div>
        </div>
      {/if}
    </div>
  </div>
</section>
