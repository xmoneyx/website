<script lang="ts">
  import { onMount } from 'svelte';
  import gsap from 'gsap';
  import { ScrollTrigger } from 'gsap/ScrollTrigger';
  import IntersectionObserver from 'svelte-intersection-observer/IntersectionObserver.svelte';
  import { ChevronDown } from 'lucide-svelte';

  let element: HTMLElement;
  let intersecting: boolean;
  let openIndex: number | null = null;

  const faqs = [
    {
      question: 'What is Money𐆖?',
      answer: 'Money𐆖 is a next-generation digital currency designed to be stable, decentralized, and programmable. It combines the benefits of traditional money with the innovation of blockchain technology. Unlike CBDCs, Money𐆖 is not state-issued; it is a community-driven, permissionless, and open-source project. Important difference is that these tokens are programmable and can be used as a stable store of value, and as a medium of exchange.'
    },
    {
      question: 'How does Money𐆖 audit?',
      answer: 'Money𐆖 uses an advanced fingerprint auditing system that operates independently of traditional manual audits. Instead of relying on third-party attestations, it generates cryptographic fingerprints from verifiable financial proofs—such as bank statements, transaction records, or other identifiers not in the custody (SEPA, SWIFT, ACH, etc.). Each proof is uniquely identified using data like message IDs, account ID, or transaction IDs directly from the source. These identifiers are transformed into fingerprints and bundled with metadata, such as timestamps and origin details. The resulting data packets are published and can be traced back to their source via the fingerprint, ensuring tamper-evident, verifiable backing for every 𐆖 token in circulation.'
    },
    {
      question: 'How risky is the Money𐆖 system?',
      answer: 'While Money𐆖 is designed to be stable, it is not entirely risk-free. Automated fingerprint-based audits help prevent manipulation, and all markets are backed 1:1. However, due to the decentralized nature of the system, third parties may offer different prices or may choose not to convert back to fiat. Please, note that digital alternatives of fiat currencies are also operated with - such as stables or CBDCs.'
    },
    {
      question: 'Are Money𐆖 tokens considered securities?',
      answer: 'We believe Money𐆖 tokens are not securities. In April 2025, the U.S. Securities and Exchange Commission (SEC) issued a statement on stablecoins, confirming that, as described, the offer and sale of "Covered Stablecoins" do not constitute securities under the Securities Act of 1933 or the Securities Exchange Act of 1934.'
    },
    {
      question: 'Which blockchains is Money𐆖 available on?',
      answer: 'Money𐆖 currently operates on the Core Blockchain and within its ecosystem. If you are interested in expanding support to other platforms, please contact us.'
    },
    {
      question: 'Where can Money𐆖 be used?',
      answer: 'You can start using Money𐆖 by on-ramping it through supported platforms, then transferring it or paying for services at participating merchants. Its reach can also be expanded to support additional fiat currencies or to assist in the creation of CBDC tokens within established infrastructure.'
    },
    {
      question: 'Can I deposit other fiat currency than settlement equivalent?',
      answer: 'Yes, you can deposit fiat currencies other than the settlement currency. However, you will be charged a fee for the conversion. Official exchange rates are used for the conversion, and additional fees will be applied. Please refer to the "Fx Rates" section for more information. The right to reject any deposit that does not meet risk management criteria is reserved.'
    },
    {
      question: 'Can we mint CBDCs?',
      answer: 'Yes, CBDCs can be minted. The platform can connect directly to the central bank of the country where the token is issued. CBDCs can be minted on demand, and the minting process is fully transparent and auditable. The CBDC minting service is offered as either a high-availability cloud solution or an on-premise solution. Each CBDC provider receives a unique fingerprint prefix for their minting process, in accordance with ISO 3166-1 alpha-3 (countries outside the standard will be assigned a custom prefix). The currency symbol and its parameters are fully customizable.'
    }
  ];

  onMount(() => {
    gsap.registerPlugin(ScrollTrigger);
  });

  $: if (intersecting) {
    gsap.from('.faq-item', {
      y: 30,
      opacity: 0,
      duration: 0.6,
      stagger: 0.1,
      ease: 'power3.out'
    });
  }

  function toggleFAQ(index: number) {
    openIndex = openIndex === index ? null : index;
  }
</script>

<IntersectionObserver {element} bind:intersecting>
  <section bind:this={element} class="py-20 bg-gray-50">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
        <p class="text-xl text-gray-600">Questions which may be asked about Money𐆖</p>
      </div>

      <div class="space-y-4">
        {#each faqs as faq, index}
          <div class="faq-item bg-white rounded-2xl shadow-sm overflow-hidden">
            <button class="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-200 cursor-pointer" on:click={() => toggleFAQ(index)}>
              <span class="text-lg font-semibold text-gray-900">{faq.question}</span>
              <ChevronDown class="w-5 h-5 text-gray-500 transition-transform duration-200 {openIndex === index ? 'rotate-180' : ''}" />
            </button>
            {#if openIndex === index}
              <div class="px-8 py-6">
                <p class="text-gray-600 leading-relaxed">{faq.answer}</p>
              </div>
            {/if}
          </div>
        {/each}
      </div>
    </div>
  </section>
</IntersectionObserver>
