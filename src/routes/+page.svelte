<script>
  import Hero from '$lib/components/Hero.svelte';
  import CoreFunctions from '$lib/components/CoreFunctions.svelte';
  import WhatIsMoney from '$lib/components/WhatIsMoney.svelte';
  import WhyDenarius from '$lib/components/WhyDenarius.svelte';
  import DeliverySpeed from '$lib/components/DeliverySpeed.svelte';
  import GlobalReach from '$lib/components/GlobalReach.svelte';
  import Features from '$lib/components/Features.svelte';
  import Stats from '$lib/components/Stats.svelte';
  import FAQ from '$lib/components/FAQ.svelte';
</script>

<svelte:head>
  <title>Money𐆖 - Stable, Decentralized, Programmable</title>
  <meta name="description" content="Money𐆖 is a decentralized payment system backed by real-world fiat through multi-source proof-of-ownership." />
</svelte:head>

<Hero />
<div id="platform">
  <CoreFunctions />
  <WhatIsMoney />
  <WhyDenarius />
  <Features />
  <DeliverySpeed />
  <GlobalReach />
</div>
<div id="transparency">
  <Stats />
</div>
<FAQ />