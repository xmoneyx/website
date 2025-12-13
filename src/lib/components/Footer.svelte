<script lang="ts">
  import {
    Mail, ExternalLink, Zap, ArrowLeftRight, ChevronDown, Calendar
  } from 'lucide-svelte';
  import { onMount, onDestroy } from 'svelte';
  import { exchangeCurrencies } from '$lib/data/currencies';

  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      name: 'X',
      href: 'https://x.com/MoneyXForex',
      label: 'X',
      svg: `<svg viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>`
    },
    {
      name: 'GitHub',
      href: 'https://github.com/xmoneyx',
      label: 'GitHub',
      svg: `<svg viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
      </svg>`
    },
    {
      name: 'Core ◆ Talk',
      href: 'https://coretalk.space/@moneyx',
      label: 'Core ◆ Talk',
      svg: `<svg fill="currentColor" xml:space="preserve" style="fill-rule:evenodd;clip-rule:evenodd;stroke-linejoin:round;stroke-miterlimit:2" viewBox="0 0 24 24"><path d="M-72.612-40.963h97.841l47.02-85.802-98.219-.638-46.642 86.44Z" style="fill-rule:nonzero" transform="matrix(.06647 .11223 .11223 -.06647 26.92 6.446)"/><path d="m10.896 12 6.6 10.98H6.479L0 12 6.479 1.02h11.017L10.896 12Zm-1.714-1.03L8.562 12l5.398 8.98H7.621L2.322 12l5.299-8.98h6.339l-4.778 7.95Z"/></svg>`
    }
  ];

  let selectedCurrency = '';
  let selectedDateTime = '';
  let currentTime = '';
  let intervalId: ReturnType<typeof setInterval>;

  // Format datetime-local input value
  function formatDateTimeLocal(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${year}-${month}-${day}T${hours}:${minutes}`;
  }

  // Initialize with current date/time
  $: if (selectedCurrency && !selectedDateTime) {
    selectedDateTime = formatDateTimeLocal(new Date());
  }

  $: isValidForm = selectedCurrency !== '' && selectedDateTime !== '';

  function updateLocalTime() {
    const now = new Date();
    currentTime = now.toLocaleString(undefined, {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      timeZoneName: 'short'
    });
  }

  onMount(() => {
    updateLocalTime();
    intervalId = setInterval(updateLocalTime, 30000);
  });

  onDestroy(() => {
    clearInterval(intervalId);
  });

  function handleVerify(e: Event) {
    e.preventDefault();
    if (!isValidForm) return;
    // Scroll to Transparency Check section and dispatch event
    const checkSection = document.getElementById('check');
    if (checkSection) {
      checkSection.scrollIntoView({ behavior: 'smooth' });
      // Dispatch a custom event for TransparencyCheck to listen to
      window.dispatchEvent(new CustomEvent('verify-reserves', {
        detail: {
          currency: selectedCurrency,
          datetime: selectedDateTime
        }
      }));
    }
  }
</script>

<footer class="bg-gray-50 border-t border-gray-200 mt-20">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
      <div>
        <a href="/" class="inline-block mb-4">
          <span class="text-3xl font-bold gradient-text">Money𐆖</span>
        </a>
        <p class="text-gray-600 max-w-md mb-6">
          Stable, decentralized, and programmable STA1 Token — built for speed, security,
          and seamless PayTo executions.
        </p>

        <div class="space-y-2 text-sm text-gray-600">
          <a href="mailto:contact@moneyx.forex"
             class="flex items-center space-x-2 hover:text-primary transition-colors">
            <Mail size={16} />
            <span>contact@moneyx.forex</span>
          </a>
          <div class="flex items-center space-x-2 text-xs text-gray-500">
            <span>Your local time: {currentTime}</span>
          </div>
        </div>
      </div>

      <div class="lg:ml-auto">
        <h3 class="text-lg font-semibold mb-4">Reserves Verification</h3>
        <p class="text-gray-500 text-sm mb-4">
          Instantly verify the reserves by selecting the currency and date to verify.
        </p>
        <form on:submit={handleVerify} class="flex flex-col gap-3">
          <!-- Currency Dropdown -->
          <div class="relative">
            <label for="footer-currency" class="absolute left-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
              <span class="text-gray-400 text-sm">Currency</span>
            </label>
            <select
              id="footer-currency"
              bind:value={selectedCurrency}
              class="w-full pl-20 pr-10 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-primary transition-colors focus:shadow-[0_0_0_3px_rgba(99,91,255,0.1)] appearance-none bg-white cursor-pointer"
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
              <label for="footer-datetime" class="absolute left-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
                <Calendar class="w-5 h-5 text-gray-400" />
              </label>
              <input
                id="footer-datetime"
                type="datetime-local"
                bind:value={selectedDateTime}
                class="w-full pl-12 pr-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-primary transition-colors focus:shadow-[0_0_0_3px_rgba(99,91,255,0.1)]"
              />
            </div>
          {/if}

          <button type="submit"
                  class="btn-primary whitespace-nowrap"
                  disabled={!isValidForm}>
            Verify
          </button>
        </form>
      </div>
    </div>

    <div class="border-t border-gray-200 mb-12"></div>

    <div class="navigation grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
      <div>
        <h4 class="font-semibold text-gray-900 mb-4">Navigation</h4>
        <ul class="space-y-3">
          <li>
            <a href="/transparency"
               class="text-gray-600 hover:text-primary transition-colors duration-200 relative group inline-block">
              Transparency
              <span class="absolute left-0 bottom-0 w-0 h-0.5 bg-gradient-to-r from-purple-600 to-cyan-400 transition-all duration-300 group-hover:w-full"></span>
            </a>
          </li>
          <li>
            <a href="/minting"
               class="text-gray-600 hover:text-primary transition-colors duration-200 relative group inline-block">
              Minting
              <span class="absolute left-0 bottom-0 w-0 h-0.5 bg-gradient-to-r from-purple-600 to-cyan-400 transition-all duration-300 group-hover:w-full"></span>
            </a>
          </li>
          <li>
            <a href="/rates"
               class="text-gray-600 hover:text-primary transition-colors duration-200 relative group inline-block">
              Fx Rates
              <span class="absolute left-0 bottom-0 w-0 h-0.5 bg-gradient-to-r from-purple-600 to-cyan-400 transition-all duration-300 group-hover:w-full"></span>
            </a>
          </li>
        </ul>
      </div>

      <div>
        <h4 class="font-semibold text-gray-900 mb-4">Resources</h4>
        <ul class="space-y-3">
          <li>
            <a href="https://github.com/xmoneyx"
               target="_blank"
               rel="noopener noreferrer"
               class="text-gray-600 hover:text-primary transition-colors duration-200 relative group inline-flex items-center space-x-1">
              <span>GitHub</span>
              <ExternalLink size={12} />
              <span class="absolute left-0 bottom-0 w-0 h-0.5 bg-gradient-to-r from-purple-600 to-cyan-400 transition-all duration-300 group-hover:w-full"></span>
            </a>
          </li>
          <li>
            <a href="mailto:minting@moneyx.forex"
               class="text-gray-600 hover:text-primary transition-colors duration-200 relative group inline-block">
              Minting Inquiries
              <span class="absolute left-0 bottom-0 w-0 h-0.5 bg-gradient-to-r from-purple-600 to-cyan-400 transition-all duration-300 group-hover:w-full"></span>
            </a>
          </li>
          <li>
            <a href="https://ping.exchange"
               target="_blank"
               rel="noopener noreferrer"
               class="text-gray-600 hover:text-primary transition-colors duration-200 relative group inline-flex items-center space-x-1">
              <span>Ramp 𐆖</span>
              <ExternalLink size={12} />
              <span class="absolute left-0 bottom-0 w-0 h-0.5 bg-gradient-to-r from-purple-600 to-cyan-400 transition-all duration-300 group-hover:w-full"></span>
            </a>
          </li>
        </ul>
      </div>
    </div>

    <div class="border-t border-gray-200 mb-8"></div>

    <div class="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
      <div class="text-sm text-gray-600 text-center md:text-left">
        <p>⊛ {currentYear} Money𐆖.</p>
        <p class="mt-1">
          Built with
          <span class="text-red-500">♥</span>
          for the decentralized future.
        </p>
      </div>

      <div class="flex items-center space-x-4">
        {#each socialLinks as social}
          <a href={social.href}
             target="_blank"
             rel="noopener noreferrer"
             aria-label={social.label}
             class="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-primary transition-all duration-300 hover:scale-110 hover:-translate-y-1">
            <div class="h-4 w-4">{@html social.svg}</div>
          </a>
        {/each}
      </div>
    </div>
  </div>

  <div class="bg-gray-100 border-t border-gray-200">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
      <div class="flex flex-wrap items-center justify-center gap-4 text-xs text-gray-600">
        <div class="flex items-center space-x-1">
          <span>🇨🇭</span>
          <span>Swiss Ramp Service</span>
        </div>
        <span class="hidden sm:inline">•</span>
        <div class="flex items-center space-x-1">
          <Zap size={12} class="text-yellow-500" />
          <span>Instant Delivery</span>
        </div>
        <span class="hidden sm:inline">•</span>
        <div class="flex items-center space-x-1">
          <ArrowLeftRight size={12} class="text-blue-500" />
          <span>PayTo Executions</span>
        </div>
        <span class="hidden sm:inline">•</span>
        <span>🌍 Global Access</span>
      </div>
    </div>
  </div>
</footer>
