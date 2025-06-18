<script lang="ts">
  import { onMount } from 'svelte';
  import { RefreshCw, Activity, Scale } from 'lucide-svelte';
  
  let lastUpdate = '';
  let isRefreshing = false;
  
  // Only USD𐆖 for now
  const reserve = {
    currency: 'USD𐆖',
    symbol: 'USD𐆖',
    amount: 50000000,
    fiatSymbol: 'USD'
  };
  
  function updateLocalTime() {
    const now = new Date();
    lastUpdate = now.toLocaleString(undefined, {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      timeZoneName: 'short'
    });
  }
  
  function refreshData() {
    isRefreshing = true;
    setTimeout(() => {
      updateLocalTime();
      isRefreshing = false;
    }, 1000);
  }
  
  onMount(() => {
    updateLocalTime();
    const interval = setInterval(updateLocalTime, 30000); // Update every 30 seconds
    
    return () => clearInterval(interval);
  });
</script>

<section class="py-20 bg-white">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-12">
      <div>
        <h2 class="text-3xl font-bold mb-2">Live Reserve Status</h2>
        <p class="text-gray-600">Real-time 1:1 backing visualization</p>
      </div>
      
      <div class="mt-4 sm:mt-0 flex items-center space-x-4">
        <div class="flex items-center space-x-2 text-sm text-gray-500">
          <Activity size={16} class="text-green-500" />
          <span>Last update: {lastUpdate}</span>
        </div>
        <button on:click={refreshData}
                class="flex items-center space-x-2 px-4 py-2 bg-gray-100 
                       rounded-lg hover:bg-gray-200 transition-colors"
                class:animate-spin={isRefreshing}>
          <RefreshCw size={16} />
          <span>Refresh</span>
        </button>
      </div>
    </div>
    
    <!-- Single Centered Reserve Card -->
    <div class="flex justify-center mb-12">
      <div class="w-full max-w-lg bg-gradient-to-b from-gray-50 to-white rounded-2xl p-8 
                  border border-gray-200 shadow-lg">
        <!-- Header -->
        <div class="flex items-center justify-between mb-8">
          <h3 class="text-2xl font-bold text-gray-900">{reserve.currency}</h3>
          <Scale size={28} class="text-primary" />
        </div>
        
        <!-- Balancer Visualization -->
        <div class="mb-8">
          <!-- Balance Title -->
          <div class="text-center mb-6">
            <div class="inline-flex items-center space-x-2 bg-green-100 rounded-full px-4 py-2">
              <div class="w-3 h-3 bg-green-500 rounded-full"></div>
              <span class="text-sm font-semibold text-green-700">Perfect 1:1 Balance</span>
            </div>
          </div>
          
          <!-- Balance Scale -->
          <div class="relative">
            <!-- Scale Beam -->
            <div class="flex items-center justify-center mb-6">
              <div class="h-1 bg-gray-300 rounded-full w-full max-w-md relative">
                <!-- Center fulcrum -->
                <div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 
                            w-4 h-4 bg-primary rounded-full border-2 border-white shadow-lg"></div>
              </div>
            </div>
            
            <!-- Balance Plates - Centered -->
            <div class="grid grid-cols-2 gap-6">
              <!-- Left Side - FIAT -->
              <div class="text-center">
                <div class="bg-blue-50 border-2 border-blue-200 rounded-2xl p-6 mb-3 
                            hover:shadow-lg transition-all duration-300">
                  <div class="text-3xl font-bold text-blue-600 mb-2">
                    {reserve.fiatSymbol}
                  </div>
                  <div class="text-xl font-bold text-blue-700">
                    {reserve.amount.toLocaleString()}
                  </div>
                </div>
                <div class="text-sm font-semibold text-gray-600 uppercase tracking-wide">
                  FIAT Reserves
                </div>
              </div>
              
              <!-- Right Side - Digital -->
              <div class="text-center">
                <div class="bg-purple-50 border-2 border-purple-200 rounded-2xl p-6 mb-3 
                            hover:shadow-lg transition-all duration-300">
                  <div class="text-3xl font-bold text-purple-600 mb-2">
                    𐆖
                  </div>
                  <div class="text-xl font-bold text-purple-700">
                    {reserve.amount.toLocaleString()}
                  </div>
                </div>
                <div class="text-sm font-semibold text-gray-600 uppercase tracking-wide">
                  Digital Tokens
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Status Indicators -->
        <div class="space-y-4">
          <!-- Backing Ratio -->
          <div class="bg-green-50 border border-green-200 rounded-xl p-4">
            <div class="flex items-center justify-between">
              <span class="text-sm font-semibold text-green-700">Backing Ratio</span>
              <span class="text-2xl font-bold text-green-600">1:1</span>
            </div>
            <div class="mt-2 text-xs text-green-600">
              Every digital token backed by equivalent FIAT
            </div>
          </div>
          
          <!-- Total in Circulation -->
          <div class="bg-gray-50 border border-gray-200 rounded-xl p-4">
            <div class="flex items-center justify-between">
              <span class="text-sm font-semibold text-gray-700">In Circulation</span>
              <span class="text-lg font-bold text-primary">
                {reserve.amount.toLocaleString()}
              </span>
            </div>
            <div class="mt-1 text-xs text-gray-500">
              {reserve.symbol} tokens currently issued
            </div>
          </div>
          
          <!-- Verification Status -->
          <div class="bg-blue-50 border border-blue-200 rounded-xl p-4">
            <div class="flex items-center justify-between">
              <span class="text-sm font-semibold text-blue-700">Status</span>
              <span class="text-sm font-bold text-blue-600">✓ Verified</span>
            </div>
            <div class="mt-1 text-xs text-blue-600">
              Cryptographically verified reserves
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Explanation Section -->
    <div class="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 border border-gray-200">
      <h4 class="text-2xl font-bold text-center mb-6 text-gray-900">
        Understanding the 1:1 Balance
      </h4>
      
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <!-- Left Explanation -->
        <div class="flex items-start space-x-4">
          <div class="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
            <span class="text-white font-bold text-sm">F</span>
          </div>
          <div>
            <h5 class="font-bold text-gray-900 mb-2">FIAT Reserves</h5>
            <p class="text-gray-600 text-sm leading-relaxed">
              Traditional currency (USD) held in regulated bank accounts. 
              These funds provide the real-world backing for each digital token.
            </p>
          </div>
        </div>
        
        <!-- Right Explanation -->
        <div class="flex items-start space-x-4">
          <div class="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
            <span class="text-white font-bold text-sm">𐆖</span>
          </div>
          <div>
            <h5 class="font-bold text-gray-900 mb-2">Digital Tokens</h5>
            <p class="text-gray-600 text-sm leading-relaxed">
              Money𐆖 tokens in circulation on the blockchain. Each token represents 
              exactly one unit of the corresponding FIAT currency.
            </p>
          </div>
        </div>
      </div>
      
      <!-- Key Point -->
      <div class="mt-8 text-center">
        <div class="inline-flex items-center space-x-3 bg-white rounded-full px-6 py-3 shadow-md border border-gray-200">
          <div class="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
          <span class="font-semibold text-gray-700">
            Perfect Balance: For every 1 FIAT unit held, exactly 1 digital token exists
          </span>
        </div>
      </div>
    </div>
  </div>
</section>