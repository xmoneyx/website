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
      answer: 'Money𐆖 uses an advanced fingerprint auditing system that operates independently of traditional manual audits. Instead of relying on third-party attestations, it generates cryptographic fingerprints from verifiable financial proofs—such as bank statements, transaction records, or other identifiers not in the custody (SEPA, SWIFT, ACH, etc.). Each proof is uniquely identified using data like message IDs, account ID, or transaction IDs directly from the source. These identifiers are transformed into fingerprints and bundled with metadata, such as timestamps and origin details. The resulting data packets are published and can be traced back to their source via the fingerprint, ensuring tamper-evident, verifiable backing for every 𐆖 token in circulation.'
    },
    {
      question: 'How often are audits conducted?',
      answer: 'Audits are conducted every 5 minutes, though minor delays may occur. To ensure full backing, no token is issued before the corresponding funds are delivered. The risk of chargeback is borne by the minter entity, which must secure its own issuance.'
    },
    {
      question: 'Why are there sometimes more assets than tokens?',
      answer: 'It is possible for reserve assets to temporarily exceed the supply of 𐆖 tokens. This happens because assets must be fully settled and verified before tokens are minted. This process ensures that the system remains fully collateralized at all times. If a transaction cannot be fully backed, it will be declined.'
    },
    {
      question: 'What types of audits are conducted?',
      answer: 'We conduct two main types of audits: Custodial and Balance (Summary). Custodial audits verify reserves held with the custodians by checking and fingerprinting the balance during each cycle. Balance audits verify total reserve amounts against official records, such as bank statements and transaction histories. Custodial audit consist of all custodial assets per currency from all sources and you will get breakdown while verification.'
    },
    {
      question: 'What is the Aggregated Balance and how is it calculated?',
      answer: 'The Aggregated Balance represents the total value of all reserve assets held by the custodians. It is calculated by summing all settled incoming and outgoing transfers, providing a real-time snapshot of the funds backing 𐆖 tokens. These assets are tracked per fiat currency and are not mixed with other currencies, although they may also be held in digital form. The aggregated balance is represented by a special fingerprint, which consists of all custodial fingerprints combined. All fingerprints are available for verification in the Transparency Check section.'
    },
    {
      question: 'What is the structure of the fingerprints?',
      answer: 'The fingerprint is a unique identifier for each balance, not relying on us, but connected directly to the custodial ID. There is a "main" aggregated fingerprint for all balances, and a fingerprint for each custodial service, organized in a tree structure. The aggregated fingerprint is based on all IDs from the tree. This ensures that the fingerprint cannot be manipulated by adding or removing IDs from the structure.'
    },
    {
      question: 'Why should I believe in fingerprint audits?',
      answer: 'The fingerprint-based audits provide a higher level of assurance because every issued 𐆖 token is backed by a traceable financial proof. This creates a transparent and verifiable system where you can confirm the integrity of the reserves yourself by searching for any fingerprint in the Transparency Check section.'
    },
    {
      question: 'What if I have doubts about a fingerprint?',
      answer: 'If you have questions about a specific fingerprint, a manual investigation can be conducted. Transaction records are stored on-demand and are available for download. Please note that no personal data is stored, and such data is not available for download. For assistance, contact our support team at audit@moneyx.forex. Please note that a fee of 1,000 USD𐆖 is charged for each fingerprint investigation.',
      note: 'You can download the <a href="/documents/moneyx-report.pdf" target="_blank" rel="noopener">Money𐆖 Report Template</a> to see the fields and descriptions that will be provided.'
    },
    {
      question: 'Do we use a minting pool?',
      answer: 'No, a minting pool is not used. Instead, a special algorithm is used to mint the required amount of 𐆖 tokens on demand. This algorithm ensures that the system remains fully collateralized at all times. In contrast to other currencies, which are pre-minted and then distributed, we minimize custody risk by minting directly. The circulating balance is always equal to the total balance of tokens.'
    },
    {
      question: 'How to easily on/off-ramp fiat currencies?',
      answer: 'The easiest way is to use available fiat on/off-ramp services. Fiat currencies can be deposited and withdrawn as 𐆖 tokens. If larger amounts are required, please contact our support team at contact@moneyx.forex for assistance. Please note that a CorePass check will be conducted, and you will need to prepare your operational account with all required documents (KYC, PoA, contact details, etc.); AML, PEP, etc. checks will also be conducted. The right to reject any deposit that does not meet risk management criteria is reserved.'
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
                {#if faq.note}
                  <p class="text-gray-600 mt-4">
                    {@html faq.note}
                  </p>
                {/if}
              </div>
            {/if}
          </div>
        {/each}
      </div>
    </div>
  </section>
</IntersectionObserver>
