<script lang="ts">
	import {
		ArrowRight,
		Car,
		Expand,
		ExternalLink,
		Flame,
		Languages,
		Lightbulb,
		Power,
		Recycle,
		Snowflake,
		Trash2
	} from '@lucide/svelte';
	import {
		buildParkingNavigationUrl,
		generateArchitecturalSvgPlaceholder,
		type GuideItem,
		type ResidenceCredentials
	} from '#lib/data.js';
	import { getGuidePicture } from '#lib/guide-images.js';
	import { i18n } from '#lib/i18n.svelte.ts';
	import { uiBus } from '#lib/ui-bus.svelte.ts';
	import MaskedPinPill from './MaskedPinPill.svelte';

	interface Props {
		item: GuideItem;
		credentials: ResidenceCredentials;
		fetchPriority?: 'high' | 'low';
	}

	let { item, credentials, fetchPriority }: Props = $props();

	const picture = $derived(getGuidePicture(item.photoIndex));
	const badgeText = $derived(i18n.t(item.badgeKey));
	const titleText = $derived(i18n.t(item.titleKey));
	const descText = $derived(i18n.t(item.descKey));
	const isBathTone = $derived(item.tone === 'bath');
	let imgFailed = $state(false);

	const fallbackSvg = $derived(
		generateArchitecturalSvgPlaceholder(titleText, badgeText, isBathTone ? 'bath' : 'default')
	);

	// Interactive Panasonic HK9812 ceiling light mode state
	type LightMode = 'full' | 'normal' | 'dim' | 'night' | 'off';
	let activeLightMode = $state<LightMode>('full');
	const LIGHT_MODES: ReadonlyArray<{
		id: LightMode;
		btnKey:
			'light_btn_full' | 'light_btn_normal' | 'light_btn_dim' | 'light_btn_night' | 'light_btn_off';
		descKey:
			| 'light_desc_full'
			| 'light_desc_normal'
			| 'light_desc_dim'
			| 'light_desc_night'
			| 'light_desc_off';
	}> = [
		{ id: 'full', btnKey: 'light_btn_full', descKey: 'light_desc_full' },
		{ id: 'normal', btnKey: 'light_btn_normal', descKey: 'light_desc_normal' },
		{ id: 'dim', btnKey: 'light_btn_dim', descKey: 'light_desc_dim' },
		{ id: 'night', btnKey: 'light_btn_night', descKey: 'light_desc_night' },
		{ id: 'off', btnKey: 'light_btn_off', descKey: 'light_desc_off' }
	];
	const activeLightDesc = $derived(
		LIGHT_MODES.find((m) => m.id === activeLightMode)?.descKey ?? 'light_desc_full'
	);

	// Interactive PURPOSE MC-100 7-step hot water simulator (40°C default matching real panel)
	const HW_TEMPS = [38, 40, 41, 42, 45, 50, 60] as const;
	let hwPower = $state(true);
	let hwStepIndex = $state(1); // 40°C default matching photographed MC-100 display
	const hwTemp = $derived(HW_TEMPS[hwStepIndex]);

	const effectiveLoading = $derived(item.eagerPriority ? 'eager' : 'lazy');
	const effectivePriority = $derived(fetchPriority);
</script>

<article
	data-guide-slug={item.slug}
	class="flex h-full flex-col overflow-hidden rounded-2xl border transition-shadow hover:shadow-md"
	style="background-color: var(--bg-card-surface); border-color: {isBathTone
		? 'var(--border-bath)'
		: 'var(--border-hinoki)'}; box-shadow: var(--shadow-card);"
