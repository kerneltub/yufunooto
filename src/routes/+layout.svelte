<script lang="ts">
	import { onMount } from 'svelte';
	import type { Path } from '$app/types';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import {
		Bath,
		Images,
		KeyRound,
		ListTree,
		Moon,
		PanelLeftClose,
		PanelLeftOpen,
		PhoneCall,
		Sun,
		Wifi
	} from '@lucide/svelte';
	import { locales, localizeHref } from '#lib/paraglide/runtime.js';
	import { DEFAULT_CREDENTIALS, type ResidenceCredentials } from '#lib/data.js';
	import { i18n, LOCALE_OPTIONS } from '#lib/i18n.svelte.ts';
	import { themeStore } from '#lib/theme.svelte.ts';
	import { uiBus } from '#lib/ui-bus.svelte.ts';
	import BrandEmblem from '#lib/components/BrandEmblem.svelte';
	import GuideIndexSidebar from '#lib/components/GuideIndexSidebar.svelte';
	import LightboxModal from '#lib/components/LightboxModal.svelte';
	import ResidenceGalleryModal from '#lib/components/ResidenceGalleryModal.svelte';
	import WifiQrModal from '#lib/components/WifiQrModal.svelte';
	import favicon from '#lib/assets/favicon.svg';
	import './layout.css';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	const activeCredentials = $derived<ResidenceCredentials>(
		(page.data as { credentials?: ResidenceCredentials } | undefined)?.credentials ??
			DEFAULT_CREDENTIALS
	);

	onMount(() => {
		themeStore.init();
		i18n.syncFromRuntime();
	});

	function handleLocaleChange(event: Event) {
		const target = event.currentTarget as HTMLSelectElement;
		i18n.switchLocale(target.value);
	}
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<a
	href="#main-content"
	class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold"
	style="background-color: var(--accent-peach-vivid); color: #fffdfb;"
>
	{i18n.t('skip_to_content')}
</a>

<!-- Sticky Full-Width Top Navigation Bar -->
<header
	class="sticky top-0 z-40 border-b backdrop-blur-md"
	style="background-color: color-mix(in oklab, var(--bg-hinoki-canvas) 92%, transparent); border-color: var(--border-hinoki);"
