<script lang="ts">
  import { onMount } from 'svelte';
  import gsap from 'gsap';
  import { ArrowRight, MapPin } from '@lucide/svelte';
  import ViewportObserver from './ViewportObserver.svelte';

  let element: HTMLElement;
  let intersecting: boolean;

  // Global payment hubs and their map positions
	const cities = [
		{ name: 'New York', country: 'USA', x: 18, y: 32, region: 'Americas', currency: 'USD' },
		{ name: 'London', country: 'GBR', x: 48, y: 28, region: 'Europe', currency: 'GBP' },
		{ name: 'Paris', country: 'FRA', x: 38, y: 37, region: 'Europe', currency: 'EUR' },
		{ name: 'Tokyo', country: 'JPN', x: 78, y: 32, region: 'Asia', currency: 'JPY' },
		{ name: 'Singapore', country: 'SGP', x: 72, y: 52, region: 'Asia', currency: 'SGD' },
		{ name: 'Bangkok', country: 'THA', x: 68, y: 40, region: 'Asia', currency: 'THB' },
		{ name: 'São Paulo', country: 'BRA', x: 28, y: 58, region: 'Americas', currency: 'BRL' },
		{ name: 'Sydney', country: 'AUS', x: 82, y: 62, region: 'Oceania', currency: 'AUD' },
		{ name: 'Pretoria', country: 'ZAF', x: 52, y: 56, region: 'Africa', currency: 'ZAR' },
		{ name: 'Bratislava', country: 'SVK', x: 48, y: 39.5, region: 'Europe', currency: 'EUR' },
		{ name: 'Montevideo', country: 'URY', x: 19, y: 64, region: 'Americas', currency: 'UYU' },
		{ name: 'Nuuk', country: 'GRL', x: 33, y: 30, region: 'Americas', currency: 'DKK' },
	];

	const city = Object.fromEntries(cities.map((item) => [item.name, item]));
	const citiesAlphabetically = [...cities].sort((a, b) => a.name.localeCompare(b.name, 'en'));

	const connections = [
		{ from: city['New York'], to: city['Nuuk'] },
		{ from: city['Nuuk'], to: city['London'] },
		{ from: city['New York'], to: city['Paris'] },
		{ from: city['Paris'], to: city['São Paulo'] },
		{ from: city['Paris'], to: city['Bratislava'] },
		{ from: city['Bratislava'], to: city['Bangkok'] },
		{ from: city['London'], to: city['Tokyo'] },
		{ from: city['Tokyo'], to: city['Singapore'] },
		{ from: city['Tokyo'], to: city['Bangkok'] },
		{ from: city['Singapore'], to: city['Bangkok'] },
		{ from: city['New York'], to: city['São Paulo'] },
		{ from: city['São Paulo'], to: city['Montevideo'] },
		{ from: city['Sydney'], to: city['Singapore'] },
		{ from: city['Bangkok'], to: city['Pretoria'] },
		{ from: city['Pretoria'], to: city['Bratislava'] },
	];

  // Create varied coin animations
  const coins = connections.flatMap((connection, i) => [
    {
      id: `coin-${i}-forward`,
      from: connection.from,
      to: connection.to,
      delay: Math.random() * 3,
      duration: Math.random() * 2 + 3,
      direction: 'forward'
    },
    {
      id: `coin-${i}-reverse`,
      from: connection.to,
      to: connection.from,
      delay: Math.random() * 3 + 1.5,
      duration: Math.random() * 2 + 3,
      direction: 'reverse'
    }
  ]);

  $: if (intersecting) {
    // Animate globe container
    gsap.fromTo('.globe-container',
      {
        scale: 0.9,
        opacity: 0
      },
      {
        scale: 1,
        opacity: 1,
        duration: 1,
        ease: 'power3.out'
      }
    );

    // Animate city dots
    gsap.fromTo('.city-dot',
      {
        scale: 0,
        opacity: 0
      },
      {
        scale: 1,
        opacity: 1,
        duration: 0.6,
        stagger: 0.1,
        delay: 0.5,
        ease: 'back.out(1.7)'
      }
    );

    // Animate connection lines
    gsap.fromTo('.connection-line',
      {
        strokeDasharray: '100 100',
        strokeDashoffset: 100,
        opacity: 0
      },
      {
        strokeDashoffset: 0,
        opacity: 0.4,
        duration: 2,
        stagger: 0.2,
        delay: 1,
        ease: 'power2.inOut'
      }
    );

    // Animate coins with varied timing
    coins.forEach(coin => {
      const coinElement = document.querySelector(`#${coin.id}`);
      if (coinElement) {
        gsap.set(coinElement, {
          x: coin.from.x,
          y: coin.from.y,
          opacity: 0,
          scale: 0
        });

        const tl = gsap.timeline({
          repeat: -1,
          delay: coin.delay + 2
        });

        tl.to(coinElement, {
          opacity: 1,
          scale: 1,
          duration: 0.3,
          ease: 'back.out(1.7)'
        })
        .to(coinElement, {
          x: coin.to.x,
          y: coin.to.y,
          duration: coin.duration,
          ease: 'power2.inOut'
        })
        .to(coinElement, {
          opacity: 0,
          scale: 0,
          duration: 0.3,
          ease: 'power2.in'
        })
        .to({}, { duration: Math.random() * 2 + 1 });
      }
    });
  }
</script>