>
	<!-- 4:3 Photo Stage -->
	<button
		type="button"
		onclick={() => uiBus.openGuideLightbox(item)}
		aria-label="{i18n.t('action_enlarge_photo')}: {titleText}"
		class="group relative block aspect-[4/3] w-full overflow-hidden border-b text-left"
		style="background-color: var(--bg-hero-wood); border-color: {isBathTone
			? 'var(--border-bath)'
			: 'var(--border-hinoki)'};"
	>
		{#if picture && !imgFailed}
			<enhanced:img
				src={picture}
				alt={titleText}
				sizes="(min-width: 1024px) 440px, (min-width: 640px) 48vw, 94vw"
				loading={effectiveLoading}
				decoding={item.eagerPriority ? 'sync' : 'async'}
				fetchpriority={effectivePriority}
				onerror={() => (imgFailed = true)}
				class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
			/>
		{:else}
			<img
				src={fallbackSvg}
				alt={titleText}
				width={800}
				height={600}
				loading={effectiveLoading}
				decoding="async"
				class="h-full w-full object-cover"
			/>
		{/if}

		<span
			class="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold backdrop-blur-xs transition-opacity"
			style="background-color: color-mix(in oklab, var(--bg-card-surface) 90%, transparent); border-color: var(--border-hinoki-strong); color: var(--text-sumi-bamboo);"
		>
			<Expand class="size-3.5" aria-hidden="true" />
			<span>{i18n.t('action_enlarge_photo')}</span>
		</span>
	</button>

	<!-- Editorial Body -->
	<div class="flex flex-1 flex-col gap-3 p-4 sm:p-5">
		<div class="space-y-1.5">
			<span
				class="inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.12em] uppercase"
				style={isBathTone
					? 'background-color: var(--bg-bath-tint); border-color: var(--border-bath); color: var(--accent-bath-mineral);'
					: 'background-color: var(--bg-bamboo-tint); border-color: var(--border-hinoki); color: var(--accent-peach);'}
			>
				{badgeText}
			</span>

			<h3
				class="font-editorial text-lg leading-snug font-semibold"
				style="color: var(--text-sumi-bamboo);"
			>
				{titleText}
			</h3>

			<p class="text-sm leading-relaxed" style="color: var(--text-cedar-muted);">
				{descText}
			</p>
		</div>

		<!-- Inline Specialized Interactive Widgets -->
		{#if item.interactiveWidget === 'parking-map'}
			<div class="mt-auto pt-1">
				<!-- eslint-disable svelte/no-navigation-without-resolve -->
				<a
					href={buildParkingNavigationUrl()}
					target="_blank"
					rel="noopener noreferrer"
					class="inline-flex min-h-[40px] items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition-opacity hover:opacity-90"
					style="background-color: var(--accent-peach-vivid); color: #fffdfb;"
				>
					<!-- eslint-enable svelte/no-navigation-without-resolve -->
					<Car class="size-3.5" aria-hidden="true" />
					<span>{i18n.t('hero_cta_parking')}</span>
					<ExternalLink class="size-3.5" aria-hidden="true" />
				</a>
			</div>
		{:else if item.interactiveWidget === 'postbox-pin'}
			<div class="mt-auto pt-1">
				<MaskedPinPill pin={credentials.accessPin} label={i18n.t('pin_label_postbox')} compact />
			</div>
		{:else if item.interactiveWidget === 'safe-pin'}
			<div class="mt-auto space-y-2.5 pt-1">
				<MaskedPinPill pin={credentials.safePin} label={i18n.t('pin_label_safe')} compact />
				<p
					class="rounded-xl border px-3 py-2 text-xs leading-relaxed"
					style="background-color: var(--status-warning-bg); border-color: var(--border-hinoki); color: var(--status-warning-ink);"
				>
					{i18n.t('safe_checkout_note')}
				</p>
			</div>
		{:else if item.interactiveWidget === 'lighting-remote'}
			<div
				class="mt-auto space-y-2.5 rounded-xl border p-3.5"
				style="background-color: var(--bg-hinoki-canvas); border-color: var(--border-hinoki);"
			>
				<div
					class="flex items-center gap-1.5 text-xs font-semibold"
					style="color: var(--accent-peach);"
				>
					<Lightbulb class="size-3.5" aria-hidden="true" />
					<span>{i18n.t('light_widget_title')}</span>
				</div>
				<div class="flex flex-wrap gap-1.5">
					{#each LIGHT_MODES as mode (mode.id)}
						<button
							type="button"
							onclick={() => (activeLightMode = mode.id)}
							aria-pressed={activeLightMode === mode.id}
							class="rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors"
							style={activeLightMode === mode.id
								? 'background-color: var(--accent-peach-vivid); border-color: transparent; color: #fffdfb;'
								: 'background-color: var(--bg-card-surface); border-color: var(--border-hinoki); color: var(--text-sumi-bamboo);'}
						>
							{i18n.t(mode.btnKey)}
						</button>
					{/each}
				</div>
				<p class="text-xs leading-relaxed" style="color: var(--text-cedar-muted);">
					{i18n.t(activeLightDesc)}
				</p>
			</div>
		{:else if item.interactiveWidget === 'hot-water-sim'}
			<div
				class="mt-auto space-y-3 rounded-xl border p-3.5"
				style="background-color: var(--bg-hinoki-canvas); border-color: var(--border-hinoki);"
			>
				<div class="flex items-center justify-between gap-2">
					<span
						class="inline-flex items-center gap-1.5 text-xs font-semibold"
						style="color: var(--accent-peach);"
					>
						<Flame class="size-3.5" aria-hidden="true" />
						<span>{i18n.t('hw_widget_title')}</span>
					</span>
					<button
						type="button"
						onclick={() => (hwPower = !hwPower)}
						aria-pressed={hwPower}
						class="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors"
						style={hwPower
							? 'background-color: var(--status-success-bg); border-color: transparent; color: var(--status-success-ink);'
							: 'background-color: var(--bg-card-surface); border-color: var(--border-hinoki-strong); color: var(--text-cedar-muted);'}
					>
						<Power class="size-3.5" aria-hidden="true" />
						<span>{hwPower ? i18n.t('hw_power_on') : i18n.t('hw_power_off')}</span>
					</button>
				</div>

				<div class="flex items-baseline justify-between gap-2">
					<span class="text-xs" style="color: var(--text-cedar-muted);">
						{i18n.t('hw_temp_label')}
					</span>
					<span
						class="font-mono-tabular text-xl font-semibold"
						style="color: {hwPower ? 'var(--accent-peach)' : 'var(--text-cedar-muted)'};"
					>
						{hwPower ? `${hwTemp}°C` : '--°C'}
					</span>
				</div>

				<!-- 7-Step Bar Scale (38°C..60°C) -->
				<div class="grid grid-cols-7 gap-1.5" role="group" aria-label={i18n.t('hw_temp_label')}>
					{#each HW_TEMPS as temp, idx (temp)}
						<button
							type="button"
							disabled={!hwPower}
							onclick={() => (hwStepIndex = idx)}
							aria-pressed={hwPower && hwStepIndex === idx}
							class="font-mono-tabular flex flex-col items-center justify-end gap-1 rounded-lg border py-1.5 text-[11px] font-semibold transition-colors"
							style={hwPower && idx <= hwStepIndex
								? 'background-color: var(--accent-peach-vivid); border-color: transparent; color: #fffdfb;'
								: 'background-color: var(--bg-card-surface); border-color: var(--border-hinoki); color: var(--text-cedar-muted);'}
						>
							<span
								class="block w-1.5 rounded-full"
								style="height: {10 + idx * 3}px; background-color: {hwPower && idx <= hwStepIndex
									? '#fffdfb'
									: 'var(--border-hinoki-strong)'};"
							></span>
							<span>{temp}°</span>
						</button>
					{/each}
				</div>

				<p class="text-xs leading-relaxed" style="color: var(--text-cedar-muted);">
					{i18n.t('hw_step_hint')}
				</p>

				<div
					class="flex items-start gap-2 rounded-lg border px-2.5 py-2 text-xs leading-relaxed"
					style="background-color: var(--bg-card-surface); border-color: var(--border-hinoki); color: var(--text-cedar-muted);"
				>
					<Snowflake
						class="mt-0.5 size-3.5 shrink-0"
						style="color: var(--accent-bath-mineral);"
						aria-hidden="true"
					/>
					<span>{i18n.t('hw_winter_note')}</span>
				</div>

				<button
					type="button"
					onclick={() => uiBus.jumpToSection('module-onsen')}
					class="inline-flex items-center gap-1.5 text-xs font-semibold underline-offset-4 hover:underline"
					style="color: var(--accent-bath-mineral);"
				>
					<span>{i18n.t('hw_jump_bath')}</span>
					<ArrowRight class="size-3.5" aria-hidden="true" />
				</button>
			</div>
		{:else if item.interactiveWidget === 'waste-sorting'}
			<!-- Exact Left-to-Right Physical Bin Order from 30.webp & info (7) -->
			<div class="mt-auto grid gap-2 pt-1">
				<div
					class="flex items-start gap-2.5 rounded-xl border p-2.5"
					style="background-color: var(--bg-hinoki-canvas); border-color: var(--border-hinoki);"
				>
					<Recycle
						class="mt-0.5 size-4 shrink-0"
						style="color: var(--accent-hinoki-wood);"
						aria-hidden="true"
					/>
					<div>
						<div class="text-xs font-semibold" style="color: var(--text-sumi-bamboo);">
							{i18n.t('waste_plastic_title')}
						</div>
						<p class="text-xs leading-snug" style="color: var(--text-cedar-muted);">
							{i18n.t('waste_plastic_desc')}
						</p>
					</div>
				</div>

				<div
					class="flex items-start gap-2.5 rounded-xl border p-2.5"
					style="background-color: var(--status-success-bg); border-color: var(--border-hinoki);"
				>
					<Recycle
						class="mt-0.5 size-4 shrink-0"
						style="color: var(--status-success-ink);"
						aria-hidden="true"
					/>
					<div>
						<div class="text-xs font-semibold" style="color: var(--text-sumi-bamboo);">
							{i18n.t('waste_cans_title')}
						</div>
						<p class="text-xs leading-snug" style="color: var(--text-cedar-muted);">
							{i18n.t('waste_cans_desc')}
						</p>
					</div>
				</div>

				<div
					class="flex items-start gap-2.5 rounded-xl border p-2.5"
					style="background-color: var(--bg-bamboo-tint); border-color: var(--border-hinoki);"
				>
					<Trash2
						class="mt-0.5 size-4 shrink-0"
						style="color: var(--accent-peach);"
						aria-hidden="true"
					/>
					<div>
						<div class="text-xs font-semibold" style="color: var(--text-sumi-bamboo);">
							{i18n.t('waste_burnable_title')}
						</div>
						<p class="text-xs leading-snug" style="color: var(--text-cedar-muted);">
							{i18n.t('waste_burnable_desc')}
						</p>
					</div>
				</div>
			</div>
		{/if}

		<!-- Appliance Translation Chip Preview -->
		{#if item.applianceLabels && item.applianceLabels.length > 0}
			<div class="mt-auto border-t pt-3" style="border-color: var(--border-hinoki);">
				<button
					type="button"
					onclick={() => uiBus.openGuideLightbox(item)}
					class="flex w-full items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left text-xs font-medium transition-colors"
					style="background-color: var(--bg-hinoki-canvas); border-color: var(--border-hinoki); color: var(--text-sumi-bamboo);"
				>
					<span class="inline-flex items-center gap-1.5">
						<Languages class="size-3.5" style="color: var(--accent-peach);" aria-hidden="true" />
						<span>{i18n.t('lightbox_translation_heading')}</span>
					</span>
					<span
						class="font-mono-tabular truncate text-[11px]"
						style="color: var(--text-cedar-muted);"
					>
						{item.applianceLabels
							.slice(0, 2)
							.map((l) => l.jp)
							.join(' · ')}
					</span>
				</button>
			</div>
		{/if}
	</div>
</article>