>
	<div class="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2.5 sm:px-6">
		<!-- Left: Desktop Sidebar Toggle + Brand Wordmark -->
		<div class="flex min-w-0 items-center gap-2 sm:gap-3">
			<button
				type="button"
				onclick={() => uiBus.toggleSidebar()}
				aria-pressed={uiBus.sidebarOpen}
				aria-label={uiBus.sidebarOpen
					? i18n.t('nav_toggle_sidebar_hide')
					: i18n.t('nav_toggle_sidebar_show')}
				class="hidden min-h-[40px] min-w-[40px] items-center justify-center rounded-xl border transition-colors lg:inline-flex"
				style="background-color: var(--bg-card-surface); border-color: var(--border-hinoki); color: var(--text-sumi-bamboo);"
			>
				{#if uiBus.sidebarOpen}
					<PanelLeftClose class="size-4" aria-hidden="true" />
				{:else}
					<PanelLeftOpen class="size-4" aria-hidden="true" />
				{/if}
			</button>

			<button
				type="button"
				onclick={() => uiBus.jumpToSection('section-hero')}
				class="flex min-w-0 items-center gap-2.5 rounded-xl text-left"
			>
				<BrandEmblem size={34} class="shrink-0" />
				<div class="min-w-0">
					<div
						class="font-editorial truncate text-sm leading-tight font-semibold sm:text-base"
						style="color: var(--text-sumi-bamboo);"
					>
						{i18n.t('brand_name')}
					</div>
					<div class="hidden truncate text-[11px] sm:block" style="color: var(--text-cedar-muted);">
						{i18n.t('brand_subtitle')}
					</div>
				</div>
			</button>
		</div>

		<!-- Center: Desktop Quick Actions -->
		<nav aria-label="Quick sections" class="hidden items-center gap-1 md:flex">
			<button
				type="button"
				onclick={() => uiBus.jumpToSection('section-entry-postbox')}
				class="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors"
				style={uiBus.activeSectionId === 'section-entry-postbox'
					? 'background-color: var(--bg-bamboo-tint); color: var(--accent-peach);'
					: 'color: var(--text-cedar-muted);'}
			>
				<KeyRound class="size-3.5" aria-hidden="true" />
				<span>{i18n.t('nav_unlock_key')}</span>
			</button>

			<button
				type="button"
				onclick={() => uiBus.jumpToSection('module-onsen')}
				class="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors"
				style={uiBus.activeSectionId === 'module-onsen'
					? 'background-color: var(--bg-bath-tint); color: var(--accent-bath-mineral);'
					: 'color: var(--text-cedar-muted);'}
			>
				<Bath class="size-3.5" aria-hidden="true" />
				<span>{i18n.t('nav_bath_guide')}</span>
			</button>

			<button
				type="button"
				onclick={() => uiBus.openWifiModal()}
				class="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors"
				style="color: var(--text-cedar-muted);"
			>
				<Wifi class="size-3.5" aria-hidden="true" />
				<span>{i18n.t('nav_wifi_qr')}</span>
			</button>
		</nav>

		<!-- Right: Residence Gallery Icon + Evening Mode Toggle + 5-Locale Selector -->
		<div class="flex shrink-0 items-center gap-1.5 sm:gap-2">
			<button
				type="button"
				onclick={() => uiBus.openGallery()}
				aria-label={i18n.t('nav_residence_gallery')}
				aria-haspopup="dialog"
				title={i18n.t('nav_residence_gallery')}
				class="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl border transition-colors"
				style="background-color: var(--bg-card-surface); border-color: var(--border-hinoki); color: var(--accent-peach);"
			>
				<Images class="size-4" aria-hidden="true" />
			</button>

			<button
				type="button"
				onclick={() => themeStore.toggle()}
				aria-label={themeStore.isDark
					? i18n.t('theme_switch_to_light')
					: i18n.t('theme_switch_to_dark')}
				aria-pressed={themeStore.isDark}
				class="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl border transition-colors"
				style="background-color: var(--bg-card-surface); border-color: var(--border-hinoki); color: var(--text-sumi-bamboo);"
			>
				{#if themeStore.isDark}
					<Sun class="size-4" aria-hidden="true" />
				{:else}
					<Moon class="size-4" aria-hidden="true" />
				{/if}
			</button>

			<label class="sr-only" for="header-locale-select">{i18n.t('locale_selector_label')}</label>
			<select
				id="header-locale-select"
				value={i18n.locale}
				onchange={handleLocaleChange}
				aria-label={i18n.t('locale_selector_label')}
				class="min-h-[40px] rounded-xl border py-1.5 pr-7 pl-2.5 text-xs font-semibold sm:text-sm"
				style="background-color: var(--bg-card-surface); border-color: var(--border-hinoki-strong); color: var(--text-sumi-bamboo);"
			>
				{#each LOCALE_OPTIONS as opt (opt.code)}
					<option value={opt.code}>{opt.nativeName}</option>
				{/each}
			</select>
		</div>
	</div>
</header>

<!-- Two-Column Documentation Shell -->
<div
	class="mx-auto flex w-full max-w-7xl items-start gap-6 px-3 pt-5 pb-28 sm:px-6 sm:pt-7 md:pb-14"
>
	<GuideIndexSidebar />

	<main id="main-content" class="min-w-0 flex-1">
		{@render children()}

		<!-- Editorial Footer -->
		<footer
			class="mt-12 rounded-2xl border px-5 py-6 text-center"
			style="background-color: var(--bg-card-surface); border-color: var(--border-hinoki);"
		>
			<p class="font-editorial text-sm font-semibold" style="color: var(--text-sumi-bamboo);">
				{i18n.t('footer_managed_by')}
			</p>
			<p class="mt-1 text-xs" style="color: var(--text-cedar-muted);">
				{i18n.t('hero_address_en')} · {i18n.t('hero_address_ja')}
			</p>
			<p class="mt-1.5 text-[11px]" style="color: var(--text-cedar-muted);">
				{i18n.t('footer_privacy_note')}
			</p>
		</footer>
	</main>
</div>

<!-- Fixed Mobile Action Dock (<768px) -->
<nav
	aria-label="Mobile quick actions"
	class="fixed right-0 bottom-0 left-0 z-40 border-t backdrop-blur-md md:hidden"
	style="background-color: color-mix(in oklab, var(--bg-card-surface) 95%, transparent); border-color: var(--border-hinoki-strong); padding-bottom: max(0.45rem, env(safe-area-inset-bottom));"
>
	<div class="mx-auto grid max-w-md grid-cols-5 gap-1 px-2 pt-1.5">
		<button
			type="button"
			onclick={() => uiBus.jumpToSection('section-entry-postbox')}
			class="flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1 text-[10px] font-semibold"
			style="color: var(--text-sumi-bamboo);"
		>
			<KeyRound class="size-4" style="color: var(--accent-peach);" aria-hidden="true" />
			<span class="truncate">{i18n.t('nav_unlock_key')}</span>
		</button>

		<button
			type="button"
			onclick={() => uiBus.openWifiModal()}
			class="flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1 text-[10px] font-semibold"
			style="color: var(--text-sumi-bamboo);"
		>
			<Wifi class="size-4" style="color: var(--accent-peach);" aria-hidden="true" />
			<span class="truncate">{i18n.t('nav_wifi_qr')}</span>
		</button>

		<button
			type="button"
			onclick={() => uiBus.jumpToSection('module-onsen')}
			class="flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1 text-[10px] font-semibold"
			style="color: var(--text-sumi-bamboo);"
		>
			<Bath class="size-4" style="color: var(--accent-bath-mineral);" aria-hidden="true" />
			<span class="truncate">{i18n.t('nav_bath_guide')}</span>
		</button>

		<button
			type="button"
			onclick={() => uiBus.jumpToSection('section-support')}
			class="flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1 text-[10px] font-semibold"
			style="color: var(--text-sumi-bamboo);"
		>
			<PhoneCall class="size-4" style="color: var(--accent-peach);" aria-hidden="true" />
			<span class="truncate">{i18n.t('nav_support')}</span>
		</button>

		<button
			type="button"
			onclick={() => uiBus.openMobileDrawer()}
			aria-haspopup="dialog"
			aria-controls="mobile-index-drawer"
			class="flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1 text-[10px] font-semibold"
			style="background-color: var(--bg-bamboo-tint); color: var(--accent-peach);"
		>
			<ListTree class="size-4" aria-hidden="true" />
			<span class="truncate">{i18n.t('nav_index')}</span>
		</button>
	</div>
</nav>

<!-- Global Top-Layer Modals -->
<ResidenceGalleryModal />
<WifiQrModal ssid={activeCredentials.wifiSsid} password={activeCredentials.wifiPassword} />
<LightboxModal />

<!-- Hidden Paraglide Crawler/Alternate Links -->
<div class="hidden" aria-hidden="true">
	{#each locales as locale (locale)}
		<a href={resolve(localizeHref(page.url.pathname, { locale }) as Path)}>{locale}</a>
	{/each}
</div>
