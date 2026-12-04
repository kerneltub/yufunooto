<script lang="ts">
	import {
		Bath,
		ChevronsDownUp,
		ChevronsUpDown,
		Compass,
		DoorOpen,
		Home,
		Images,
		KeyRound,
		Map,
		MapPinned,
		ShieldCheck,
		Sofa,
		UtensilsCrossed,
		WashingMachine,
		Wifi,
		X
	} from '@lucide/svelte';
	import { attachLightDismissFallback } from '#lib/dialog.js';
	import { i18n, type MessageKey } from '#lib/i18n.svelte.ts';
	import { uiBus } from '#lib/ui-bus.svelte.ts';

	interface NavEntry {
		id: string;
		labelKey: MessageKey;
		icon:
			| 'Home'
			| 'Map'
			| 'MapPinned'
			| 'KeyRound'
			| 'DoorOpen'
			| 'Sofa'
			| 'UtensilsCrossed'
			| 'Bath'
			| 'WashingMachine'
			| 'ShieldCheck'
			| 'Compass';
		bathTone?: boolean;
	}

	const OVERVIEW_LINKS: readonly NavEntry[] = [
		{ id: 'section-hero', labelKey: 'sidebar_overview', icon: 'Home' }
	];

	const PART_1_LINKS: readonly NavEntry[] = [
		{ id: 'section-route-map', labelKey: 'sidebar_route_map', icon: 'Map' },
		{ id: 'section-arrival-route', labelKey: 'sidebar_arrival_route', icon: 'MapPinned' },
		{ id: 'section-entry-postbox', labelKey: 'sidebar_postbox_key', icon: 'KeyRound' },
		{ id: 'section-entry-genkan', labelKey: 'sidebar_genkan', icon: 'DoorOpen' }
	];

	const PART_2_LINKS: readonly NavEntry[] = [
		{ id: 'module-living', labelKey: 'sidebar_module_living', icon: 'Sofa' },
		{ id: 'module-kitchen', labelKey: 'sidebar_module_kitchen', icon: 'UtensilsCrossed' },
		{ id: 'module-onsen', labelKey: 'sidebar_module_bath', icon: 'Bath', bathTone: true },
		{ id: 'module-laundry', labelKey: 'sidebar_module_laundry', icon: 'WashingMachine' },
		{ id: 'module-safe', labelKey: 'sidebar_module_safe', icon: 'ShieldCheck' },
		{ id: 'module-around', labelKey: 'sidebar_module_around', icon: 'Compass' }
	];

	let drawerEl: HTMLDialogElement | undefined = $state();

	$effect(() => {
		if (!drawerEl) return;
		return attachLightDismissFallback(drawerEl, () => uiBus.closeMobileDrawer());
	});

	$effect(() => {
		if (!drawerEl) return;
		if (uiBus.mobileDrawerOpen && !drawerEl.open) {
			drawerEl.showModal();
		} else if (!uiBus.mobileDrawerOpen && drawerEl.open) {
			drawerEl.close();
		}
	});

	function selectSection(id: string) {
		uiBus.jumpToSection(id);
	}
</script>

