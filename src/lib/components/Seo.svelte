<script lang="ts">
	const SITE_URL = 'https://moneyx.forex';
	const SITE_NAME = 'MoneyX';
	const SOCIAL_IMAGE = `${SITE_URL}/icons/android-chrome-512x512.png`;

	export let title: string;
	export let description: string;
	export let path = '/';
	export let pageName = title;

	const canonicalUrl = `${SITE_URL}${path === '/' ? '' : path}`;
	const organizationId = `${SITE_URL}/#organization`;
	const websiteId = `${SITE_URL}/#website`;
	const webpageId = `${canonicalUrl}/#webpage`;

	const graph: Record<string, unknown>[] = [
		{
			'@type': 'Organization',
			'@id': organizationId,
			name: SITE_NAME,
			alternateName: 'Money𐆖',
			url: SITE_URL,
			logo: {
				'@type': 'ImageObject',
				url: SOCIAL_IMAGE,
				width: 512,
				height: 512
			},
			email: 'contact@moneyx.forex',
			sameAs: [
				'https://github.com/xmoneyx',
				'https://coretalk.space/@moneyx'
			]
		},
		{
			'@type': 'WebSite',
			'@id': websiteId,
			url: SITE_URL,
			name: SITE_NAME,
			alternateName: 'Money𐆖',
			description: 'Stable, decentralized, and programmable STC tokens.',
			publisher: { '@id': organizationId },
			inLanguage: 'en'
		},
		{
			'@type': 'WebPage',
			'@id': webpageId,
			url: canonicalUrl,
			name: title,
			description,
			isPartOf: { '@id': websiteId },
			about: { '@id': organizationId },
			inLanguage: 'en'
		}
	];

	if (path !== '/') {
		graph.push({
			'@type': 'BreadcrumbList',
			'@id': `${canonicalUrl}/#breadcrumb`,
			itemListElement: [
				{
					'@type': 'ListItem',
					position: 1,
					name: 'Home',
					item: SITE_URL
				},
				{
					'@type': 'ListItem',
					position: 2,
					name: pageName,
					item: canonicalUrl
				}
			]
		});
	}

	const structuredData = JSON.stringify({
		'@context': 'https://schema.org',
		'@graph': graph
	});
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
	<link rel="canonical" href={canonicalUrl} />

	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={SITE_NAME} />
	<meta property="og:locale" content="en_US" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={canonicalUrl} />
	<meta property="og:image" content={SOCIAL_IMAGE} />
	<meta property="og:image:width" content="512" />
	<meta property="og:image:height" content="512" />
	<meta property="og:image:alt" content="MoneyX logo" />

	<meta name="twitter:card" content="summary" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={SOCIAL_IMAGE} />
	<meta name="twitter:image:alt" content="MoneyX logo" />

	{@html `<script type="application/ld+json">${structuredData}</script>`}
</svelte:head>
