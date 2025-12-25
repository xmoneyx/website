<script>
  import TransparencyHero from '$lib/components/transparency/TransparencyHero.svelte';
  import ReservesOverview from '$lib/components/transparency/ReservesOverview.svelte';
  import LiveReserves from '$lib/components/transparency/LiveReserves.svelte';
  import TransparencyCheck from '$lib/components/transparency/TransparencyCheck.svelte';
  import ProofOfReserves from '$lib/components/transparency/ProofOfReserves.svelte';
  import TransparencyFAQ from '$lib/components/transparency/TransparencyFAQ.svelte';
</script>

<svelte:head>
  <title>Transparency - MoneyX</title>
  <meta name="description" content="Full transparency into MoneyX reserves. View real-time backing, audit history, and cryptographic proof of reserves." />
</svelte:head>

<TransparencyHero />
<ReservesOverview />
<LiveReserves />
<TransparencyFAQ />
<TransparencyCheck />
<ProofOfReserves />
