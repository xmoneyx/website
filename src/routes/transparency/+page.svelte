<script>
  import TransparencyHero from '$lib/components/transparency/TransparencyHero.svelte';
  import ReservesOverview from '$lib/components/transparency/ReservesOverview.svelte';
  import LiveReserves from '$lib/components/transparency/LiveReserves.svelte';
  import TransparencyCheck from '$lib/components/transparency/TransparencyCheck.svelte';
  import AuditHistory from '$lib/components/transparency/AuditHistory.svelte';
  import ProofOfReserves from '$lib/components/transparency/ProofOfReserves.svelte';
  import TransparencyFAQ from '$lib/components/transparency/TransparencyFAQ.svelte';
</script>

<svelte:head>
  <title>Transparency - Money𐆖</title>
  <meta name="description" content="Full transparency into Money𐆖 reserves. View real-time backing, audit history, and cryptographic proof of reserves." />
</svelte:head>

<TransparencyHero />
<ReservesOverview />
<LiveReserves />
<AuditHistory />
<TransparencyFAQ />
<TransparencyCheck />
<ProofOfReserves />
