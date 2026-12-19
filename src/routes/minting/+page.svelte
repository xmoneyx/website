<script>
  import MintingHero from '#lib/components/minting/MintingHero.svelte';
  import MintingProcess from '#lib/components/minting/MintingProcess.svelte';
  import MintingRequirements from '#lib/components/minting/MintingRequirements.svelte';
  import BecomeaMinter from '#lib/components/minting/BecomeaMinter.svelte';
  import Seo from '#lib/components/Seo.svelte';
</script>

<Seo
  title="Mint MoneyX STC Tokens | Minter Requirements"
  description="Learn how financial providers can mint MoneyX tokens under the Stable Token Class framework, including STC classifications, the minting process, and provider requirements."
  path="/minting"
  pageName="Minting"
  imagePath="/social/minting.png"
/>

<MintingHero />
<MintingProcess />
<MintingRequirements />
<BecomeaMinter />
