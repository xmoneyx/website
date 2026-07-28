const UTM_SOURCE = 'moneyx.forex';

export function withUtmSource(url: string): string {
	if (!url) return '';

	try {
		const trackedUrl = new URL(url);
		trackedUrl.searchParams.set('utm_source', UTM_SOURCE);
		return trackedUrl.toString();
	} catch {
		return url;
	}
}
