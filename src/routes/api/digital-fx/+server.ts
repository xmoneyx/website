import { json } from '@sveltejs/kit';
import { digitalFxCurrencies, digitalFxMarkets } from '#lib/data/currencies.ts';
import type { RequestHandler } from './$types';

const PING_TICKERS_URL = 'https://api.ping.exchange/marketdata/api/v1/tickers';

type PingTicker = {
	symbol?: string;
	lastPrice?: number;
};

type ExchangeRate = {
	target_currency: string;
	rate: number;
	created_at: string;
};

export const GET: RequestHandler = async ({ url, fetch }) => {
	const requestedBase = url.searchParams.get('base')?.trim().toUpperCase() ?? 'USDX';
	const supportedCurrencies = new Set(digitalFxCurrencies.map((currency) => currency.value));
	if (!supportedCurrencies.has(requestedBase as (typeof digitalFxCurrencies)[number]['value'])) {
		return json({ error: 'Unsupported Digital FX base currency.' }, { status: 400 });
	}

	try {
		const response = await fetch(PING_TICKERS_URL, {
			headers: { accept: 'application/json' }
		});
		if (!response.ok) {
			throw new Error(`Ping Exchange returned ${response.status}`);
		}

		const tickers = await response.json() as PingTicker[];
		const tickerBySymbol = new Map(
			tickers.map((ticker) => [ticker.symbol?.trim().toLowerCase(), ticker])
		);
		const effectiveDate = new Date().toISOString();
		const rates = digitalFxMarkets.flatMap<ExchangeRate>((market) => {
			const price = Number(tickerBySymbol.get(market.symbol)?.lastPrice);
			if (!Number.isFinite(price) || price <= 0) return [];

			if (market.base === requestedBase) {
				return [{
					target_currency: market.quote,
					rate: price,
					created_at: effectiveDate
				}];
			}
			if (market.quote === requestedBase) {
				return [{
					target_currency: market.base,
					rate: 1 / price,
					created_at: effectiveDate
				}];
			}
			return [];
		});

		return json({
			base: requestedBase,
			date: effectiveDate,
			rates
		});
	} catch (error) {
		console.error('[digital-fx] Failed to load Ping Exchange tickers:', error);
		return json(
			{ error: 'Digital FX rates are temporarily unavailable.' },
			{ status: 502 }
		);
	}
};
