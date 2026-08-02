<script lang="ts">
  import { onMount } from 'svelte';
  import gsap from 'gsap';
  import { ScrollTrigger } from 'gsap/ScrollTrigger';
  import ViewportObserver from '../ViewportObserver.svelte';
  import { ChevronDown } from '@lucide/svelte';

  let element: HTMLElement;
  let intersecting: boolean;
  let openIndex: number | null = null;

  const faqs = [
   {
      question: 'How does Money𐆖 conduct audits?',
      answer: 'Money𐆖 publishes monthly bank statements that show the fiat reserves backing the issued token supply. Each statement is digitally signed or notarized so its authenticity can be verified. Private and sensitive information is redacted before publication for security, while the reserve information needed to verify 100% fiat backing at a 1:1 ratio remains visible.'
    },
    {
      question: 'How often are reserve statements published?',
      answer: 'Reserve statements are published monthly. Each statement is digitally signed or notarized so its authenticity can be independently verified.'
    },
    {
      question: 'Why are there sometimes more assets than tokens?',
      answer: 'Reserve assets can temporarily exceed the supply of 𐆖 tokens because fiat movements, provider settlements, and token issuance do not always complete at the same moment. If a transaction cannot be backed, it should be declined.'
    },
    {
      question: 'What is verified?',
      answer: 'Verification focuses on issued tokens, fiat reserves, provider balances, and settlement records. The goal is to show that Money𐆖 currencies are backed by real-world reserves.'
    },
    {
      question: 'What is the aggregated balance?',
      answer: 'The aggregated balance represents the total reserve value across connected providers and accounts. Reserves are tracked by currency so assets are not mixed between different Money𐆖 currencies.'
    },
    {
      question: 'Why should I trust the reserve statements?',
      answer: 'Statements are digitally signed or notarized and based on financial-provider data. Sensitive information is redacted for security, while the reserve figures required to verify the backing remain visible. This makes each statement independently verifiable rather than relying only on a private claim.'
    },
    {
      question: 'How can I easily deposit or withdraw fiat currencies?',
      answer: 'Use a supported ramp or CorePort flow. You can deposit, convert, and withdraw fiat currencies through Money𐆖-compatible settlement rails.'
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
  <section bind:this={element} class="py-20">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">FAQ</h2>
        <p class="text-xl text-gray-600">Frequently asked questions.</p>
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
