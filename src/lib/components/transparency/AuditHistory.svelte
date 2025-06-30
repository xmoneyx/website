<script lang="ts">
  import { ChevronDown } from 'lucide-svelte';

  let selectedAsset = 'USD𐆖';
  const assets = ['USD𐆖'];

  // Fingerprint type: main and optional sub-fingerprints
  type FingerprintTree = {
    main: string;
    subs?: string[];
  };

  // Function to format date to local timezone without seconds
  function formatLocalDateTime(date: Date): string {
    return date.toLocaleString(undefined, {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      timeZoneName: 'short'
    });
  }

  // Generate audit data for USD𐆖 only with proper local time formatting
  const auditData: Record<string, { dateTime: string; totalAmount: number; fingerprint: FingerprintTree }[]> = {
    'USD𐆖': [
      {
        dateTime: formatLocalDateTime(new Date('2025-06-29T14:30:00')),
        totalAmount: 100000000,
        fingerprint: {
          main: 'x-7f8a9b2c4d5e6f708192a3b4c5d6e7f8091a2b3c',
          subs: [
            'x-7f8a9b2c4d5e6f708192a3b4c5d6e7f8091a2b3b',
            'x-7f8a9b2c4d5e6f708192a3b4c5d6e7f8091a2b3a'
          ]
        }
      },
      {
        dateTime: formatLocalDateTime(new Date('2025-06-29T14:30:00')),
        totalAmount: 95000000,
        fingerprint: {
          main: 'x-2d5e6f708192a3b4c5d6e7f8091a2b3c4d5e6f70'
        }
      },
      {
        dateTime: formatLocalDateTime(new Date('2025-06-29T14:30:00')),
        totalAmount: 97000000,
        fingerprint: {
          main: 'x-8192a3b4c5d6e7f8091a2b3c4d5e6f708192a3b4',
          subs: [
            'x-8192a3b4c5d6e7f8091a2b3b'
          ]
        }
      }
    ]
  };

  $: currentAudits = auditData[selectedAsset] || [];
</script>

<section class="py-20 bg-gray-50">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="text-center mb-12">
      <h2 class="text-3xl font-bold mb-4">Audit History</h2>
      <p class="text-xl text-gray-600">Fingerprint-based audit records by asset</p>
    </div>

    <!-- Asset Selector - Hidden since only USD𐆖 -->
    {#if assets.length > 1}
      <div class="mb-8 flex justify-center">
        <div class="relative">
          <select
            bind:value={selectedAsset}
            class="appearance-none bg-white border border-gray-300 rounded-lg px-6 py-3 pr-10
                   text-lg font-medium focus:outline-none focus:border-primary focus:ring-2
                   focus:ring-primary/20 cursor-pointer"
          >
            {#each assets as asset}
              <option value={asset}>{asset}</option>
            {/each}
          </select>
          <ChevronDown class="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
        </div>
      </div>
    {:else}
      <!-- Show current asset when only one -->
      <div class="mb-8 text-center">
        <div class="inline-flex items-center space-x-2 bg-white rounded-full px-6 py-3 border border-gray-200 shadow-sm">
          <span class="text-lg font-semibold text-gray-700">Asset:</span>
          <span class="text-lg font-bold text-primary">{selectedAsset}</span>
        </div>
      </div>
    {/if}

    <!-- Audit Table -->
    <div class="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead>
            <tr class="border-b border-gray-200 bg-gray-50">
              <th class="px-6 py-4 text-left font-semibold text-gray-700">Date & Time (Local)</th>
              <th class="px-6 py-4 text-left font-semibold text-gray-700">Aggregated Balance</th>
              <th class="px-6 py-4 text-left font-semibold text-gray-700">Fingerprints</th>
            </tr>
          </thead>
          <tbody>
            {#each currentAudits as audit, i}
              <tr class="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                <td class="px-6 py-4 font-medium">{audit.dateTime}</td>
                <td class="px-6 py-4 font-semibold {i === currentAudits.length - 1 ? 'text-gray-500' : currentAudits[i + 1]?.totalAmount < audit.totalAmount ? 'text-green-600' : currentAudits[i + 1]?.totalAmount > audit.totalAmount ? 'text-amber-600' : 'text-gray-500'}">
                  {audit.totalAmount.toLocaleString()}
                </td>
                <td class="px-6 py-4">
                  <code class="text-xs bg-gray-100 px-3 py-2 rounded font-mono block overflow-x-auto">
                    <span class="select-all">{audit.fingerprint.main}</span>
                    {#if audit.fingerprint.subs}
                      {#each audit.fingerprint.subs as sub, j}
                        <div>
                          {j < audit.fingerprint.subs.length - 1
                            ? `├─ `
                            : `└─ `}
                          <span class="select-all">{sub}</span>
                        </div>
                      {/each}
                    {/if}
                  </code>
                </td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>
    </div>
  </div>
</section>
