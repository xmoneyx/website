<script lang="ts">
  import { ArrowRight } from '@lucide/svelte';
  import { page } from '$app/state';
</script>

<section class="py-20 bg-white">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="max-w-4xl mx-auto text-center">
      <h2 class="text-4xl font-bold mb-8 text-gray-900">
        What is <span class="gradient-text font-monetary">𐆖</span> in Money?
      </h2>

      <p class="text-xl text-gray-600 leading-relaxed mb-8">
        Money<span class="font-monetary">𐆖</span> is a decentralized, unstoppable payment system backed by real-world fiat through multi-source bank connections and the PayTo Alliance. Each token (e.g.: USD<span class="font-monetary">𐆖</span>) is programmable, allowing secure and transparent issuance tied to verified fiat reserves. Trust is based on fiat reserves, and you can withdraw 100% of funds at any time.
      </p>

      <a href={page.data.rampUrl}
          target="_blank"
          rel="noopener"
          class="btn-primary">
        <span>Ramp&nbsp;<span class="font-monetary">𐆖</span></span>
      </a>
    </div>
  </div>
</section>
