<script lang="ts">
  import { onMount } from 'svelte';
  import gsap from 'gsap';
  import { ScrollTrigger } from 'gsap/ScrollTrigger';
  import ViewportObserver from './ViewportObserver.svelte';
  import { ChevronDown } from '@lucide/svelte';

  let element: HTMLElement;
  let intersecting: boolean;
  let openIndex: number | null = null;

  const faqs = [
    {
      question: 'What is Money𐆖?',
      answer: 'Money𐆖 is a decentralized, unstoppable payment system for fiat-backed digital currencies. It is built on the Core Settlement Network and the PayTo Alliance toolkit, connecting banking systems, financial providers, and digital wallets through a shared settlement layer.'
    },
    {
      question: 'What is the Stable Token Class framework?',
      answer: 'The Stable Token Class (STC) framework categorizes tokens by how their reserves are held and redeemed. STC1 tokens are backed 1:1 by matching fiat held in bank accounts. STC2 tokens are fiat-backed, but their reserves may also include Treasury bills, money market funds, or other permitted reserve assets. STC3 tokens are backed by non-fiat assets and cannot be redeemed directly for the corresponding fiat currency.'
    },
    {
      question: 'How does Money𐆖 audit?',
      answer: 'Money𐆖 publishes monthly bank statements that show the fiat reserves backing the issued token supply. Each statement is digitally signed or notarized so its authenticity can be verified. Private and sensitive information is redacted before publication for security, while the reserve information needed to verify 100% fiat backing at a 1:1 ratio remains visible.'
    },
    {
      question: 'How risky is the Money𐆖 system?',
      answer: 'Money𐆖 is designed around fiat reserves and settlement transparency, but every financial system has operational and provider risk. The goal is to keep funds withdrawable, auditable, and interoperable between fiat and digital rails.'
    },
    {
      question: 'Which blockchains is Money𐆖 available on?',
      answer: 'Money𐆖 currently operates in the Core ecosystem. The architecture is designed around Core ID, Core Settlement, and the PayTo Alliance toolkit, with room for additional integrations where needed.'
    },
    {
      question: 'Where can Money𐆖 be used?',
      answer: 'Money𐆖 can be used in applications that implement the PayTo protocol, with online or offline connectivity. It can support transfers, settlement, card-based flows through CryptoCard functionality, and financial-provider interoperability through ORIC addresses.'
    },
    {
      question: 'Can I deposit other fiat currency than settlement equivalent?',
      answer: 'Yes. Fiat currencies can be converted into the settlement equivalent using official exchange rates and applicable fees. The final amount depends on the rate, currency, and risk checks used by the financial provider.'
    },
    {
      question: 'Can we mint CBDCs?',
      answer: 'Yes. The same settlement and minting model can support CBDC-style currencies when a qualified issuer or authority is connected. Currency parameters, identifiers, and issuance rules can be configured for the required use case.'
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

  function symbolParts(text: string) {
    return text.split('𐆖');
  }
</script>

<ViewportObserver {element} bind:intersecting>
  <section bind:this={element} class="py-20 bg-gray-50">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
        <p class="text-xl text-gray-600">Frequently asked questions about Money<span class="font-monetary">𐆖</span>.</p>
      </div>

      <div class="space-y-4">
        {#each faqs as faq, index}
          <div class="faq-item bg-white rounded-2xl shadow-sm overflow-hidden">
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
