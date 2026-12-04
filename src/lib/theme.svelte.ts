import { browser } from '$app/env';

export type YufuTheme = 'yufu-peach-light' | 'yufu-peach-dark';

const STORAGE_KEY = 'yufu-theme';
const DEFAULT_THEME: YufuTheme = 'yufu-peach-light';

class ThemeStore {
	current = $state<YufuTheme>(DEFAULT_THEME);

	get isDark(): boolean {
		return this.current === 'yufu-peach-dark';
	}

	init(): void {
		if (!browser) return;
		try {
			const stored = localStorage.getItem(STORAGE_KEY);
			// Light Mode is strictly default on first visit regardless of OS prefers-color-scheme
			this.current = stored === 'yufu-peach-dark' ? 'yufu-peach-dark' : DEFAULT_THEME;
		} catch {
			this.current = DEFAULT_THEME;
		}
		document.documentElement.setAttribute('data-theme', this.current);
	}

	toggle(): void {
		this.setTheme(this.isDark ? 'yufu-peach-light' : 'yufu-peach-dark');
	}

	setTheme(next: YufuTheme): void {
		this.current = next;
		if (!browser) return;
		document.documentElement.setAttribute('data-theme', next);
		try {
			localStorage.setItem(STORAGE_KEY, next);
		} catch {
			// Ignore private browsing storage restrictions
		}
	}
}

export const themeStore = new ThemeStore();
