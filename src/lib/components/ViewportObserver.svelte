<script lang="ts">
	import { afterUpdate, createEventDispatcher, onMount, tick } from 'svelte';

	export let element: HTMLElement | null = null;
	export let once = false;
	export let intersecting = false;
	export let root: HTMLElement | null = null;
	export let rootMargin = '0px';
	export let threshold: number | number[] = 0;
	export let entry: IntersectionObserverEntry | null = null;
	export let observer: IntersectionObserver | null = null;
	export let skip = false;

	const dispatch = createEventDispatcher<{
		observe: IntersectionObserverEntry;
		intersect: IntersectionObserverEntry;
	}>();

	let previousElement: HTMLElement | null = null;
	let previousRootMargin = rootMargin;
	let previousThreshold = JSON.stringify(threshold);
	let previousSkip = skip;

	function disconnect() {
		observer?.disconnect();
		observer = null;
		previousElement = null;
	}

	function initialize() {
		if (typeof window === 'undefined' || typeof window.IntersectionObserver === 'undefined') {
			observer = null;
			return;
		}

		observer = new window.IntersectionObserver((entries) => {
			for (const observedEntry of entries) {
				entry = observedEntry;
				intersecting = observedEntry.isIntersecting;
				dispatch('observe', observedEntry);

				if (observedEntry.isIntersecting) {
					dispatch('intersect', observedEntry);
					if (element && once) observer?.unobserve(element);
				}
			}
		}, { root, rootMargin, threshold });
	}

	onMount(() => {
		initialize();

		return disconnect;
	});

	afterUpdate(async () => {
		await tick();

		const thresholdKey = JSON.stringify(threshold);
		if (rootMargin !== previousRootMargin || thresholdKey !== previousThreshold) {
			disconnect();
			initialize();
			previousRootMargin = rootMargin;
			previousThreshold = thresholdKey;
		}

		if (element !== previousElement) {
			if (previousElement) observer?.unobserve(previousElement);
			if (element && !skip) observer?.observe(element);
			previousElement = element;

			if (!element) {
				entry = null;
				intersecting = false;
			}
		}

		if (skip !== previousSkip && element) {
			if (skip) observer?.unobserve(element);
			else observer?.observe(element);
			previousSkip = skip;
		}
	});
</script>

<slot {intersecting} {entry} {observer} />
