<script lang="ts">
	import ICAN from '@blockchainhub/ican';
	import {
		Check,
		BookOpenText,
		Copy,
		ExternalLink,
		Globe2,
		Info,
		Scale,
		ScrollText
	} from '@lucide/svelte';
	import { onDestroy, onMount } from 'svelte';
	import { activeCurrencies } from '$lib/data/currencies';
	import { withUtmSource } from '$lib/utils/external-url';

	let copiedAddress = '';
	let copyErrorAddress = '';
	let copyStatusTimer: ReturnType<typeof setTimeout> | undefined;
	let circulatingSupplies: Record<string, number | null | undefined> = {};

	const CORE_API_URL = 'https://core.exposed';

	const stcDescriptions: Record<NonNullable<(typeof activeCurrencies)[number]['stc']>, string> = {
		1: 'Stable Token Class 1 — tokens backed 1:1 by fiat held in bank accounts.',
		2: 'Stable Token Class 2 — conventional fiat-backed stablecoins whose reserves may include Treasury bills, money market funds, or other permitted reserve assets.',
		3: 'Stable Token Class 3 — tokens backed by non-fiat reserves that cannot be redeemed directly for the corresponding currency.'
	};

	const sortedActiveCurrencies = [...activeCurrencies].sort((a, b) => {
		if (Boolean(a.isOnboarding) !== Boolean(b.isOnboarding)) {
			return a.isOnboarding ? 1 : -1;
		}

		return a.name.localeCompare(b.name);
	});

	function symbolParts(text: string) {
		return text.split('𐆖');
	}

	function formatId(id: string, strength = 3) {
		return ICAN.shortFormat(id, '…', 4, 4, strength);
	}

	function contractIconUrl(type: string, icon?: string) {
		const iconSource = icon || type;
		return iconSource.startsWith('http')
			? iconSource
			: `https://corecdn.info/mark/24/${iconSource.toLowerCase()}.svg`;
	}

	function currencyIconUrl(icon: string) {
		return icon.startsWith('http')
			? icon
			: `https://corecdn.info/mark/32/${icon.toLowerCase()}.svg`;
	}

	function formatFiatSupply(amount: number, currency: string) {
		return new Intl.NumberFormat('en-CA', {
			style: 'currency',
			currency,
			currencyDisplay: 'symbol',
			minimumFractionDigits: 2,
			maximumFractionDigits: 2
		}).format(amount);
	}

	async function loadCirculatingSupply(asset: string) {
		try {
			const response = await fetch(
				`${CORE_API_URL}/obp/v6.0.0/accounts/selfcustody/assets/${encodeURIComponent(asset.toLowerCase())}/circulating-supply`,
				{ headers: { accept: 'application/json' } }
			);
			if (!response.ok) {
				throw new Error(`Core API returned ${response.status}`);
			}

			const payload = (await response.json()) as { circulatingSupply?: unknown };
			const supply = Number(payload.circulatingSupply);
			if (!Number.isFinite(supply)) {
				throw new Error('Core API returned an invalid circulating supply');
			}

			circulatingSupplies = { ...circulatingSupplies, [asset]: supply };
		} catch (error) {
			console.error(`[circulating-supply] Failed to load ${asset}:`, error);
			circulatingSupplies = { ...circulatingSupplies, [asset]: null };
		}
	}

	onMount(() => {
		for (const reserve of sortedActiveCurrencies) {
			void loadCirculatingSupply(reserve.code);
		}
	});

	async function copyContractAddress(address: string) {
		if (copyStatusTimer) clearTimeout(copyStatusTimer);

		try {
			await navigator.clipboard.writeText(address);
			copiedAddress = address;
			copyErrorAddress = '';
		} catch {
			copiedAddress = '';
			copyErrorAddress = address;
		}

		copyStatusTimer = setTimeout(() => {
			copiedAddress = '';
			copyErrorAddress = '';
		}, 2000);
	}

	onDestroy(() => {
		if (copyStatusTimer) clearTimeout(copyStatusTimer);
	});
</script>

