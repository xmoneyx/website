<script lang="ts">
	import ICAN from '@blockchainhub/ican';
	import {
		Check,
		BookOpenText,
		BookCheck,
		Copy,
		QrCode,
		X,
		Globe2,
		Scale,
		ScrollText
	} from '@lucide/svelte';
	import { onDestroy, onMount } from 'svelte';
	import { activeCurrencies } from '#lib/data/currencies.ts';
	import { withUtmSource } from '#lib/utils/external-url.ts';

	let copiedAddress = '';
	let copyErrorAddress = '';
	let copyStatusTimer: ReturnType<typeof setTimeout> | undefined;
	let circulatingSupplies: Record<string, number | null | undefined> = {};
	let checkpointBalances: Record<string, { amount: number; asOf: string } | null | undefined> = {};
	let qrDialog: HTMLDialogElement;
	let qrAddress = '';
	let qrDataUrl = '';
	let qrError = false;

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

	function formatCheckpointDate(asOf: string) {
		return new Intl.DateTimeFormat(undefined, {
			year: 'numeric',
			month: 'short',
			day: 'numeric',
			hour: 'numeric',
			minute: '2-digit',
			timeZoneName: 'short'
		}).format(new Date(asOf));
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

	async function loadReserveCheckpoint(asset: string, fiatCode: string) {
		try {
			const response = await fetch(
				`${CORE_API_URL}/obp/v6.0.0/accounts/stable/balances/fiat/${encodeURIComponent(fiatCode.toLowerCase())}`,
				{ headers: { accept: 'application/json' } }
			);
			if (response.status === 404) {
				checkpointBalances = { ...checkpointBalances, [asset]: null };
				return;
			}
			if (!response.ok) throw new Error(`Core API returned ${response.status}`);

			const payload = (await response.json()) as { amount?: unknown; as_of?: unknown };
			const rawAmount = payload.amount;
			if (typeof rawAmount !== 'number' && typeof rawAmount !== 'string') {
				throw new Error('Core API returned no checkpoint amount');
			}
			const amount = Number(rawAmount);
			if (!Number.isFinite(amount) || rawAmount === '') {
				throw new Error('Core API returned an invalid checkpoint amount');
			}
			if (typeof payload.as_of !== 'string' || !Number.isFinite(Date.parse(payload.as_of))) {
				throw new Error('Core API returned an invalid checkpoint date');
			}

			checkpointBalances = { ...checkpointBalances, [asset]: { amount, asOf: payload.as_of } };
		} catch (error) {
			console.error(`[reserve-checkpoint] Failed to load ${asset}:`, error);
			checkpointBalances = { ...checkpointBalances, [asset]: null };
		}
	}

	onMount(() => {
		for (const reserve of sortedActiveCurrencies) {
			void loadCirculatingSupply(reserve.code);
			void loadReserveCheckpoint(reserve.code, reserve.fiatCode);
		}
	});

	async function copyContractAddress(address: string) {
		if (copyStatusTimer) clearTimeout(copyStatusTimer);

		try {
			await navigator.clipboard.writeText(ICAN.electronicFormat(address));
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

	async function showContractQr(address: string) {
		qrAddress = ICAN.electronicFormat(address);
		qrDataUrl = '';
		qrError = false;
		qrDialog.showModal();

		try {
			const QRCode = (await import('qrcode')).default;
			qrDataUrl = await QRCode.toDataURL(qrAddress, { width: 256, margin: 2 });
		} catch {
			qrError = true;
		}
	}

	function handleQrDialogClick(event: MouseEvent) {
		const bounds = qrDialog.getBoundingClientRect();
		if (
			event.clientX < bounds.left ||
			event.clientX > bounds.right ||
			event.clientY < bounds.top ||
			event.clientY > bounds.bottom
		) {
			qrDialog.close();
		}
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
							<div class="mt-4 border-t border-green-200 pt-4">
								<div class="flex items-center gap-2">
									<BookCheck size={18} class="text-green-700" />
									<span class="text-sm font-semibold text-green-700">Reserve Checkpoint</span>
								</div>
								<div class="mt-2 text-lg font-bold text-green-600">
									{#if checkpointBalances[reserve.code] === undefined}
										<span class="animate-pulse" aria-label="Loading reserve checkpoint">—</span>
									{:else if checkpointBalances[reserve.code] === null}
										<span class="text-base font-semibold text-green-700">No data available</span>
									{:else}
										{formatFiatSupply(checkpointBalances[reserve.code]!.amount, reserve.fiatCode)}
									{/if}
								</div>
								{#if checkpointBalances[reserve.code]}
									<time
										datetime={checkpointBalances[reserve.code]!.asOf}
										class="mt-1 block text-xs text-green-700"
									>
										As of {formatCheckpointDate(checkpointBalances[reserve.code]!.asOf)}
									</time>
								{/if}
								<p class="mt-2 text-xs text-green-700">
									This declared fiat balance is a point-in-time figure and may change as transfers settle.
									<a href="/faq#reserve-checkpoint" class="font-semibold underline underline-offset-2 hover:text-green-900">Read more</a>.
								</p>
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
						<div class="mb-6 rounded-xl border border-yellow-200 bg-yellow-50 p-4 text-sm leading-relaxed text-yellow-900">
							<div class="flex items-center gap-2 font-semibold">
								<ScrollText size={18} class="shrink-0 text-yellow-700" />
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
												onclick={() => copyContractAddress(contract.address)}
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
										<button
											type="button"
											onclick={() => showContractQr(contract.address)}
											aria-label={`Show QR code for ${contract.type.toUpperCase()} smart contract address`}
											title="Show address QR code"
											class="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-yellow-800 transition-colors hover:bg-yellow-200 focus:outline-none focus:ring-2 focus:ring-yellow-700 focus:ring-offset-1"
										>
											<QrCode size={16} aria-hidden="true" />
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
					{/if}

				</div>
			{/each}
		</div>

		<dialog bind:this={qrDialog} onclick={handleQrDialogClick} class="m-auto max-w-[calc(100vw-2rem)] rounded-2xl bg-white p-6 text-gray-900 shadow-2xl backdrop:bg-black/50">
			<div class="flex items-center justify-between gap-6">
				<h3 class="text-lg font-semibold">Smart contract QR code</h3>
				<button type="button" onclick={() => qrDialog.close()} aria-label="Close QR code" class="rounded-md p-1 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-primary">
					<X size={20} aria-hidden="true" />
				</button>
			</div>
			{#if qrDataUrl}
				<img src={qrDataUrl} alt={`QR code for ${qrAddress}`} width="256" height="256" class="mx-auto mt-5" />
			{:else if qrError}
				<p class="mt-5 text-sm text-red-700">Unable to generate the QR code.</p>
			{:else}
				<p class="mt-5 text-sm text-gray-600">Generating QR code…</p>
			{/if}
			<p class="mt-4 max-w-64 break-all text-center font-mono text-xs">{qrAddress}</p>
		</dialog>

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
