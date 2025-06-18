<script lang="ts">
  import { ChevronDown } from 'lucide-svelte';
  import IntersectionObserver from 'svelte-intersection-observer/IntersectionObserver.svelte';
  import gsap from 'gsap';
  
  let element: HTMLElement;
  let intersecting: boolean;
  let openIndex: number | null = null;
  
  const faqs = [
    {
      question: 'How often are reserves audited?',
      answer: 'Our reserves are audited monthly by independent third-party auditors. Additionally, we provide real-time transparency through our live reserve dashboard that updates every 30 seconds.'
    },
    {
      question: 'What types of assets back Money𐆖?',
      answer: 'Money𐆖 is backed by a combination of cash and cash equivalents (60%), government bonds (30%), and high-grade digital assets (10%). All backing assets are held in segregated accounts.'
    },
    {
      question: 'Can I verify the proof of reserves myself?',
      answer: 'Yes! We provide cryptographic proof of reserves using Merkle trees. You can verify your holdings are included in our reserves using our verification tool and the provided cryptographic fingerprints.'
    },
    {
      question: 'What happens if reserves fall below 100%?',
      answer: 'Our system maintains a minimum 105% collateralization ratio. If reserves approach 100%, automatic mechanisms halt new minting and alert our risk management team to restore proper backing levels.'
    },
    {
      question: 'Who are your auditors?',
      answer: 'We work with leading blockchain auditing firms including CryptoAudit AG and ChainSecurity, as well as traditional financial auditors. All audit reports are publicly available with cryptographic verification.'
    },
    {
      question: 'How is the real-time data verified?',
      answer: 'Our real-time reserve data is verified through multiple independent oracles that cross-reference bank statements, custody reports, and blockchain data to ensure accuracy and prevent manipulation.'
    }
  ];
  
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
          Transparency FAQ
        </h2>
        <p class="text-xl text-gray-600">
          Common questions about our reserve backing and verification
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