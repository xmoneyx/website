<script lang="ts">
  import { onMount } from 'svelte';
  import gsap from 'gsap';
  import { ScrollTrigger } from 'gsap/ScrollTrigger';
  import ViewportObserver from './ViewportObserver.svelte';
  import { ChevronDown } from '@lucide/svelte';

  let element: HTMLElement;
  let intersecting: boolean;
  let openIndex: number | null = null;

  const faqs: Array<{ id?: string; question: string; answer: string }> = [
    {
      question: 'What is Money𐆖?',
      answer: 'Money𐆖 is a decentralized, unstoppable payment system for fiat-backed digital currencies. It is built on the Core Settlement Network and the PayTo Alliance toolkit, connecting banking systems, financial providers, and digital wallets through a shared settlement layer.'
    },
    {
      question: 'What is the Stable Token Class framework?',
      answer: 'The Stable Token Class (STC) framework categorizes tokens by how their reserves are held and redeemed. STC1 tokens are backed 1:1 by matching fiat held in bank accounts. STC2 tokens are fiat-backed, but their reserves may also include Treasury bills, money market funds, or other permitted reserve assets. STC3 tokens are backed by non-fiat assets and cannot be redeemed directly for the corresponding fiat currency.'
    },
    {
      question: 'What reserve information can I check?',
      answer: 'The Transparency page shows each currency’s Stable Token Class, stated backing ratio, circulating supply, and Reserve Checkpoint. The checkpoint displays the latest declared fiat balance available for that currency. It is a point-in-time figure, not an independent verification of the account balance or a guarantee of 1:1 backing.'
    },
    {
      question: 'How risky is the Money𐆖 system?',
      answer: 'Money𐆖 is designed around fiat reserves and settlement transparency, but it still faces operational, provider, and settlement risks. A declared fiat balance is a point-in-time figure and may differ from the final settled amount.'
    },
    {
      question: 'Which blockchains support Money𐆖?',
      answer: 'Money𐆖 currently operates in the Core ecosystem. The architecture is designed around Core ID, Core Settlement, and the PayTo Alliance toolkit, with room for additional integrations where needed.'
    },
    {
      question: 'Where can Money𐆖 be used?',
      answer: 'Money𐆖 can be used in applications that implement the PayTo protocol, with online or offline connectivity. It can support transfers, settlement, card-based flows through CryptoCard functionality, and financial-provider interoperability through ORIC addresses.'
    },
    {
      question: 'Can I deposit a fiat currency other than the settlement currency?',
      answer: 'Yes. Fiat currencies can be converted into the settlement equivalent using official exchange rates and applicable fees. The final amount depends on the rate, currency, and risk checks used by the financial provider.'
    },
    {
      question: 'Can Money𐆖 be used to mint CBDCs?',
      answer: 'Yes. The same settlement and minting model can support CBDC-style currencies when a qualified issuer or authority is connected. Currency parameters, identifiers, and issuance rules can be configured for the required use case.'
    },
    {
      id: 'reserve-checkpoint',
      question: 'What is the Reserve Checkpoint?',
      answer: 'The Reserve Checkpoint displays the latest declared fiat balance available for a Money𐆖 currency at the time of the checkpoint. It is not updated in real time. Some amounts may be omitted while transfers are being processed, while others may appear before the corresponding digital funds are released. Treat it as an indicative snapshot, not an independent verification of the account balance.'
    },
    {
      id: 'can-digital-funds-be-blocked',
      question: 'Can digital funds be blocked?',
      answer: "Money𐆖 tokens have no built-in feature to blacklist addresses or freeze funds. A wallet or financial provider may apply its own access rules, but those rules are separate from the token's programmed controls."
    }
  ];

  onMount(() => {
    gsap.registerPlugin(ScrollTrigger);
    const hash = window.location.hash.slice(1);
    const linkedIndex = faqs.findIndex((faq) => faq.id === hash);
    if (linkedIndex !== -1) openIndex = linkedIndex;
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

  function symbolParts(text: string) {
    return text.split('𐆖');
  }
</script>

<ViewportObserver {element} bind:intersecting>
  <section bind:this={element} class="bg-gray-50 pb-20 pt-32">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h1 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h1>
        <p class="text-xl text-gray-600">Answers to common questions about Money<span class="font-monetary">𐆖</span>.</p>
      </div>

      <div class="space-y-4">
        {#each faqs as faq, index}
          <div id={faq.id} class="faq-item scroll-mt-24 bg-white rounded-2xl shadow-sm overflow-hidden">
            <button class="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-200 cursor-pointer" on:click={() => toggleFAQ(index)}>
              <span class="text-lg font-semibold text-gray-900">
                {#each symbolParts(faq.question) as part, partIndex}
                  {part}{#if partIndex < symbolParts(faq.question).length - 1}<span class="font-monetary">𐆖</span>{/if}
                {/each}
              </span>
              <ChevronDown class="w-5 h-5 text-gray-500 transition-transform duration-200 {openIndex === index ? 'rotate-180' : ''}" />
            </button>
            {#if openIndex === index}
              <div class="px-8 py-6">
                <p class="text-gray-600 leading-relaxed">
                  {#each symbolParts(faq.answer) as part, partIndex}
                    {part}{#if partIndex < symbolParts(faq.answer).length - 1}<span class="font-monetary">𐆖</span>{/if}
                  {/each}
                </p>
              </div>
            {/if}
          </div>
        {/each}
      </div>
    </div>
  </section>
</ViewportObserver>
