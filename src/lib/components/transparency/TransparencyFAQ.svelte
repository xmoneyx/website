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
      question: 'How does Money𐆖 audit?',
      answer: 'Money𐆖 uses realtime providing of custody data from custodians to ensure the integrity of the system. Sometimes there are delays in the verification process, but it is fully transparent and auditable.'
    },
    {
      question: 'How often are audits conducted?',
      answer: 'Audits are conducted realtime, but sometimes there are delays in the verification process.'
    },
    {
      question: 'Why are there sometimes more assets than tokens?',
      answer: 'It is possible for reserve assets to temporarily exceed the supply of 𐆖 tokens. This happens because assets must be fully settled and verified before tokens are minted. This process ensures that the system remains fully collateralized at all times. If a transaction cannot be fully backed, it will be declined.'
    },
    {
      question: 'What types of audits are conducted?',
      answer: 'We conduct two main types of audits: Token issued and Aggregated Balance. Token issued audit is conducted when a token is issued, and Aggregated Balance audit is conducted when the balance is updated.'
    },
    {
      question: 'What is the Aggregated Balance and how is it calculated?',
      answer: 'The Aggregated Balance represents the total value of all reserve assets held by the custodians. It is calculated by summing all settled incoming and outgoing transfers, providing a real-time snapshot of the funds backing 𐆖 tokens. These assets are tracked per fiat currency and are not mixed with other currencies.'
    },
    {
      question: 'Why should I believe in audits?',
      answer: 'You have direct access to open banking data from the custodians. You can verify the balance in any moment.'
    },
    {
      question: 'How to easily on/off-ramp fiat currencies?',
      answer: 'The easiest way is to use available fiat on/off-ramp services. Fiat currencies can be deposited and withdrawn as 𐆖 tokens.'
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
  <section bind:this={element} class="py-20">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Audit FAQ</h2>
        <p class="text-xl text-gray-600">Questions which may be asked about audits</p>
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
