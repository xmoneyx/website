<script>
  import MintingHero from '$lib/components/minting/MintingHero.svelte';
  import MintingProcess from '$lib/components/minting/MintingProcess.svelte';
  import MintingRequirements from '$lib/components/minting/MintingRequirements.svelte';
  import BecomeaMinter from '$lib/components/minting/BecomeaMinter.svelte';
</script>

<svelte:head>
  <title>Minting - Money𐆖</title>
  <meta name="description" content="Mint fresh Money𐆖 with digitally audited collateral, verified by time-stamped cryptographic fingerprints." />
</svelte:head>

<MintingHero />
<MintingProcess />
<MintingRequirements />
<BecomeaMinter />