<script lang="ts">
	import { onMount } from 'svelte';
	import {
		Bath,
		Car,
		Check,
		ChevronsDownUp,
		ChevronsUpDown,
		Clock,
		Compass,
		Copy,
		DoorOpen,
		ExternalLink,
		Footprints,
		IdCard,
		Images,
		KeyRound,
		LayoutGrid,
		MapPin,
		MapPinned,
		PhoneCall,
		RotateCcw,
		Search,
		ShieldAlert,
		ShieldCheck,
		Sofa,
		UtensilsCrossed,
		WashingMachine,
		X
	} from '@lucide/svelte';
	import {
		buildDirectionsUrl,
		buildParkingNavigationUrl,
		buildPropertyNavigationUrl,
		GUIDE_ITEMS,
		PROPERTY_ADDRESS_JA,
		SUPPORT_CONTACTS,
		TOPIC_FILTERS,
		YUFUIN_DESTINATIONS,
		type GuideItem
	} from '#lib/data.js';
	import { HERO_COVER_PICTURE } from '#lib/guide-images.js';
	import { i18n } from '#lib/i18n.svelte.ts';
	import { uiBus } from '#lib/ui-bus.svelte.ts';
	import AccordionModule from '#lib/components/AccordionModule.svelte';
	import ArrivalCarousel from '#lib/components/ArrivalCarousel.svelte';
	import BathSuite from '#lib/components/BathSuite.svelte';
	import GuideCard from '#lib/components/GuideCard.svelte';
	import MaskedPinPill from '#lib/components/MaskedPinPill.svelte';
	import WifiInlineCard from '#lib/components/WifiInlineCard.svelte';
	import YufuinRouteMap from '#lib/components/YufuinRouteMap.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	let copiedAddress = $state(false);
	let addressCopyTimer: ReturnType<typeof setTimeout> | undefined;

	const approachItems = GUIDE_ITEMS.filter((i) => i.subsection === 'approach');
	const postboxItems = GUIDE_ITEMS.filter((i) => i.subsection === 'postbox');
	const genkanItems = GUIDE_ITEMS.filter((i) => i.subsection === 'genkan');
	const livingItems = GUIDE_ITEMS.filter((i) => i.moduleId === 'module-living');
	const kitchenItems = GUIDE_ITEMS.filter((i) => i.moduleId === 'module-kitchen');
	const bathItems = GUIDE_ITEMS.filter((i) => i.moduleId === 'module-onsen');
	const laundryItems = GUIDE_ITEMS.filter((i) => i.moduleId === 'module-laundry');
	const safeItems = GUIDE_ITEMS.filter((i) => i.moduleId === 'module-safe');
	const aroundItems = GUIDE_ITEMS.filter((i) => i.moduleId === 'module-around');

	const isFiltering = $derived(uiBus.searchQuery.trim().length > 0 || uiBus.activeTopic !== 'all');

	function matchesItem(item: GuideItem, q: string): boolean {
		if (uiBus.activeTopic !== 'all' && item.filterTopic !== uiBus.activeTopic) return false;
		if (!q) return true;

		const haystack = [
			i18n.t(item.badgeKey),
			i18n.t(item.titleKey),
			i18n.t(item.descKey),
			...item.searchKeywords,
			...(item.applianceLabels?.flatMap((l) => [
				l.jp,
				l.meaning[i18n.locale],
				l.note[i18n.locale]
			]) ?? [])
		]
			.join(' ')
			.toLowerCase();

		return haystack.includes(q);
	}

	const filteredItems = $derived.by(() => {
		const q = uiBus.searchQuery.trim().toLowerCase();
		return GUIDE_ITEMS.filter((item) => matchesItem(item, q));
	});

	const filteredDestinations = $derived.by(() => {
		const q = uiBus.searchQuery.trim().toLowerCase();
		if (uiBus.activeTopic !== 'all' && uiBus.activeTopic !== 'around') return [];
		if (!q) return uiBus.activeTopic === 'around' ? YUFUIN_DESTINATIONS : [];
		return YUFUIN_DESTINATIONS.filter((dest) =>
			[i18n.t(dest.nameKey), i18n.t(dest.timeKey), i18n.t(dest.descKey), dest.destination]
				.join(' ')
				.toLowerCase()
				.includes(q)
		);
	});

	const filteredContacts = $derived.by(() => {
		const q = uiBus.searchQuery.trim().toLowerCase();
		if (uiBus.activeTopic !== 'all' && uiBus.activeTopic !== 'around') return [];
		if (!q) return uiBus.activeTopic === 'around' ? SUPPORT_CONTACTS : [];
		return SUPPORT_CONTACTS.filter((c) =>
			[i18n.t(c.titleKey), i18n.t(c.noteKey), c.displayNumber, c.secondaryNumber ?? '']
				.join(' ')
				.toLowerCase()
				.includes(q)
		);
	});

	const showFilteredBathSuite = $derived.by(() => {
		const q = uiBus.searchQuery.trim().toLowerCase();
		if (uiBus.activeTopic === 'bath') return true;
		if (uiBus.activeTopic === 'all' && q) {
			return [
				i18n.t('bath_suite_title'),
				i18n.t('bath_spec_type_val'),
				i18n.t('bath_spec_temp_val'),
				i18n.t('bath_spec_safety_val'),
				'bath',
				'bathtub',
				'soaking',
				'40°c',
				'42°c',
				'浴室',
				'お風呂',
				'욕실'
			]
				.join(' ')
				.toLowerCase()
				.includes(q);
		}
		return false;
	});

	const showFilteredWifi = $derived.by(() => {
		const q = uiBus.searchQuery.trim().toLowerCase();
		if (uiBus.activeTopic === 'around' && !q) return true;
		if ((uiBus.activeTopic === 'all' || uiBus.activeTopic === 'around') && q) {
			return [
				'wifi',
				'wi-fi',
				'qr',
				'internet',
				'ssid',
				'router',
				'ネット',
				'와이파이',
				'网络'
			].some((k) => k.includes(q) || q.includes(k));
		}
		return false;
	});

	const filteredMatchTotal = $derived(
		filteredItems.length +
			filteredDestinations.length +
			filteredContacts.length +
			(showFilteredBathSuite && filteredItems.every((i) => i.filterTopic !== 'bath') ? 1 : 0)
	);

	async function copyJapaneseAddress() {
		try {
			await navigator.clipboard.writeText(PROPERTY_ADDRESS_JA);
			copiedAddress = true;
			clearTimeout(addressCopyTimer);
			addressCopyTimer = setTimeout(() => {
				copiedAddress = false;
			}, 2200);
		} catch {
			// Ignore clipboard permission errors in restricted environments
		}
	}

	function resetFilters() {
		uiBus.resetFilters();
	}

	onMount(() => {
		const sectionIds = [
			'section-hero',
			'section-route-map',
			'section-arrival-route',
			'section-entry-postbox',
			'section-entry-genkan',
			'module-living',
			'module-kitchen',
			'module-onsen',
			'module-laundry',
			'module-safe',
			'module-around'
		];

		const observer = new IntersectionObserver(
			(entries) => {
				const visible = entries
					.filter((e) => e.isIntersecting)
					.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
				if (visible.length > 0 && visible[0].target.id) {
					uiBus.activeSectionId = visible[0].target.id;
				}
			},
			{ rootMargin: '-18% 0px -62% 0px', threshold: 0.05 }
		);

		for (const id of sectionIds) {
			const el = document.getElementById(id);
			if (el) observer.observe(el);
		}

		return () => observer.disconnect();
	});