<ViewportObserver {element} bind:intersecting>
  <section bind:this={element} class="py-20 bg-gradient-to-b from-white to-gray-50">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="text-4xl font-bold mb-4">
          Global Reach
        </h2>

        <p class="text-xl text-gray-600 max-w-2xl mx-auto">
          A constellation of Money<span class="font-monetary">𐆖</span> flows across the Settlement Network.
        </p>
      </div>

      <!-- Globe Visualization -->
      <div class="globe-container relative max-w-6xl mx-auto mb-12">
        <div class="relative bg-gradient-to-br from-blue-50 to-cyan-50 rounded-3xl p-4 sm:p-6
                    shadow-xl border border-gray-100 overflow-hidden">

          <!-- World Map SVG -->
          <div class="relative">
            <svg viewBox="10 20 80 48" class="w-full h-[21rem]">
              <!-- Background grid -->
              <defs>
                <pattern id="grid" width="5" height="5" patternUnits="userSpaceOnUse">
                  <path d="M 5 0 L 0 0 0 5" fill="none" stroke="#e5e7eb" stroke-width="0.2" opacity="0.3"/>
                </pattern>

                <!-- Coin gradient -->
                <radialGradient id="coinGradient" cx="50%" cy="30%" r="50%">
                  <stop offset="0%" style="stop-color:#FFD700;stop-opacity:1" />
                  <stop offset="70%" style="stop-color:#FFA500;stop-opacity:1" />
                  <stop offset="100%" style="stop-color:#FF8C00;stop-opacity:1" />
                </radialGradient>
              </defs>
              <rect width="100" height="70" fill="url(#grid)" />

              <!-- Connection lines with proper blue color -->
              <g class="connection-lines">
                {#each connections as connection, i}
                  <line
                    class="connection-line"
                    x1={connection.from.x}
                    y1={connection.from.y}
                    x2={connection.to.x}
                    y2={connection.to.y}
                    stroke="#3B82F6"
                    stroke-width="0.5"
                    fill="none"
                    opacity="0"
                  />
                {/each}
              </g>

              <!-- Animated coins -->
              <g class="coins">
                {#each coins as coin}
                  <g id={coin.id} class="coin" opacity="0">
                    <!-- Coin shadow -->
                    <circle
                      cx="0.1"
                      cy="0.1"
                      r="1"
                      fill="rgba(0,0,0,0.1)"
                    />
                    <!-- Main coin -->
                    <circle
                      cx="0"
                      cy="0"
                      r="1"
                      fill="url(#coinGradient)"
                      stroke="#FFD700"
                      stroke-width="0.1"
                    />
                    <!-- Coin symbol -->
                    <text
                      x="0"
                      y="0.3"
                      text-anchor="middle"
                      font-size="1.2"
                      font-weight="bold"
                      fill="#8B4513"
                    >
                      <span class="font-monetary">𐆖</span>
                    </text>
                  </g>
                {/each}
              </g>

              <!-- City dots with proper blue color -->
              {#each cities as city, i}
                <g class="city-dot">
                  <!-- Main dot with blue color -->
                  <circle
                    cx={city.x}
                    cy={city.y}
                    r="1.8"
                    fill="#3B82F6"
                    class="shadow-lg"
                  />
                  <!-- City label -->
                  <text
                    x={city.x}
                    y={city.y - 4}
                    text-anchor="middle"
                    font-size="3"
                    font-weight="500"
                    fill="#374151"
                  >
                    {city.name}
                  </text>
                </g>
              {/each}
            </svg>
          </div>

          <!-- Stats overlay -->
          <div class="absolute top-6 right-6 bg-white/90 backdrop-blur-sm rounded-lg p-4 shadow-lg">
            <div class="text-sm text-gray-600 mb-1">Forex</div>
            <div class="text-2xl font-bold text-primary">700+</div>
            <div class="text-xs text-gray-500">Forex Pairs</div>
          </div>
        </div>

        <!-- City Legend with Currency Codes -->
        <div class="mt-8 grid grid-cols-2 md:grid-cols-3 gap-4">
          {#each citiesAlphabetically as city}
            <div class="flex items-center space-x-2 text-sm text-gray-600">
              <MapPin size={14} class="text-primary" />
              <span class="font-medium">{city.name} / {city.country} ({city.currency})</span>
            </div>
          {/each}
        </div>
      </div>

      <!-- Features Grid -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div class="text-center p-6 bg-white rounded-xl shadow-sm border border-gray-100">
          <div class="text-3xl font-bold text-primary mb-2">24/7/365</div>
          <div class="text-gray-600">High Availability</div>
        </div>
        <div class="text-center p-6 bg-white rounded-xl shadow-sm border border-gray-100">
          <div class="text-3xl font-bold text-primary mb-2">Monthly signed</div>
          <div class="text-gray-600">Reserves Verification</div>
        </div>
        <div class="text-center p-6 bg-white rounded-xl shadow-sm border border-gray-100">
          <div class="text-3xl font-bold text-primary mb-2">Offline and Online</div>
          <div class="text-gray-600">Delivery</div>
        </div>
      </div>

      <!-- CTA -->
      <div class="text-center">
        <a href="/rates"
           class="btn-primary inline-flex items-center space-x-2 group shadow-lg">
          <span>Show Fx Rates</span>
          <ArrowRight size={20} class="transition-transform group-hover:translate-x-1" />
        </a>
      </div>
    </div>
  </section>
</ViewportObserver>
