<script lang="ts">
  import { ChevronDown } from 'lucide-svelte';
  import { onMount } from 'svelte';
  
  let selectedAsset = 'USD𐆖';
  
  // Only USD𐆖 for now
  const assets = ['USD𐆖'];
  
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
  const auditData = {
    'USD𐆖': [
      {
        dateTime: formatLocalDateTime(new Date('2025-01-15T14:30:00')),
        totalAmount: 100000000,
        fingerprint: '0x7f8a9b2c4d5e6f708192a3b4c5d6e7f8091a2b3c'
      },
      {
        dateTime: formatLocalDateTime(new Date('2025-01-01T09:15:00')),
        totalAmount: 95000000,
        fingerprint: '0x2d5e6f708192a3b4c5d6e7f8091a2b3c4d5e6f70'
      },
      {
        dateTime: formatLocalDateTime(new Date('2024-12-15T16:45:00')),
        totalAmount: 90000000,
        fingerprint: '0x8192a3b4c5d6e7f8091a2b3c4d5e6f708192a3b4'
      }
    ]
  };
  
  $: currentAudits = auditData[selectedAsset] || [];
</script>

<section class="py-20 bg-gray-50">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="text-center mb-12">
      <h2 class="text-3xl font-bold mb-4">Audit History</h2>
      <p class="text-xl text-gray-600">AI-verified audit records by asset</p>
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
              <th class="px-6 py-4 text-left font-semibold text-gray-700">Total Amount</th>
              <th class="px-6 py-4 text-left font-semibold text-gray-700">Fingerprint</th>
            </tr>
          </thead>
          <tbody>
            {#each currentAudits as audit}
              <tr class="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                <td class="px-6 py-4 font-medium">{audit.dateTime}</td>
                <td class="px-6 py-4 font-semibold text-green-600">
                  ${audit.totalAmount.toLocaleString()}
                </td>
                <td class="px-6 py-4">
                  <code class="text-xs bg-gray-100 px-3 py-2 rounded font-mono block">
                    {audit.fingerprint}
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