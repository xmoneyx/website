import { RAMP_URL } from '$app/env/private';
import { withUtmSource } from '#lib/utils/external-url.ts';

export const load = () => ({
	rampUrl: withUtmSource(RAMP_URL ?? '')
});
