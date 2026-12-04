import { defineEnvVars } from '@sveltejs/kit/env';

const optionalString = (value: string | undefined): string | undefined => {
	const trimmed = value?.trim();
	return trimmed && trimmed.length > 0 ? trimmed : undefined;
};

export const variables = defineEnvVars({
	YUFU_ACCESS_PIN: {
		description: 'Optional Cloudflare Pages override for exterior postbox keypad PIN',
		schema: optionalString
	},
	YUFU_SAFE_PIN: {
		description: 'Optional Cloudflare Pages override for interior security safe PIN',
		schema: optionalString
	},
	YUFU_WIFI_SSID: {
		description: 'Optional Cloudflare Pages override for residence Wi-Fi SSID',
		schema: optionalString
	},
	YUFU_WIFI_PASSWORD: {
		description: 'Optional Cloudflare Pages override for residence Wi-Fi password',
		schema: optionalString
	}
});