</script>

<svelte:head>
	<title>{i18n.t('meta_title')}</title>
	<meta name="description" content={i18n.t('meta_description')} />
	<meta property="og:type" content="website" />
	<meta property="og:url" content={data.safeOrigin} />
	<meta property="og:title" content={i18n.t('meta_title')} />
	<meta property="og:description" content={i18n.t('meta_description')} />
	<meta property="og:image" content="{data.safeOrigin}/images/og-hero.jpg" />
	<meta property="og:image:secure_url" content="{data.safeOrigin}/images/og-hero.jpg" />
	<meta property="og:image:type" content="image/jpeg" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content={i18n.t('meta_og_alt')} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={i18n.t('meta_title')} />
	<meta name="twitter:description" content={i18n.t('meta_description')} />
	<meta name="twitter:image" content="{data.safeOrigin}/images/og-hero.jpg" />
</svelte:head>

{#snippet filterIcon(name: (typeof TOPIC_FILTERS)[number]['iconName'])}
	{#if name === 'LayoutGrid'}
		<LayoutGrid class="size-3.5 shrink-0" aria-hidden="true" />
	{:else if name === 'MapPinned'}
		<MapPinned class="size-3.5 shrink-0" aria-hidden="true" />
	{:else if name === 'KeyRound'}
		<KeyRound class="size-3.5 shrink-0" aria-hidden="true" />
	{:else if name === 'Sofa'}
		<Sofa class="size-3.5 shrink-0" aria-hidden="true" />
	{:else if name === 'UtensilsCrossed'}
		<UtensilsCrossed class="size-3.5 shrink-0" aria-hidden="true" />
	{:else if name === 'Bath'}
		<Bath class="size-3.5 shrink-0" aria-hidden="true" />
	{:else if name === 'WashingMachine'}
		<WashingMachine class="size-3.5 shrink-0" aria-hidden="true" />
	{:else if name === 'ShieldCheck'}
		<ShieldCheck class="size-3.5 shrink-0" aria-hidden="true" />
	{:else}
		<Compass class="size-3.5 shrink-0" aria-hidden="true" />
	{/if}
{/snippet}

{#snippet postboxPinBanner()}
	<div
		class="rounded-2xl border p-4 sm:p-5"
		style="background-color: var(--bg-hero-wood); border-color: var(--border-hinoki-strong);"
	>
		<div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
			<div class="space-y-1">
				<p
					class="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.14em] uppercase"
					style="color: var(--accent-peach);"
				>
					<KeyRound class="size-3.5" aria-hidden="true" />
					<span>{i18n.t('pin_banner_eyebrow')}</span>
				</p>
				<h4 class="font-editorial text-lg font-semibold" style="color: var(--text-sumi-bamboo);">
					{i18n.t('pin_banner_title')}
				</h4>
				<p class="text-xs leading-relaxed sm:text-sm" style="color: var(--text-cedar-muted);">
					{i18n.t('pin_banner_note')}
				</p>
			</div>

			<div class="shrink-0">
				<MaskedPinPill pin={data.credentials.accessPin} label={i18n.t('pin_label_postbox')} />
			</div>
		</div>
		<p
			class="mt-3 border-t pt-2.5 text-[11px] leading-relaxed"
			style="border-color: var(--border-hinoki); color: var(--text-cedar-muted);"
		>
			{i18n.t('pin_security_tip')}
		</p>
	</div>
{/snippet}

{#snippet destinationsBlock(destinations: typeof YUFUIN_DESTINATIONS)}
	<div id="section-around-destinations" tabindex="-1" class="scroll-section space-y-3">
		<div>
			<h3 class="font-editorial text-lg font-semibold" style="color: var(--text-sumi-bamboo);">
				{i18n.t('around_dest_heading')}
			</h3>
			<p class="mt-0.5 text-sm" style="color: var(--text-cedar-muted);">
				{i18n.t('around_dest_subtitle')}
			</p>
		</div>

		<div class="grid gap-3 sm:grid-cols-2">
			{#each destinations as dest (dest.id)}
				<div
					class="flex flex-col justify-between gap-3 rounded-2xl border p-4"
					style="background-color: var(--bg-hinoki-canvas); border-color: var(--border-hinoki);"
				>
					<div class="space-y-1">
						<div class="flex flex-wrap items-center justify-between gap-2">
							<h4
								class="font-editorial text-base font-semibold"
								style="color: var(--text-sumi-bamboo);"
							>
								{i18n.t(dest.nameKey)}
							</h4>
							<span
								class="inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-medium"
								style="background-color: var(--bg-card-surface); border-color: var(--border-hinoki); color: var(--accent-peach);"
							>
								{#if dest.travelMode === 'walking'}
									<Footprints class="size-3" aria-hidden="true" />
									<span>{i18n.t('around_mode_walking')}</span>
								{:else}
									<Car class="size-3" aria-hidden="true" />
									<span>{i18n.t('around_mode_driving')}</span>
								{/if}
							</span>
						</div>

						<p class="text-xs font-semibold" style="color: var(--accent-hinoki-wood);">
							{i18n.t(dest.timeKey)}
						</p>
						<p class="text-xs leading-relaxed sm:text-sm" style="color: var(--text-cedar-muted);">
							{i18n.t(dest.descKey)}
						</p>
					</div>

					<!-- eslint-disable svelte/no-navigation-without-resolve -->
					<a
						href={buildDirectionsUrl(dest.destination, dest.travelMode)}
						target="_blank"
						rel="noopener noreferrer"
						class="inline-flex min-h-[38px] w-fit items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors"
						style="background-color: var(--bg-card-surface); border-color: var(--border-hinoki-strong); color: var(--text-sumi-bamboo);"
					>
						<!-- eslint-enable svelte/no-navigation-without-resolve -->
						<MapPin class="size-3.5" style="color: var(--accent-peach);" aria-hidden="true" />
						<span>{i18n.t('around_open_directions')}</span>
						<ExternalLink class="size-3" aria-hidden="true" />
					</a>
				</div>
			{/each}
		</div>

		<div
			class="flex flex-wrap items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-xs font-medium sm:text-sm"
			style="background-color: var(--bg-bamboo-tint); border-color: var(--border-hinoki); color: var(--text-sumi-bamboo);"
		>
			<p class="flex items-center gap-2">
				<Car class="size-4 shrink-0" style="color: var(--accent-peach);" aria-hidden="true" />
				<span>{i18n.t('around_parking_note')}</span>
			</p>
			<!-- eslint-disable svelte/no-navigation-without-resolve -->
			<a
				href={buildParkingNavigationUrl()}
				target="_blank"
				rel="noopener noreferrer"
				class="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-opacity hover:opacity-90"
				style="background-color: var(--accent-peach-vivid); color: #fffdfb;"
			>
				<!-- eslint-enable svelte/no-navigation-without-resolve -->
				<Car class="size-3.5" aria-hidden="true" />
				<span>{i18n.t('hero_cta_parking')}</span>
				<ExternalLink class="size-3" aria-hidden="true" />
			</a>
		</div>
	</div>
{/snippet}

{#snippet registrationAndSupportBlock(contacts: typeof SUPPORT_CONTACTS)}
	<div class="space-y-6">
		<!-- Registration & House Etiquette -->
		<div class="space-y-3">
			<div>
				<h3 class="font-editorial text-lg font-semibold" style="color: var(--text-sumi-bamboo);">
					{i18n.t('reg_heading')}
				</h3>
				<p class="mt-0.5 text-sm" style="color: var(--text-cedar-muted);">
					{i18n.t('reg_subtitle')}
				</p>
			</div>

			<div class="grid gap-4 md:grid-cols-2">
				<div
					class="rounded-2xl border p-4 sm:p-5"
					style="background-color: var(--bg-hinoki-canvas); border-color: var(--border-hinoki);"
				>
					<h4
						class="font-editorial flex items-center gap-2 text-base font-semibold"
						style="color: var(--text-sumi-bamboo);"
					>
						<IdCard
							class="size-4 shrink-0"
							style="color: var(--accent-peach);"
							aria-hidden="true"
						/>
						<span>{i18n.t('reg_id_title')}</span>
					</h4>
					<p class="mt-2 text-sm leading-relaxed" style="color: var(--text-cedar-muted);">
						{i18n.t('reg_id_body')}
					</p>
				</div>

				<div
					class="rounded-2xl border p-4 sm:p-5"
					style="background-color: var(--bg-hinoki-canvas); border-color: var(--border-hinoki);"
				>
					<h4
						class="font-editorial flex items-center gap-2 text-base font-semibold"
						style="color: var(--text-sumi-bamboo);"
					>
						<Clock class="size-4 shrink-0" style="color: var(--accent-peach);" aria-hidden="true" />
						<span>{i18n.t('reg_etiquette_title')}</span>
					</h4>
					<ul
						class="mt-2 space-y-1.5 text-sm leading-relaxed"
						style="color: var(--text-cedar-muted);"
					>
						<li>• {i18n.t('reg_etiquette_smoking')}</li>
						<li>• {i18n.t('reg_etiquette_hours')}</li>
						<li>• {i18n.t('reg_etiquette_quiet')}</li>
						<li>• {i18n.t('reg_etiquette_seasonal')}</li>
					</ul>
				</div>
			</div>
		</div>

		<!-- Emergency & Official Support Contacts -->
		<div id="section-support" tabindex="-1" class="scroll-section space-y-3">
			<div>
				<h3 class="font-editorial text-lg font-semibold" style="color: var(--text-sumi-bamboo);">
					{i18n.t('support_heading')}
				</h3>
				<p class="mt-0.5 text-sm" style="color: var(--text-cedar-muted);">
					{i18n.t('support_subtitle')}
				</p>
			</div>

			<div class="grid gap-3 sm:grid-cols-2">
				{#each contacts as contact (contact.id)}
					{@const isDanger = contact.tone === 'danger'}
					<div
						class="flex flex-col justify-between gap-3 rounded-2xl border p-4"
						style={isDanger
							? 'background-color: var(--status-danger-bg); border-color: var(--border-danger);'
							: 'background-color: var(--bg-hinoki-canvas); border-color: var(--border-hinoki);'}
					>
						<div class="space-y-1">
							<div class="flex items-center gap-2">
								{#if isDanger}
									<ShieldAlert
										class="size-4 shrink-0"
										style="color: var(--status-danger-ink);"
										aria-hidden="true"
									/>
								{:else}
									<PhoneCall
										class="size-4 shrink-0"
										style="color: var(--accent-peach);"
										aria-hidden="true"
									/>
								{/if}
								<h4 class="text-sm font-semibold" style="color: var(--text-sumi-bamboo);">
									{i18n.t(contact.titleKey)}
								</h4>
							</div>
							<p class="text-xs leading-relaxed" style="color: var(--text-cedar-muted);">
								{i18n.t(contact.noteKey)}
							</p>
						</div>

						<div class="flex flex-wrap items-center justify-between gap-2 pt-1">
							<div>
								<div
									class="font-mono-tabular text-lg font-semibold"
									style="color: {isDanger
										? 'var(--status-danger-ink)'
										: 'var(--text-sumi-bamboo)'};"
								>
									{contact.displayNumber}
								</div>
								{#if contact.secondaryNumber}
									<div class="font-mono-tabular text-xs" style="color: var(--text-cedar-muted);">
										{contact.secondaryNumber}
									</div>
								{/if}
							</div>

							<!-- eslint-disable svelte/no-navigation-without-resolve -->
							<a
								href={contact.telHref}
								class="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition-opacity hover:opacity-90"
								style={isDanger
									? 'background-color: var(--status-danger-ink); color: #fffdfb;'
									: 'background-color: var(--accent-peach-vivid); color: #fffdfb;'}
							>
								<!-- eslint-enable svelte/no-navigation-without-resolve -->
								<PhoneCall class="size-3.5" aria-hidden="true" />
								<span>{i18n.t('support_call_action')}</span>
							</a>
						</div>
					</div>
				{/each}
			</div>
		</div>
	</div>
{/snippet}

<div class="space-y-8">
	<!-- HERO SECTION: Architectural Facility Cover, Instant Search, 9 Topic Chips & Address CTAs -->
	<section
		id="section-hero"
		tabindex="-1"
		class="scroll-section hero-pavilion overflow-hidden rounded-3xl"
	>
		<!-- Upper Tier: Full-Bleed Sunlit Facility Cover -->
		<div
			class="hero-cover-stage relative flex min-h-[320px] flex-col justify-between overflow-hidden p-5 sm:min-h-[368px] sm:p-8 lg:min-h-[404px]"
		>
			<enhanced:img
				src={HERO_COVER_PICTURE}
				alt={i18n.t('meta_og_alt')}
				sizes="(min-width: 1280px) 980px, (min-width: 1024px) 72vw, 96vw"
				loading="eager"
				decoding="sync"
				fetchpriority="high"
				class="hero-cover-image pointer-events-none absolute inset-0 h-full w-full object-cover object-[58%_54%]"
			/>
			<div aria-hidden="true" class="hero-cover-scrim pointer-events-none absolute inset-0"></div>
			<div
				aria-hidden="true"
				class="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/25"
			></div>

			<!-- Cover Top Bar: Uncluttered Right-Aligned Gallery Access Pill -->
			<div class="relative z-10 flex items-center justify-end">
				<button
					type="button"
					onclick={() => uiBus.openGallery()}
					aria-haspopup="dialog"
					class="hero-glass-pill hero-glass-pill-btn inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold"
				>
					<Images class="size-3.5 shrink-0" style="color: #f3b59d;" aria-hidden="true" />
					<span>{i18n.t('nav_residence_gallery')}</span>
				</button>
			</div>

			<!-- Cover Bottom Editorial Title Block -->
			<div class="relative z-10 max-w-2xl space-y-2.5 pt-24 sm:pt-28 lg:pt-36">
				<p
					class="inline-flex items-start gap-2 text-[10px] leading-snug font-semibold tracking-[0.16em] uppercase sm:items-center sm:text-[11px]"
					style="color: #f6c2ab; text-shadow: 0 1px 10px rgba(18, 12, 9, 0.65);"
				>
					<span
						aria-hidden="true"
						class="mt-[0.55em] inline-block h-px w-5 shrink-0 sm:mt-0"
						style="background-color: rgba(246, 194, 171, 0.85);"
					></span>
					<span>{i18n.t('hero_eyebrow')}</span>
				</p>
				<h1
					class="font-editorial text-3xl leading-[1.12] font-semibold tracking-tight text-[#fffdfb] sm:text-4xl lg:text-[2.65rem]"
					style="text-shadow: 0 2px 20px rgba(18, 12, 9, 0.5);"
				>
					{i18n.t('hero_title')}
				</h1>
				<p
					class="text-sm leading-relaxed text-[#faf2ea]/95 sm:text-base"
					style="text-shadow: 0 1px 14px rgba(18, 12, 9, 0.48);"
				>
					{i18n.t('hero_subtitle')}
				</p>
			</div>
		</div>

		<!-- Lower Tier: Integrated Washi & Hinoki Search, Filter & Address Deck -->
		<div
			class="relative border-t p-5 sm:p-7"
			style="background-color: var(--bg-hero-wood); border-color: var(--border-hinoki-strong);"
		>
			<!-- Delicate Geometric Kumiko Lattice Line Art -->
			<svg
				aria-hidden="true"
				class="pointer-events-none absolute inset-0 h-full w-full opacity-[0.055]"
			>
				<defs>
					<pattern id="hero-kumiko" width="56" height="56" patternUnits="userSpaceOnUse">
						<path
							d="M0 28 H56 M28 0 V56 M0 0 L56 56 M56 0 L0 56"
							fill="none"
							stroke="currentColor"
							stroke-width="0.9"
						/>
					</pattern>
				</defs>
				<rect width="100%" height="100%" fill="url(#hero-kumiko)" />
			</svg>

			<div class="relative space-y-5">
				<!-- Integrated Instant Search & 9 Topic Filter Chips -->
				<div class="space-y-3">
					<div class="relative">
						<label class="sr-only" for="guide-search-input">{i18n.t('hero_search_label')}</label>
						<Search
							class="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2"
							style="color: var(--accent-peach);"
							aria-hidden="true"
						/>
						<input
							id="guide-search-input"
							type="search"
							bind:value={uiBus.searchQuery}
							placeholder={i18n.t('hero_search_placeholder')}
							class="hero-search-input min-h-[48px] w-full rounded-2xl border py-3 pr-12 pl-11 text-sm sm:text-base"
							style="background-color: var(--bg-card-surface); border-color: var(--border-hinoki-strong); color: var(--text-sumi-bamboo);"
						/>
						{#if uiBus.searchQuery.length > 0}
							<button
								type="button"
								onclick={() => (uiBus.searchQuery = '')}
								aria-label={i18n.t('hero_search_clear')}
								class="absolute top-1/2 right-2.5 inline-flex size-8 -translate-y-1/2 items-center justify-center rounded-xl"
								style="background-color: var(--bg-bamboo-tint); color: var(--text-sumi-bamboo);"
							>
								<X class="size-4" aria-hidden="true" />
							</button>
						{/if}
					</div>

					<!-- 9 Lucide-Icon Topic Filter Chips -->
					<div
						class="warm-scroll flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible"
						role="group"
						aria-label={i18n.t('hero_search_label')}
					>
						{#each TOPIC_FILTERS as topic (topic.id)}
							{@const selected = uiBus.activeTopic === topic.id}
							{@const isBathChip = topic.id === 'bath'}
							<button
								type="button"
								onclick={() => (uiBus.activeTopic = topic.id)}
								aria-pressed={selected}
								class="yufu-chip inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold"
								style={selected
									? isBathChip
										? 'background-color: var(--accent-bath-mineral); border-color: transparent; color: #fffdfb;'
										: 'background-color: var(--accent-peach-vivid); border-color: transparent; color: #fffdfb;'
									: 'background-color: var(--bg-card-surface); border-color: var(--border-hinoki); color: var(--text-sumi-bamboo);'}
							>
								{@render filterIcon(topic.iconName)}
								<span>{i18n.t(topic.labelKey)}</span>
							</button>
						{/each}
					</div>
				</div>

				<!-- Address Card & Shortened Primary CTAs -->
				<div class="yufu-surface rounded-2xl p-4 sm:p-5">
					<div class="space-y-4">
						<div class="space-y-1">
							<div
								class="text-[11px] font-semibold tracking-[0.12em] uppercase"
								style="color: var(--accent-peach);"
							>
								{i18n.t('hero_address_label')}
							</div>
							<p class="text-sm font-semibold sm:text-base" style="color: var(--text-sumi-bamboo);">
								{i18n.t('hero_address_en')}
							</p>
							<div class="flex flex-wrap items-center gap-2">
								<p class="text-xs sm:text-sm" style="color: var(--text-cedar-muted);">
									{i18n.t('hero_address_ja')}
								</p>
								<button
									type="button"
									onclick={copyJapaneseAddress}
									class="inline-flex min-h-[30px] items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold transition-colors"
									style={copiedAddress
										? 'background-color: var(--status-success-bg); border-color: transparent; color: var(--status-success-ink);'
										: 'background-color: var(--bg-bamboo-tint); border-color: var(--border-hinoki); color: var(--accent-peach);'}
								>
									{#if copiedAddress}
										<Check class="size-3" aria-hidden="true" />
										<span>{i18n.t('action_copied')}</span>
									{:else}
										<Copy class="size-3" aria-hidden="true" />
										<span>{i18n.t('hero_copy_ja_address')}</span>
									{/if}
								</button>
							</div>
						</div>

						<!-- Concise Primary Action Buttons: House Map, Dedicated Parking Map, Bath Guide -->
						<div class="flex flex-wrap items-center gap-2.5">
							<!-- eslint-disable svelte/no-navigation-without-resolve -->
							<a
								href={buildPropertyNavigationUrl()}
								target="_blank"
								rel="noopener noreferrer"
								class="yufu-btn-primary inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold"
							>
								<!-- eslint-enable svelte/no-navigation-without-resolve -->
								<MapPin class="size-4" aria-hidden="true" />
								<span>{i18n.t('hero_cta_maps')}</span>
							</a>

							<!-- eslint-disable svelte/no-navigation-without-resolve -->
							<a
								href={buildParkingNavigationUrl()}
								target="_blank"
								rel="noopener noreferrer"
								class="yufu-btn-soft inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold"
							>
								<!-- eslint-enable svelte/no-navigation-without-resolve -->
								<Car class="size-4" style="color: var(--accent-peach);" aria-hidden="true" />
								<span>{i18n.t('hero_cta_parking')}</span>
							</a>

							<button
								type="button"
								onclick={() => uiBus.jumpToSection('module-onsen')}
								class="yufu-btn-bath inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold"
							>
								<Bath class="size-4" aria-hidden="true" />
								<span>{i18n.t('hero_cta_bath')}</span>
							</button>
						</div>
					</div>

					<!-- Channel-Dependent Check-In / Check-Out Note -->
					<p
						class="mt-4 flex items-start gap-2 border-t pt-3 text-xs leading-relaxed sm:text-sm"
						style="border-color: var(--border-hinoki); color: var(--text-cedar-muted);"
					>
						<Clock
							class="mt-0.5 size-4 shrink-0"
							style="color: var(--accent-peach);"
							aria-hidden="true"
						/>
						<span>{i18n.t('hero_checkin_note')}</span>
					</p>
				</div>
			</div>
		</div>
	</section>

	{#if isFiltering}
		<!-- FILTERED SEARCH / TOPIC DISCOVERY VIEW -->
		<section class="space-y-6" aria-live="polite">
			<div class="flex flex-wrap items-center justify-between gap-3">
				<p class="text-sm font-semibold" style="color: var(--text-sumi-bamboo);">
					{i18n.t('hero_search_results_count', { count: filteredMatchTotal })}
				</p>
				<button
					type="button"
					onclick={resetFilters}
					class="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border px-3.5 py-1.5 text-xs font-semibold"
					style="background-color: var(--bg-card-surface); border-color: var(--border-hinoki-strong); color: var(--text-sumi-bamboo);"
				>
					<RotateCcw class="size-3.5" aria-hidden="true" />
					<span>{i18n.t('hero_search_reset')}</span>
				</button>
			</div>

			{#if uiBus.activeTopic === 'key'}
				{@render postboxPinBanner()}
			{/if}

			{#if showFilteredBathSuite}
				<BathSuite />
			{/if}

			{#if showFilteredWifi}
				<WifiInlineCard ssid={data.credentials.wifiSsid} password={data.credentials.wifiPassword} />
			{/if}

			{#if filteredItems.length > 0}
				<div class="grid gap-5 sm:grid-cols-2">
					{#each filteredItems as item (item.slug)}
						<GuideCard {item} credentials={data.credentials} />
					{/each}
				</div>
			{/if}

			{#if filteredDestinations.length > 0}
				{@render destinationsBlock(filteredDestinations)}
			{/if}

			{#if filteredContacts.length > 0}
				{@render registrationAndSupportBlock(filteredContacts)}
			{/if}

			{#if filteredMatchTotal === 0 && !showFilteredWifi}
				<div
					class="rounded-2xl border p-8 text-center"
					style="background-color: var(--bg-card-surface); border-color: var(--border-hinoki);"
				>
					<h2 class="font-editorial text-xl font-semibold" style="color: var(--text-sumi-bamboo);">
						{i18n.t('hero_search_empty_title')}
					</h2>
					<p class="mt-1.5 text-sm" style="color: var(--text-cedar-muted);">
						{i18n.t('hero_search_empty_body')}
					</p>
					<button
						type="button"
						onclick={resetFilters}
						class="mt-4 inline-flex min-h-[42px] items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold"
						style="background-color: var(--accent-peach-vivid); color: #fffdfb;"
					>
						<RotateCcw class="size-4" aria-hidden="true" />
						<span>{i18n.t('hero_search_reset')}</span>
					</button>
				</div>
			{/if}
		</section>
	{:else}
		<!-- PART I: ACCESS & ARRIVAL (Entire Section Collapsible, Open by Default) -->
		<AccordionModule
			id="part-1-arrival"
			open={uiBus.openSections['part-1-arrival']}
			ontoggle={() => uiBus.toggleSection('part-1-arrival')}
			eyebrow={i18n.t('part1_eyebrow')}
			title={i18n.t('part1_title')}
			subtitle={i18n.t('part1_summary')}
			headingLevel="h2"
		>
			{#snippet icon()}
				<MapPinned class="size-5" />
			{/snippet}

			<div class="space-y-6">
				<!-- Static Graphical Leaflet Route Map -->
				<YufuinRouteMap />

				<!-- Subsection A: Approach & Arrival Route (Open by Default) -->
				<AccordionModule
					id="section-arrival-route"
					open={uiBus.openSections['section-arrival-route']}
					ontoggle={() => uiBus.toggleSection('section-arrival-route')}
					title={i18n.t('sub_a_title')}
					subtitle={i18n.t('sub_a_subtitle')}
					headingLevel="h3"
				>
					{#snippet icon()}
						<MapPin class="size-4" />
					{/snippet}

					<ArrivalCarousel items={approachItems} />
				</AccordionModule>

				<!-- Subsection B: Postbox & Key Retrieval (Open by Default) -->
				<AccordionModule
					id="section-entry-postbox"
					open={uiBus.openSections['section-entry-postbox']}
					ontoggle={() => uiBus.toggleSection('section-entry-postbox')}
					title={i18n.t('sub_b_title')}
					subtitle={i18n.t('sub_b_subtitle')}
					headingLevel="h3"
				>
					{#snippet icon()}
						<KeyRound class="size-4" />
					{/snippet}

					<div class="space-y-5">
						{@render postboxPinBanner()}

						<div class="grid gap-5 sm:grid-cols-2">
							{#each postboxItems as item (item.slug)}
								<GuideCard {item} credentials={data.credentials} />
							{/each}
						</div>
					</div>
				</AccordionModule>

				<!-- Subsection C: Genkan Threshold & Entrance Amenities (Collapsed by Default, Balanced max-w-xl Card) -->
				<AccordionModule
					id="section-entry-genkan"
					open={uiBus.openSections['section-entry-genkan']}
					ontoggle={() => uiBus.toggleSection('section-entry-genkan')}
					title={i18n.t('sub_c_title')}
					subtitle={i18n.t('sub_c_subtitle')}
					headingLevel="h3"
				>
					{#snippet icon()}
						<DoorOpen class="size-4" />
					{/snippet}

					<div class="mx-auto max-w-xl">
						{#each genkanItems as item (item.slug)}
							<GuideCard {item} credentials={data.credentials} />
						{/each}
					</div>
				</AccordionModule>
			</div>
		</AccordionModule>

		<!-- PART II: IN-HOUSE LIVING & AMENITIES (6 Collapsible Accordions, Collapsed by Default) -->
		<section class="space-y-4" aria-labelledby="part-2-heading">
			<div class="flex flex-wrap items-end justify-between gap-3 px-1">
				<div>
					<p
						class="text-[11px] font-semibold tracking-[0.14em] uppercase"
						style="color: var(--accent-peach);"
					>
						{i18n.t('part2_eyebrow')}
					</p>
					<h2
						id="part-2-heading"
						class="font-editorial text-2xl font-semibold"
						style="color: var(--text-sumi-bamboo);"
					>
						{i18n.t('part2_title')}
					</h2>
					<p class="mt-0.5 text-sm" style="color: var(--text-cedar-muted);">
						{i18n.t('part2_summary')}
					</p>
				</div>

				<div class="flex items-center gap-2">
					<button
						type="button"
						onclick={() => uiBus.expandAllModules()}
						class="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold"
						style="background-color: var(--bg-card-surface); border-color: var(--border-hinoki-strong); color: var(--text-sumi-bamboo);"
					>
						<ChevronsUpDown class="size-3.5" aria-hidden="true" />
						<span>{i18n.t('action_expand_all')}</span>
					</button>
					<button
						type="button"
						onclick={() => uiBus.collapseAllModules()}
						class="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold"
						style="background-color: var(--bg-card-surface); border-color: var(--border-hinoki-strong); color: var(--text-sumi-bamboo);"
					>
						<ChevronsDownUp class="size-3.5" aria-hidden="true" />
						<span>{i18n.t('action_collapse_all')}</span>
					</button>
				</div>
			</div>

			<div class="space-y-4">
				<!-- Module 2: Sitting Room, Lighting, Climate & Electrical -->
				<AccordionModule
					id="module-living"
					open={uiBus.openSections['module-living']}
					ontoggle={() => uiBus.toggleSection('module-living')}
					title={i18n.t('mod_living_title')}
					subtitle={i18n.t('mod_living_subtitle')}
					headingLevel="h3"
				>
					{#snippet icon()}
						<Sofa class="size-5" />
					{/snippet}

					<div class="grid gap-5 sm:grid-cols-2">
						{#each livingItems as item (item.slug)}
							<GuideCard {item} credentials={data.credentials} />
						{/each}
					</div>
				</AccordionModule>

				<!-- Module 3: Culinary, Kitchen, Hot Water Control & Waste Sorting -->
				<AccordionModule
					id="module-kitchen"
					open={uiBus.openSections['module-kitchen']}
					ontoggle={() => uiBus.toggleSection('module-kitchen')}
					title={i18n.t('mod_kitchen_title')}
					subtitle={i18n.t('mod_kitchen_subtitle')}
					headingLevel="h3"
				>
					{#snippet icon()}
						<UtensilsCrossed class="size-5" />
					{/snippet}

					<div class="grid gap-5 sm:grid-cols-2">
						{#each kitchenItems as item (item.slug)}
							<GuideCard {item} credentials={data.credentials} />
						{/each}
					</div>
				</AccordionModule>

				<!-- Module 4: Bath & Bathroom Systems (Scoped Mineral Stone Slate Accent) -->
				<AccordionModule
					id="module-onsen"
					open={uiBus.openSections['module-onsen']}
					ontoggle={() => uiBus.toggleSection('module-onsen')}
					title={i18n.t('mod_bath_title')}
					subtitle={i18n.t('mod_bath_subtitle')}
					headingLevel="h3"
					tone="bath"
				>
					{#snippet icon()}
						<Bath class="size-5" />
					{/snippet}

					<div class="space-y-5">
						<BathSuite />

						<div class="grid gap-5 sm:grid-cols-2">
							{#each bathItems as item (item.slug)}
								<GuideCard {item} credentials={data.credentials} />
							{/each}
						</div>
					</div>
				</AccordionModule>

				<!-- Module 5: Laundry, Washroom & Bidet -->
				<AccordionModule
					id="module-laundry"
					open={uiBus.openSections['module-laundry']}
					ontoggle={() => uiBus.toggleSection('module-laundry')}
					title={i18n.t('mod_laundry_title')}
					subtitle={i18n.t('mod_laundry_subtitle')}
					headingLevel="h3"
				>
					{#snippet icon()}
						<WashingMachine class="size-5" />
					{/snippet}

					<div class="grid gap-5 sm:grid-cols-2">
						{#each laundryItems as item (item.slug)}
							<GuideCard {item} credentials={data.credentials} />
						{/each}
					</div>
				</AccordionModule>

				<!-- Module 6: Security Safe & Valuables -->
				<AccordionModule
					id="module-safe"
					open={uiBus.openSections['module-safe']}
					ontoggle={() => uiBus.toggleSection('module-safe')}
					title={i18n.t('mod_safe_title')}
					subtitle={i18n.t('mod_safe_subtitle')}
					headingLevel="h3"
				>
					{#snippet icon()}
						<ShieldCheck class="size-5" />
					{/snippet}

					<div class="mx-auto max-w-xl">
						{#each safeItems as item (item.slug)}
							<GuideCard {item} credentials={data.credentials} />
						{/each}
					</div>
				</AccordionModule>

				<!-- Module 7: Connectivity, Getting Around Yufuin, Etiquette & Support Contacts -->
				<AccordionModule
					id="module-around"
					open={uiBus.openSections['module-around']}
					ontoggle={() => uiBus.toggleSection('module-around')}
					title={i18n.t('mod_around_title')}
					subtitle={i18n.t('mod_around_subtitle')}
					headingLevel="h3"
				>
					{#snippet icon()}
						<Compass class="size-5" />
					{/snippet}

					<div class="space-y-8">
						<!-- Inline Offline Wi-Fi QR & Credentials Card -->
						<WifiInlineCard
							ssid={data.credentials.wifiSsid}
							password={data.credentials.wifiPassword}
						/>

						{#if aroundItems.length > 0}
							<div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
								{#each aroundItems as item (item.slug)}
									<GuideCard {item} credentials={data.credentials} />
								{/each}
							</div>
						{/if}

						<!-- Getting Around Yufuin & Regional Access -->
						{@render destinationsBlock(YUFUIN_DESTINATIONS)}

						<!-- Guest Registration, House Etiquette & Emergency Support Contacts -->
						{@render registrationAndSupportBlock(SUPPORT_CONTACTS)}
					</div>
				</AccordionModule>
			</div>
		</section>
	{/if}
</div>
