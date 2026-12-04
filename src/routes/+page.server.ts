import {
	YUFU_ACCESS_PIN,
	YUFU_SAFE_PIN,
	YUFU_WIFI_PASSWORD,
	YUFU_WIFI_SSID
} from '$app/env/private';
import { DEFAULT_CREDENTIALS, resolveSafeOrigin, type ResidenceCredentials } from '#lib/data.js';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ url }) => {
	const credentials: ResidenceCredentials = {
		accessPin: YUFU_ACCESS_PIN ?? DEFAULT_CREDENTIALS.accessPin,
		safePin: YUFU_SAFE_PIN ?? DEFAULT_CREDENTIALS.safePin,
		wifiSsid: YUFU_WIFI_SSID ?? DEFAULT_CREDENTIALS.wifiSsid,
		wifiPassword: YUFU_WIFI_PASSWORD ?? DEFAULT_CREDENTIALS.wifiPassword
	};

	return {
		credentials,
		safeOrigin: resolveSafeOrigin(url)
	};
};
