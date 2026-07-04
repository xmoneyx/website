<script lang="ts">
	import { ExternalLink, Scale } from '@lucide/svelte';
	import { activeCurrencies } from '$lib/data/currencies';

	function symbolParts(text: string) {
		return text.split('𐆖');
	}
</script>

<section class="py-20 bg-white">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<div class="mb-12">
			<h2 class="text-3xl font-bold mb-2">Balancer</h2>
			<p class="text-gray-600">Signed reserve reports.</p>
		</div>

		<div class="mb-12 flex flex-col items-stretch gap-6 lg:flex-row lg:flex-wrap lg:justify-center">
			{#each activeCurrencies as reserve}
				<div class="bg-gradient-to-b from-gray-50 to-white rounded-2xl p-6 border border-gray-200 shadow-lg lg:w-[calc((100%-3rem)/3)]">
					<div class="flex items-center justify-between mb-8">
						<h3 class="text-2xl font-bold text-gray-900">
							{#each symbolParts(reserve.name) as part, partIndex}
								{part}{#if partIndex < symbolParts(reserve.name).length - 1}<span class="font-monetary">𐆖</span>{/if}
							{/each}
						</h3>
						<Scale size={26} class="text-primary" />
					</div>

					<div class="bg-green-50 border border-green-200 rounded-xl p-4 mb-6">
						<div class="flex items-center justify-between">
							<span class="text-sm font-semibold text-green-700">Backing ratio</span>
							<span class="text-2xl font-bold text-green-600">1:1</span>
						</div>
						<div class="mt-2 text-xs text-green-600">
							Each digital token is backed by an equivalent fiat reserve.
						</div>
					</div>

					{#if reserve.reportUrl}
						<a
							href={reserve.reportUrl}
							target="_blank"
							rel="noopener"
							class="btn-primary inline-flex w-full items-center justify-center gap-2"
						>
							<span>View Reports</span>
							<ExternalLink size={16} />
						</a>
					{:else}
						<button
							type="button"
							disabled
							class="inline-flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-lg border border-gray-200 bg-gray-100 px-4 py-3 font-semibold text-gray-400"
						>
							<span>View Reports</span>
							<ExternalLink size={16} />
						</button>
					{/if}
				</div>
			{/each}
		</div>

		<div class="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 border border-gray-200">
			<h4 class="text-2xl font-bold text-center mb-6 text-gray-900">
				Understanding the Balancer
			</h4>

			<div class="grid grid-cols-1 md:grid-cols-2 gap-8">
				<div class="flex items-start space-x-4">
					<div class="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
						<span class="text-white text-2xl">α</span>
					</div>
					<div>
						<h5 class="font-bold text-gray-900 mb-2">Asset Reserves</h5>
						<p class="text-gray-600 text-sm leading-relaxed">
							Asset reserves represent the total value of assets held to back digital tokens. Reserve balances can be distributed across multiple CSN providers for faster customer processing, and some funds may still be in transit while settlement completes.
						</p>
					</div>
				</div>

				<div class="flex items-start space-x-4">
					<div class="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
						<span class="text-white text-2xl font-monetary">𐆖</span>
					</div>
					<div>
						<h5 class="font-bold text-gray-900 mb-2">Digital Tokens</h5>
						<p class="text-gray-600 text-sm leading-relaxed">
							These are the digital tokens circulating on the blockchain. Each Money<span class="font-monetary">𐆖</span> token represents exactly one unit of its corresponding underlying fiat asset and may be distributed across multiple blockchain layers.
						</p>
					</div>
				</div>
			</div>

		</div>
	</div>
</section>
