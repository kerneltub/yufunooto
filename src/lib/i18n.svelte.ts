import { browser } from '$app/env';
import {
	getLocale,
	isLocale,
	localizeHref,
	setLocale,
	type Locale
} from '#lib/paraglide/runtime.js';
import * as m from '#lib/paraglide/messages.js';

export interface LocaleOption {
	code: Locale;
	name: string;
	nativeName: string;
	shortLabel: string;
	htmlLang: string;
}

export const LOCALE_OPTIONS: readonly LocaleOption[] = [
	{ code: 'en', name: 'English', nativeName: 'English', shortLabel: 'EN', htmlLang: 'en' },
	{ code: 'ja', name: 'Japanese', nativeName: '日本語', shortLabel: '日本語', htmlLang: 'ja' },
	{ code: 'ko', name: 'Korean', nativeName: '한국어', shortLabel: '한국어', htmlLang: 'ko' },
	{
		code: 'zh-CN',
		name: 'Simplified Chinese',
		nativeName: '简体中文',
		shortLabel: '简体',
		htmlLang: 'zh-Hans'
	},
	{
		code: 'zh-TW',
		name: 'Traditional Chinese',
		nativeName: '繁體中文',
		shortLabel: '繁體',
		htmlLang: 'zh-Hant'
	}
] as const;

export const HTML_LANG_BY_LOCALE: Readonly<Record<Locale, string>> = {
	en: 'en',
	ja: 'ja',
	ko: 'ko',
	'zh-CN': 'zh-Hans',
	'zh-TW': 'zh-Hant'
};

export type MessageKey = keyof typeof m;

class I18nStore {
	#clientLocale = $state<Locale>(browser ? getLocale() : 'en');

	get locale(): Locale {
		if (!browser) {
			return getLocale();
		}
		return this.#clientLocale;
	}

	get htmlLang(): string {
		return HTML_LANG_BY_LOCALE[this.locale] ?? this.locale;
	}

	syncFromRuntime(): void {
		if (!browser) return;
		const active = getLocale();
		this.#clientLocale = active;
		document.documentElement.lang = HTML_LANG_BY_LOCALE[active] ?? active;
	}

	switchLocale(next: string): void {
		if (!isLocale(next)) return;
		if (!browser) return;

		const scrollX = window.scrollX;
		const scrollY = window.scrollY;

		void setLocale(next, { reload: false });
		this.#clientLocale = next;
		document.documentElement.lang = HTML_LANG_BY_LOCALE[next] ?? next;

		try {
			const localizedPath = localizeHref(window.location.pathname, { locale: next });
			const nextUrl = `${localizedPath}${window.location.search}${window.location.hash}`;
			window.history.replaceState(window.history.state, '', nextUrl);
		} catch {
			// Ignore history API restrictions in embedded test contexts
		}

		requestAnimationFrame(() => {
			window.scrollTo({ top: scrollY, left: scrollX, behavior: 'instant' });
		});
	}

	t(key: MessageKey, params?: Record<string, string | number>): string {
		const fn = m[key] as unknown as (
			inputs: Record<string, string | number>,
			options: { locale: Locale }
		) => string;
		return fn(params ?? {}, { locale: this.locale });
	}
}

export const i18n = new I18nStore();
