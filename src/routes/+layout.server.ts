import { env } from '$env/dynamic/private';
import { withUtmSource } from '$lib/utils/external-url';

export const load = () => ({
	rampUrl: withUtmSource(env.RAMP_URL ?? '')
});
