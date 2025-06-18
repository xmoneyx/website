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
      answer: 'Money𐆖 is a next-generation digital currency designed to be stable, decentralized, and programmable. It combines the benefits of traditional money with the innovation of blockchain technology.'
    },
    {
      question: 'How does Money𐆖 maintain stability?',
      answer: 'Money𐆖 uses advanced algorithmic mechanisms and collateral backing to maintain price stability, ensuring consistent purchasing power over time.'
    },
    {
      question: 'Is Money𐆖 secure?',
      answer: 'Yes, Money𐆖 is built on proven blockchain technology with multi-signature security, regular audits, and transparent governance to ensure maximum security.'
    },
    {
      question: 'How fast are transactions?',
      answer: 'Money𐆖 transactions are confirmed in under 1 second on average, making it ideal for everyday payments and commercial use.'
    },
    {
      question: 'Can I use Money𐆖 for DeFi?',
      answer: 'Absolutely! Money𐆖 is fully programmable and integrates seamlessly with DeFi protocols, smart contracts, and automated payment systems.'
    },
    {
      question: 'How do I get started?',
      answer: 'You can start using Money𐆖 by visiting our platform at ping.exchange, where you can easily ramp on and off the network.'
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
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Frequently Asked Questions
        </h2>
        <p class="text-xl text-gray-600">
          Everything you need to know about Money𐆖
        </p>
      </div>
      
      <div class="space-y-4">
        {#each faqs as faq, index}
          <div class="faq-item bg-white rounded-2xl shadow-sm overflow-hidden">
            <button 
              class="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-200"
              on:click={() => toggleFAQ(index)}
            >
              <span class="text-lg font-semibold text-gray-900">{faq.question}</span>
              <ChevronDown 
                class="w-5 h-5 text-gray-500 transition-transform duration-200 {openIndex === index ? 'rotate-180' : ''}"
              />
            </button>
            {#if openIndex === index}
              <div class="px-8 pb-6">
                <p class="text-gray-600 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            {/if}
          </div>
        {/each}
      </div>
    </div>
  </section>
</IntersectionObserver>