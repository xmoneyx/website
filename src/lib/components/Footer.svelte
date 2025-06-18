<script lang="ts">
  import { 
    Github, Twitter, Linkedin, Youtube, Globe,
    Mail, MapPin, Phone, ExternalLink, ArrowUpRight, ArrowUp, Zap, ArrowLeftRight
  } from 'lucide-svelte';
  import { onMount } from 'svelte';
  
  const currentYear = new Date().getFullYear();
  let showBackToTop = false;
  
  const footerLinks = {
    product: [
      { label: 'Platform', href: '/#platform' },
      { label: 'Transparency', href: '/transparency' },
      { label: 'Minting', href: '/minting' },
      { label: 'Exchange Rates', href: 'https://rates.moneyx.com', external: true }
    ],
    developers: [
      { label: 'Documentation', href: '/docs' },
      { label: 'API Reference', href: 'https://api.moneyx.com/docs', external: true },
      { label: 'GitHub', href: 'https://github.com/moneyx', external: true },
      { label: 'Status', href: 'https://status.moneyx.com', external: true }
    ],
    company: [
      { label: 'About Us', href: '/about' },
      { label: 'Blog', href: '/blog' },
      { label: 'Careers', href: '/careers' },
      { label: 'Contact', href: '/contact' }
    ],
    legal: [
      { label: 'Terms of Service', href: '/terms' },
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Cookie Policy', href: '/cookies' },
      { label: 'Compliance', href: '/compliance' }
    ]
  };
  
  const socialLinks = [
    { icon: Twitter, href: 'https://twitter.com/moneyx', label: 'Twitter' },
    { icon: Github, href: 'https://github.com/moneyx', label: 'GitHub' },
    { icon: Linkedin, href: 'https://linkedin.com/company/moneyx', label: 'LinkedIn' },
    { icon: Youtube, href: 'https://youtube.com/@moneyx', label: 'YouTube' }
  ];
  
  let email = '';
  let subscribed = false;
  let currentTime = '';
  
  // Function to update local time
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
    const handleScroll = () => {
      showBackToTop = window.scrollY > 500;
    };
    
    // Update time every minute
    updateLocalTime();
    const timeInterval = setInterval(updateLocalTime, 60000);
    
    window.addEventListener('scroll', handleScroll);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(timeInterval);
    };
  });
  
  function handleSubscribe(e: Event) {
    e.preventDefault();
    // Handle newsletter subscription
    console.log('Subscribing:', email);
    subscribed = true;
    setTimeout(() => {
      subscribed = false;
      email = '';
    }, 3000);
  }
  
  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  
  function handleAnchorClick(href: string, event: Event) {
    // Handle anchor links with smooth scrolling (only for same-page anchors)
    if (href.startsWith('/#')) {
      event.preventDefault();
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

<footer class="bg-gray-50 border-t border-gray-200 mt-20">
  <!-- Main Footer Content -->
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
    <!-- Top Section: Logo & Newsletter -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
      <!-- Logo & Description -->
      <div>
        <a href="/" class="inline-block mb-4">
          <span class="text-3xl font-bold gradient-text">Money𐆖</span>
        </a>
        <p class="text-gray-600 max-w-md mb-6">
          Stable, decentralized, and programmable — built for speed, security, 
          and seamless PayTo executions.
        </p>
        
        <!-- Contact Info -->
        <div class="space-y-2 text-sm text-gray-600">
          <a href="mailto:hello@moneyx.com" 
             class="flex items-center space-x-2 hover:text-primary transition-colors">
            <Mail size={16} />
            <span>hello@moneyx.com</span>
          </a>
          <div class="flex items-center space-x-2">
            <MapPin size={16} />
            <span>Zug, Switzerland</span>
          </div>
          <div class="flex items-center space-x-2 text-xs text-gray-500">
            <span>Local time: {currentTime}</span>
          </div>
        </div>
      </div>
      
      <!-- Newsletter Signup -->
      <div class="lg:ml-auto">
        <h3 class="text-lg font-semibold mb-4">Stay Updated</h3>
        <p class="text-gray-600 mb-4">
          Get the latest updates on Money𐆖 development and ecosystem news.
        </p>
        
        <form on:submit={handleSubscribe} class="flex flex-col sm:flex-row gap-3">
          <input
            type="email"
            bind:value={email}
            placeholder="Enter your email"
            required
            class="flex-1 px-4 py-3 rounded-lg border border-gray-300 
                   focus:outline-none focus:border-primary transition-colors
                   focus:shadow-[0_0_0_3px_rgba(99,91,255,0.1)]"
          />
          <button type="submit" 
                  class="btn-primary whitespace-nowrap"
                  disabled={subscribed}>
            {subscribed ? 'Subscribed!' : 'Subscribe'}
          </button>
        </form>
      </div>
    </div>
    
    <!-- Divider -->
    <div class="border-t border-gray-200 mb-12"></div>
    
    <!-- Links Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
      <!-- Navigation Links -->
      <div>
        <h4 class="font-semibold text-gray-900 mb-4">Navigation</h4>
        <ul class="space-y-3">
          <li>
            <a href="/"
               class="text-gray-600 hover:text-primary transition-colors duration-200
                      relative group inline-block">
              Home
              <span class="absolute left-0 bottom-0 w-0 h-0.5 bg-gradient-to-r 
                           from-purple-600 to-cyan-400 transition-all duration-300 
                           group-hover:w-full"></span>
            </a>
          </li>
          <li>
            <a href="/#platform"
               on:click={(e) => handleAnchorClick('/#platform', e)}
               class="text-gray-600 hover:text-primary transition-colors duration-200
                      relative group inline-block cursor-pointer">
              Platform
              <span class="absolute left-0 bottom-0 w-0 h-0.5 bg-gradient-to-r 
                           from-purple-600 to-cyan-400 transition-all duration-300 
                           group-hover:w-full"></span>
            </a>
          </li>
          <li>
            <a href="/transparency"
               class="text-gray-600 hover:text-primary transition-colors duration-200
                      relative group inline-block">
              Transparency
              <span class="absolute left-0 bottom-0 w-0 h-0.5 bg-gradient-to-r 
                           from-purple-600 to-cyan-400 transition-all duration-300 
                           group-hover:w-full"></span>
            </a>
          </li>
          <li>
            <a href="/minting"
               class="text-gray-600 hover:text-primary transition-colors duration-200
                      relative group inline-block">
              Minting
              <span class="absolute left-0 bottom-0 w-0 h-0.5 bg-gradient-to-r 
                           from-purple-600 to-cyan-400 transition-all duration-300 
                           group-hover:w-full"></span>
            </a>
          </li>
          <li>
            <a href="https://ping.exchange"
               target="_blank"
               rel="noopener noreferrer"
               class="text-gray-600 hover:text-primary transition-colors duration-200
                      relative group inline-flex items-center space-x-1">
              <span>Ramp 𐆖</span>
              <ExternalLink size={12} />
              <span class="absolute left-0 bottom-0 w-0 h-0.5 bg-gradient-to-r 
                           from-purple-600 to-cyan-400 transition-all duration-300 
                           group-hover:w-full"></span>
            </a>
          </li>
        </ul>
      </div>
      
      <!-- External Resources -->
      <div>
        <h4 class="font-semibold text-gray-900 mb-4">Resources</h4>
        <ul class="space-y-3">
          <li>
            <a href="https://github.com/moneyx"
               target="_blank"
               rel="noopener noreferrer"
               class="text-gray-600 hover:text-primary transition-colors duration-200
                      relative group inline-flex items-center space-x-1">
              <span>GitHub</span>
              <ExternalLink size={12} />
              <span class="absolute left-0 bottom-0 w-0 h-0.5 bg-gradient-to-r 
                           from-purple-600 to-cyan-400 transition-all duration-300 
                           group-hover:w-full"></span>
            </a>
          </li>
          <li>
            <a href="mailto:hello@moneyx.com"
               class="text-gray-600 hover:text-primary transition-colors duration-200
                      relative group inline-block">
              Contact Us
              <span class="absolute left-0 bottom-0 w-0 h-0.5 bg-gradient-to-r 
                           from-purple-600 to-cyan-400 transition-all duration-300 
                           group-hover:w-full"></span>
            </a>
          </li>
          <li>
            <a href="mailto:minting@moneyx.com"
               class="text-gray-600 hover:text-primary transition-colors duration-200
                      relative group inline-block">
              Minting Inquiries
              <span class="absolute left-0 bottom-0 w-0 h-0.5 bg-gradient-to-r 
                           from-purple-600 to-cyan-400 transition-all duration-300 
                           group-hover:w-full"></span>
            </a>
          </li>
        </ul>
      </div>
    </div>
    
    <!-- Divider -->
    <div class="border-t border-gray-200 mb-8"></div>
    
    <!-- Bottom Section -->
    <div class="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
      <!-- Copyright -->
      <div class="text-sm text-gray-600 text-center md:text-left">
        <p>© {currentYear} Money𐆖. All rights reserved.</p>
        <p class="mt-1">
          Built with 
          <span class="text-red-500">♥</span> 
          for the decentralized future
        </p>
      </div>
      
      <!-- Social Links -->
      <div class="flex items-center space-x-4">
        {#each socialLinks as social}
          <a href={social.href}
             target="_blank"
             rel="noopener noreferrer"
             aria-label={social.label}
             class="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center
                    text-gray-600 hover:bg-primary hover:text-white 
                    transition-all duration-300 hover:scale-110 hover:-translate-y-1">
            <svelte:component this={social.icon} size={18} />
          </a>
        {/each}
      </div>
    </div>
  </div>
  
  <!-- Compliance Bar -->
  <div class="bg-gray-100 border-t border-gray-200">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
      <div class="flex flex-wrap items-center justify-center gap-4 text-xs text-gray-600">
        <div class="flex items-center space-x-1">
          <span>🇨🇭</span>
          <span>Swiss Ramp</span>
        </div>
        <span class="hidden sm:inline">•</span>
        <div class="flex items-center space-x-1">
          <Zap size={12} class="text-yellow-500" />
          <span>Instant Delivery</span>
        </div>
        <span class="hidden sm:inline">•</span>
        <div class="flex items-center space-x-1">
          <ArrowLeftRight size={12} class="text-blue-500" />
          <span>Instant Executions</span>
        </div>
        <span class="hidden sm:inline">•</span>
        <span>🌍 Global Access</span>
      </div>
    </div>
  </div>
</footer>

<!-- Back to Top Button -->
{#if showBackToTop}
  <button
    on:click={scrollToTop}
    class="fixed bottom-8 right-8 w-12 h-12 bg-primary text-white rounded-full 
           shadow-lg flex items-center justify-center hover:bg-primary-dark 
           transition-all duration-300 hover:scale-110 z-50"
    aria-label="Back to top"
  >
    <ArrowUp size={20} />
  </button>
{/if}