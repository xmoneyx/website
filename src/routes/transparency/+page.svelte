<script>
  import TransparencyHero from '$lib/components/transparency/TransparencyHero.svelte';
  import ReservesOverview from '$lib/components/transparency/ReservesOverview.svelte';
  import LiveReserves from '$lib/components/transparency/LiveReserves.svelte';
  import TransparencyCheck from '$lib/components/transparency/TransparencyCheck.svelte';
  import ProofOfReserves from '$lib/components/transparency/ProofOfReserves.svelte';
  import Seo from '$lib/components/Seo.svelte';
</script>

<Seo
  title="MoneyX Reserves and Transparency | Proof of Reserves"
  description="Verify MoneyX reserves with live backing data, signed reserve reports, blockchain supply records, audit history, and proof-of-reserves details."
  path="/transparency"
  pageName="Transparency"
/>

<TransparencyHero />
<ReservesOverview />
<LiveReserves />
<TransparencyCheck />
<ProofOfReserves />
