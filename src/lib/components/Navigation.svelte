<script lang="ts">
  import { onMount } from 'svelte';
  import { Menu, X } from 'lucide-svelte';
  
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
    { label: 'Platform', href: '/#platform' },
    { label: 'Transparency', href: '/transparency' }, // Changed to page route
    { label: 'Minting', href: '/minting' }
  ];
  
  function handleNavClick(href: string) {
    mobileMenuOpen = false;
    
    // Handle anchor links with smooth scrolling (only for same-page anchors)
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
    // For other routes, let the default navigation happen
  }
</script>

<nav class="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
     class:scrolled>
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="flex h-16 items-center justify-between">
      <!-- Logo -->
      <a href="/" class="flex items-center space-x-2">
        <span class="text-2xl font-bold gradient-text">Money𐆖</span>
      </a>
      
      <!-- Desktop Navigation -->
      <div class="hidden md:flex items-center space-x-8">
        {#each navItems as item}
          {#if item.href.startsWith('/#')}
            <a href={item.href} 
               on:click|preventDefault={() => handleNavClick(item.href)}
               class="text-gray-600 hover:text-gray-900 transition-colors duration-200
                      relative group font-medium cursor-pointer">
              {item.label}
              <span class="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r 
                           from-primary to-accent transition-all duration-300 
                           group-hover:w-full"></span>
            </a>
          {:else}
            <a href={item.href} 
               class="text-gray-600 hover:text-gray-900 transition-colors duration-200
                      relative group font-medium">
              {item.label}
              <span class="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r 
                           from-primary to-accent transition-all duration-300 
                           group-hover:w-full"></span>
            </a>
          {/if}
        {/each}
        
        <a href="https://ping.exchange" 
           target="_blank"
           rel="noopener noreferrer"
           class="btn-primary flex items-center space-x-2">
          <span>Ramp 𐆖</span>
        </a>
      </div>
      
      <!-- Mobile Menu Button -->
      <button class="md:hidden text-gray-600 hover:text-gray-900"
              on:click={() => mobileMenuOpen = !mobileMenuOpen}>
        {#if mobileMenuOpen}
          <X size={24} />
        {:else}
          <Menu size={24} />
        {/if}
      </button>
    </div>
  </div>
  
  <!-- Mobile Menu -->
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
               class="block text-gray-600 hover:text-gray-900 transition-colors font-medium">
              {item.label}
            </a>
          {/if}
        {/each}
        <a href="https://ping.exchange" 
           target="_blank"
           rel="noopener noreferrer"
           class="btn-primary block text-center mt-4">
          Ramp 𐆖
        </a>
      </div>
    </div>
  {/if}
</nav>

<style>
  nav {
    background: rgba(255, 255, 255, 0);
  }
  
  nav.scrolled {
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(12px);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  }
</style>