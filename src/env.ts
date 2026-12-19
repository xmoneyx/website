import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	RAMP_URL: {
		schema: (value) => value
	}
});