{#snippet navIcon(name: NavEntry['icon'])}
	{#if name === 'Home'}
		<Home class="size-4 shrink-0" aria-hidden="true" />
	{:else if name === 'Map'}
		<Map class="size-4 shrink-0" aria-hidden="true" />
	{:else if name === 'MapPinned'}
		<MapPinned class="size-4 shrink-0" aria-hidden="true" />
	{:else if name === 'KeyRound'}
		<KeyRound class="size-4 shrink-0" aria-hidden="true" />
	{:else if name === 'DoorOpen'}
		<DoorOpen class="size-4 shrink-0" aria-hidden="true" />
	{:else if name === 'Sofa'}
		<Sofa class="size-4 shrink-0" aria-hidden="true" />
	{:else if name === 'UtensilsCrossed'}
		<UtensilsCrossed class="size-4 shrink-0" aria-hidden="true" />
	{:else if name === 'Bath'}
		<Bath class="size-4 shrink-0" aria-hidden="true" />
	{:else if name === 'WashingMachine'}
		<WashingMachine class="size-4 shrink-0" aria-hidden="true" />
	{:else if name === 'ShieldCheck'}
		<ShieldCheck class="size-4 shrink-0" aria-hidden="true" />
	{:else}
		<Compass class="size-4 shrink-0" aria-hidden="true" />
	{/if}
{/snippet}

{#snippet navList(items: readonly NavEntry[])}
	<ul class="space-y-1">
		{#each items as entry (entry.id)}
			{@const isActive = uiBus.activeSectionId === entry.id}
			{@const accentColor = entry.bathTone
				? 'var(--accent-bath-mineral)'
				: 'var(--accent-peach-vivid)'}
			<li>
				<button
					type="button"
					onclick={() => selectSection(entry.id)}
					aria-current={isActive ? 'location' : undefined}
					class="relative flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm transition-colors"
					style={isActive
						? `background-color: var(--bg-bamboo-tint); color: var(--text-sumi-bamboo); font-weight: 600;`
						: 'color: var(--text-cedar-muted);'}
				>
					{#if isActive}
						<span
							class="absolute top-1.5 bottom-1.5 left-0 w-[3px] rounded-r-full"
							style="background-color: {accentColor};"
							aria-hidden="true"
						></span>
					{/if}
					<span style="color: {isActive ? accentColor : 'var(--text-cedar-muted)'};">
						{@render navIcon(entry.icon)}
					</span>
					<span class="truncate">{i18n.t(entry.labelKey)}</span>
				</button>
			</li>
		{/each}
	</ul>
{/snippet}

{#snippet indexContent()}
	<nav aria-label={i18n.t('sidebar_heading')} class="space-y-5">
		<div>
			{@render navList(OVERVIEW_LINKS)}
		</div>

		<div class="space-y-1.5">
			<div
				class="px-3 text-[11px] font-semibold tracking-[0.12em] uppercase"
				style="color: var(--accent-peach);"
			>
				{i18n.t('sidebar_part1_label')}
			</div>
			{@render navList(PART_1_LINKS)}
		</div>

		<div class="space-y-1.5">
			<div
				class="px-3 text-[11px] font-semibold tracking-[0.12em] uppercase"
				style="color: var(--accent-peach);"
			>
				{i18n.t('sidebar_part2_label')}
			</div>
			{@render navList(PART_2_LINKS)}
		</div>

		<!-- Quick Utility Controls -->
		<div class="space-y-2 border-t pt-4" style="border-color: var(--border-hinoki);">
			<div
				class="px-1 text-[11px] font-semibold tracking-[0.12em] uppercase"
				style="color: var(--text-cedar-muted);"
			>
				{i18n.t('sidebar_utilities_label')}
			</div>

			<div class="grid grid-cols-2 gap-2">
				<button
					type="button"
					onclick={() => {
						uiBus.expandAllModules();
						uiBus.closeMobileDrawer();
					}}
					class="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-medium"
					style="background-color: var(--bg-card-surface); border-color: var(--border-hinoki); color: var(--text-sumi-bamboo);"
				>
					<ChevronsUpDown class="size-3.5" aria-hidden="true" />
					<span class="truncate">{i18n.t('action_expand_all')}</span>
				</button>
				<button
					type="button"
					onclick={() => {
						uiBus.collapseAllModules();
						uiBus.closeMobileDrawer();
					}}
					class="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-medium"
					style="background-color: var(--bg-card-surface); border-color: var(--border-hinoki); color: var(--text-sumi-bamboo);"
				>
					<ChevronsDownUp class="size-3.5" aria-hidden="true" />
					<span class="truncate">{i18n.t('action_collapse_all')}</span>
				</button>
			</div>

			<button
				type="button"
				onclick={() => {
					uiBus.closeMobileDrawer();
					uiBus.openGallery();
				}}
				class="flex min-h-[42px] w-full items-center gap-2.5 rounded-xl border px-3 py-2 text-xs font-semibold"
				style="background-color: var(--bg-card-surface); border-color: var(--border-hinoki-strong); color: var(--text-sumi-bamboo);"
			>
				<Images class="size-4" style="color: var(--accent-peach);" aria-hidden="true" />
				<span>{i18n.t('nav_residence_gallery')}</span>
			</button>

			<button
				type="button"
				onclick={() => {
					uiBus.closeMobileDrawer();
					uiBus.openWifiModal();
				}}
				class="flex min-h-[42px] w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold"
				style="background-color: var(--accent-peach-vivid); color: #fffdfb;"
			>
				<Wifi class="size-4" aria-hidden="true" />
				<span>{i18n.t('nav_wifi_qr')}</span>
			</button>
		</div>
	</nav>
{/snippet}

<!-- Persistent Desktop Left-Hand Index Sidebar (lg: / >=1024px, ON by default) -->
{#if uiBus.sidebarOpen}
	<aside aria-label={i18n.t('sidebar_heading')} class="hidden w-[272px] shrink-0 lg:block">
		<div
			class="warm-scroll sticky top-20 max-h-[calc(100dvh-6.25rem)] overflow-y-auto rounded-2xl border p-4"
			style="background-color: var(--bg-card-surface); border-color: var(--border-hinoki);"
		>
			<div
				class="mb-3 flex items-center justify-between border-b pb-2.5"
				style="border-color: var(--border-hinoki);"
			>
				<span class="font-editorial text-sm font-semibold" style="color: var(--text-sumi-bamboo);">
					{i18n.t('sidebar_heading')}
				</span>
			</div>
			{@render indexContent()}
		</div>
	</aside>
{/if}

<!-- Left-Anchored Mobile Index Drawer (<1024px) -->
<dialog
	bind:this={drawerEl}
	id="mobile-index-drawer"
	closedby="any"
	aria-label={i18n.t('sidebar_heading')}
	onclose={() => uiBus.closeMobileDrawer()}
	class="m-0 mr-auto h-dvh max-h-dvh w-[min(86vw,310px)] max-w-none overflow-hidden rounded-r-2xl border-r p-0 shadow-2xl"
	style="background-color: var(--bg-card-surface); border-color: var(--border-hinoki-strong); color: var(--text-sumi-bamboo);"
>
	<div class="flex h-full flex-col">
		<div
			class="flex shrink-0 items-center justify-between border-b px-4 py-3.5"
			style="background-color: var(--bg-hero-wood); border-color: var(--border-hinoki);"
		>
			<span class="font-editorial text-base font-semibold">
				{i18n.t('sidebar_heading')}
			</span>
			<button
				type="button"
				onclick={() => uiBus.closeMobileDrawer()}
				aria-label={i18n.t('action_close')}
				class="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border"
				style="background-color: var(--bg-card-surface); border-color: var(--border-hinoki-strong); color: var(--text-sumi-bamboo);"
			>
				<X class="size-5" aria-hidden="true" />
			</button>
		</div>

		<div class="warm-scroll flex-1 overflow-y-auto p-4 pb-8">
			{@render indexContent()}
		</div>
	</div>
</dialog>