<section id="currencies" class="scroll-mt-20 py-20 bg-white">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<div class="mb-12 text-center">
			<h2 class="text-3xl font-bold mb-2">Currencies</h2>
			<p class="text-gray-600">An overview of token reserves, classifications, and smart contracts.</p>
		</div>

		<div class="mb-12 flex flex-col items-stretch gap-6 lg:flex-row lg:flex-wrap lg:justify-center">
			{#each sortedActiveCurrencies as reserve}
				<div
					id={reserve.code.toLowerCase()}
					class="scroll-mt-20 bg-gradient-to-b from-gray-50 to-white rounded-2xl p-6 border border-gray-200 shadow-lg lg:w-[calc((100%-3rem)/3)]"
				>
					<div class="flex items-center justify-between mb-8">
						<h3 class="text-2xl font-normal text-gray-900">
							{#each symbolParts(reserve.name) as part, partIndex}
								{part}{#if partIndex < symbolParts(reserve.name).length - 1}<span class="font-monetary">𐆖</span>{/if}
							{/each}
						</h3>
						{#if reserve.icon}
							<img
								src={currencyIconUrl(reserve.icon)}
								alt=""
								class="h-8 w-8 shrink-0"
							/>
						{/if}
					</div>

					{#if reserve.stc}
						<div class="bg-green-50 border border-green-200 rounded-xl p-4 mb-6">
							<div class="flex items-center justify-between">
								<div class="flex items-center gap-2">
									<Scale size={18} class="text-green-700" />
									<span class="text-sm font-semibold text-green-700">Backing ratio</span>
								</div>
								{#if reserve.stc === 1}
									<span class="text-2xl font-bold text-green-600">1:1</span>
								{/if}
							</div>
							<div class="mt-2 text-xs text-green-600">
								{stcDescriptions[reserve.stc]}
							</div>
							<div class="mt-4 border-t border-green-200 pt-4">
								<div class="flex items-center gap-2">
									<Globe2 size={18} class="text-green-700" />
									<span class="text-sm font-semibold text-green-700">
										Circulating supply
									</span>
								</div>
								<div class="mt-2 text-lg font-bold text-green-600">
									{#if circulatingSupplies[reserve.code] === undefined}
										<span class="animate-pulse" aria-label="Loading circulating supply">—</span>
									{:else if circulatingSupplies[reserve.code] === null}
										<span class="text-base font-semibold text-green-700">Unavailable</span>
									{:else}
										{formatFiatSupply(
											circulatingSupplies[reserve.code] as number,
											reserve.fiatCode
										)}
									{/if}
								</div>
							</div>
						</div>
					{/if}

					<div class="mb-6 flex gap-3 rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm leading-relaxed text-blue-800">
						<BookOpenText size={18} class="mt-0.5 shrink-0 text-blue-600" />
						<p>
							{reserve.description}
						</p>
					</div>

					{#if reserve.smartContracts?.length}
						<div class="mb-6 flex gap-3 rounded-xl border border-yellow-200 bg-yellow-50 p-4 text-sm leading-relaxed text-yellow-900">
							<ScrollText size={18} class="mt-0.5 shrink-0 text-yellow-700" />
							<div>
								<div class="font-semibold">
									Smart contracts
								</div>
								<ul class="mt-2 space-y-1">
									{#each reserve.smartContracts as contract}
										<li class="flex items-center gap-2">
											<img
												src={contractIconUrl(contract.type, contract.icon)}
												alt=""
												class="h-6 w-6 shrink-0"
											/>
											<span class="font-semibold">{contract.type.toUpperCase()}:</span>
											{#if contract.url}
												<a
													href={withUtmSource(contract.url)}
													target="_blank"
													rel="noopener noreferrer"
													title={contract.address}
													class="ml-1 break-all font-semibold text-yellow-900 underline underline-offset-2 hover:text-yellow-950"
												>
													{formatId(contract.address, 3)}
												</a>
											{:else}
												<span
													title={contract.address}
													class="ml-1 break-all font-semibold text-yellow-900"
												>
													{formatId(contract.address, 3)}
												</span>
											{/if}
											<button
												type="button"
												on:click={() => copyContractAddress(contract.address)}
												aria-label={copiedAddress === contract.address
													? 'Smart contract address copied'
													: `Copy ${contract.type.toUpperCase()} smart contract address`}
												title={copyErrorAddress === contract.address
													? 'Unable to copy address'
													: copiedAddress === contract.address
														? 'Copied'
														: 'Copy address'}
												class="ml-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-yellow-800 transition-colors hover:bg-yellow-200 focus:outline-none focus:ring-2 focus:ring-yellow-700 focus:ring-offset-1"
											>
												{#if copiedAddress === contract.address}
													<Check size={16} aria-hidden="true" />
												{:else}
													<Copy size={16} aria-hidden="true" />
												{/if}
											</button>
											<span class="sr-only" aria-live="polite">
												{copyErrorAddress === contract.address
													? 'Unable to copy smart contract address'
													: copiedAddress === contract.address
														? 'Smart contract address copied'
														: ''}
											</span>
										</li>
									{/each}
								</ul>
							</div>
						</div>
					{/if}

					{#if reserve.reportUrl}
						<a
							href={withUtmSource(reserve.reportUrl)}
							target="_blank"
							rel="noopener"
							class="btn-primary inline-flex w-full items-center justify-center gap-2"
						>
							<span>View reports</span>
							<ExternalLink size={16} />
						</a>
					{:else if reserve.isOnboarding}
						<div class="flex items-center gap-2 rounded-lg border border-gray-300 bg-gray-100 px-4 py-3 text-sm font-semibold text-gray-600">
							<Info size={16} />
							<span>Onboarding</span>
						</div>
					{:else}
						<button
							type="button"
							disabled
							class="inline-flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-lg border border-gray-200 bg-gray-100 px-4 py-3 font-semibold text-gray-400"
						>
							<span>View reports</span>
							<ExternalLink size={16} />
						</button>
					{/if}
				</div>
			{/each}
		</div>

		<div class="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 border border-gray-200">
			<h4 class="text-2xl font-bold text-center mb-6 text-gray-900">
				Understanding token reserves
			</h4>

			<div class="grid grid-cols-1 md:grid-cols-2 gap-8">
				<div class="flex items-start space-x-4">
					<div class="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
						<span class="text-white text-2xl">α</span>
					</div>
					<div>
						<h5 class="font-bold text-gray-900 mb-2">Asset reserves</h5>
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
						<h5 class="font-bold text-gray-900 mb-2">Digital tokens</h5>
						<p class="text-gray-600 text-sm leading-relaxed">
							These are the digital tokens circulating on the blockchain. Each Money<span class="font-monetary">𐆖</span> token represents exactly one unit of its corresponding underlying fiat asset and may be distributed across multiple blockchain layers.
						</p>
					</div>
				</div>
			</div>

		</div>
	</div>
</section>
