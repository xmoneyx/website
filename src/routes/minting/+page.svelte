<script>
  import MintingHero from '$lib/components/minting/MintingHero.svelte';
  import MintingProcess from '$lib/components/minting/MintingProcess.svelte';
  import MintingRequirements from '$lib/components/minting/MintingRequirements.svelte';
  import BecomeaMinter from '$lib/components/minting/BecomeaMinter.svelte';
  import Seo from '$lib/components/Seo.svelte';
</script>

<Seo
  title="Mint MoneyX STC1 Tokens | Minter Requirements"
  description="Learn how financial providers can mint MoneyX STC1 tokens backed 1:1 by fiat reserves, including the minting process and provider requirements."
  path="/minting"
  pageName="Minting"
/>

<MintingHero />
<MintingProcess />
<MintingRequirements />
<BecomeaMinter />
