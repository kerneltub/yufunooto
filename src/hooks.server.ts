import type { Handle } from '@sveltejs/kit/hooks';
import { getTextDirection } from '#lib/paraglide/runtime.js';
import { paraglideMiddleware } from '#lib/paraglide/server.js';

const HTML_LANG_MAP: Record<string, string> = {
	en: 'en',
	ja: 'ja',
	ko: 'ko',
	'zh-CN': 'zh-Hans',
	'zh-TW': 'zh-Hant'
};

const handleParaglide: Handle = ({ event, resolve }) =>
	paraglideMiddleware(event.request, async ({ request, locale }) => {
		const htmlLang = HTML_LANG_MAP[locale] ?? locale;
		const response = await resolve(
			{ ...event, request },
			{
				transformPageChunk: ({ html }) =>
					html
						.replace('%paraglide.lang%', htmlLang)
						.replace('%paraglide.dir%', getTextDirection(locale))
			}
		);

		const contentType = response.headers.get('content-type') ?? '';
		if (contentType.includes('text/html') && !response.headers.has('x-robots-tag')) {
			response.headers.set('X-Robots-Tag', 'noindex, nofollow');
		}

		return response;
	});

export const handle: Handle = handleParaglide;
