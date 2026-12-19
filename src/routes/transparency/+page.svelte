<script>
  import TransparencyHero from '#lib/components/transparency/TransparencyHero.svelte';
  import ReservesOverview from '#lib/components/transparency/ReservesOverview.svelte';
  import LiveReserves from '#lib/components/transparency/LiveReserves.svelte';
  import ProofOfReserves from '#lib/components/transparency/ProofOfReserves.svelte';
  import Seo from '#lib/components/Seo.svelte';
</script>

<Seo
  title="MoneyX Reserves and Transparency | Proof of Reserves"
  description="Explore MoneyX reserves, live circulating supply, blockchain records, and proof-of-reserves details."
  path="/transparency"
  pageName="Transparency"
  imagePath="/social/transparency.png"
/>

<TransparencyHero />
<ReservesOverview />
<LiveReserves />
<ProofOfReserves />
