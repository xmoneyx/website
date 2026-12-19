<script lang="ts">
  import { onMount } from 'svelte';
  import { Menu, X } from '@lucide/svelte';

  const rampUrl = 'https://coreport.net/ramp';

  let scrolled = false;
  let mobileMenuOpen = false;

  onMount(() => {
    const handleScroll = () => {
      scrolled = window.scrollY > 20;
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  });

  const navItems = [
    { label: 'Transparency', href: '/transparency' },
    { label: 'Minting', href: '/minting' },
    { label: 'FX Rates', href: '/rates' },
    { label: 'FAQ', href: '/faq' }
  ];

  function handleNavClick(href: string) {
    mobileMenuOpen = false;

    if (href.startsWith('/#')) {
      const targetId = href.substring(2);
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    }
  }
</script>

<nav class="fixed top-0 left-0 right-0 z-50 transition-all duration-300 {scrolled ? 'backdrop-blur-lg shadow-lg border-b border-gray-200' : 'bg-transparent'}">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="flex h-16 items-center justify-between">
      <a href="/" class="flex items-center space-x-2">
        <span class="text-2xl font-bold gradient-text">Money<span class="font-monetary">𐆖</span></span>
      </a>

      <div class="hidden md:flex items-center space-x-8">
        {#each navItems as item}
          {#if item.href.startsWith('/#')}
            <a href={item.href}
               on:click|preventDefault={() => handleNavClick(item.href)}
               class="text-gray-600 hover:text-gray-900 transition-colors duration-200 relative group font-medium cursor-pointer">
              {item.label}
              <span class="absolute left-0 bottom-0 w-0 h-0.5 bg-gradient-to-r from-purple-600 to-cyan-400 transition-all duration-300 group-hover:w-full"></span>
            </a>
          {:else}
            <a href={item.href}
               class="text-gray-600 hover:text-gray-900 transition-colors duration-200 relative group font-medium">
              {item.label}
              <span class="absolute left-0 bottom-0 w-0 h-0.5 bg-gradient-to-r from-purple-600 to-cyan-400 transition-all duration-300 group-hover:w-full"></span>
            </a>
          {/if}
        {/each}

        <a href={rampUrl}
           target="_blank"
           rel="noopener"
           class="btn-primary flex items-center space-x-2 !text-white">
          Ramp&nbsp;<span class="font-monetary">𐆖</span>
        </a>
      </div>

      <button class="md:hidden text-gray-600 hover:text-gray-900 cursor-pointer"
              on:click={() => mobileMenuOpen = !mobileMenuOpen}>
        {#if mobileMenuOpen}
          <X size={24} />
        {:else}
          <Menu size={24} />
        {/if}
      </button>
    </div>
  </div>

  {#if mobileMenuOpen}
    <div class="md:hidden bg-white border-t border-gray-200 shadow-lg">
      <div class="px-4 py-6 space-y-4">
        {#each navItems as item}
          {#if item.href.startsWith('/#')}
            <a href={item.href}
               on:click|preventDefault={() => handleNavClick(item.href)}
               class="block text-gray-600 hover:text-gray-900 transition-colors font-medium cursor-pointer">
              {item.label}
            </a>
          {:else}
            <a href={item.href}
               on:click={() => handleNavClick(item.href)}
               class="block text-gray-600 hover:text-gray-900 transition-colors font-medium">
              {item.label}
            </a>
          {/if}
        {/each}
        <a href={rampUrl}
           target="_blank"
           rel="noopener"
           on:click={() => mobileMenuOpen = false}
           class="btn-primary block text-center mt-4 !text-white">
          Ramp&nbsp;<span class="font-monetary">𐆖</span>
        </a>
      </div>
    </div>
  {/if}
</nav>
