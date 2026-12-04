<script lang="ts">
	import { Car, ChevronLeft, ChevronRight, Expand, ExternalLink } from '@lucide/svelte';
	import {
		buildParkingNavigationUrl,
		generateArchitecturalSvgPlaceholder,
		type GuideItem
	} from '#lib/data.js';
	import { getGuidePicture } from '#lib/guide-images.js';
	import { i18n } from '#lib/i18n.svelte.ts';
	import { uiBus } from '#lib/ui-bus.svelte.ts';

	interface Props {
		items: readonly GuideItem[];
	}

	let { items }: Props = $props();
	let trackEl: HTMLDivElement | undefined = $state();
	let activeIndex = $state(0);

	function scrollToSlide(index: number) {
		if (!trackEl || items.length === 0) return;
		const clamped = Math.max(0, Math.min(items.length - 1, index));
		activeIndex = clamped;
		const child = trackEl.children.item(clamped) as HTMLElement | null;
		if (!child) return;
		const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		trackEl.scrollTo({
			left: child.offsetLeft - trackEl.offsetLeft,
			behavior: prefersReduced ? 'instant' : 'smooth'
		});
	}

	function handleTrackScroll() {
		if (!trackEl || items.length === 0) return;
		const firstCard = trackEl.children.item(0) as HTMLElement | null;
		if (!firstCard) return;
		const stepWidth = firstCard.offsetWidth + 16;
		if (stepWidth <= 0) return;
		const approx = Math.round(trackEl.scrollLeft / stepWidth);
		activeIndex = Math.max(0, Math.min(items.length - 1, approx));
	}
</script>

<div class="space-y-4">
	<!-- Controls Bar -->
	<div class="flex flex-wrap items-center justify-between gap-3">
		<span
			class="font-mono-tabular inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium"
			style="background-color: var(--bg-bamboo-tint); border-color: var(--border-hinoki); color: var(--text-cedar-muted);"
			aria-live="polite"
		>
			{i18n.t('carousel_stage_of', { current: activeIndex + 1, total: items.length })}
		</span>

		<div class="flex items-center gap-2">
			<button
				type="button"
				onclick={() => scrollToSlide(activeIndex - 1)}
				disabled={activeIndex === 0}
				aria-label={i18n.t('carousel_prev')}
				class="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border transition-opacity disabled:opacity-40"
				style="background-color: var(--bg-card-surface); border-color: var(--border-hinoki-strong); color: var(--text-sumi-bamboo);"
			>
				<ChevronLeft class="size-5" aria-hidden="true" />
			</button>
			<button
				type="button"
				onclick={() => scrollToSlide(activeIndex + 1)}
				disabled={activeIndex >= items.length - 1}
				aria-label={i18n.t('carousel_next')}
				class="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border transition-opacity disabled:opacity-40"
				style="background-color: var(--bg-card-surface); border-color: var(--border-hinoki-strong); color: var(--text-sumi-bamboo);"
			>
				<ChevronRight class="size-5" aria-hidden="true" />
			</button>
		</div>
	</div>

	<!-- Horizontal Snap Track -->
	<div
		bind:this={trackEl}
		onscroll={handleTrackScroll}
		class="warm-scroll flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3"
		role="region"
		aria-label={i18n.t('sub_a_title')}
	>
		{#each items as item, idx (item.slug)}
			{@const picture = getGuidePicture(item.photoIndex)}
			{@const badgeText = i18n.t(item.badgeKey)}
			{@const titleText = i18n.t(item.titleKey)}
			{@const descText = i18n.t(item.descKey)}
			{@const isLcp = idx < 2 && Boolean(item.eagerPriority)}

			<article
				data-guide-slug={item.slug}
				class="flex w-[86%] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border sm:w-[48%] lg:w-[46%]"
				style="background-color: var(--bg-card-surface); border-color: var(--border-hinoki);"
			>
				<button
					type="button"
					onclick={() => uiBus.openGuideLightbox(item)}
					aria-label="{i18n.t('action_enlarge_photo')}: {titleText}"
					class="group relative block aspect-[4/3] w-full overflow-hidden border-b text-left"
					style="background-color: var(--bg-hero-wood); border-color: var(--border-hinoki);"
				>
					{#if picture}
						<enhanced:img
							src={picture}
							alt={titleText}
							sizes="(min-width: 1024px) 440px, (min-width: 640px) 48vw, 86vw"
							loading={isLcp ? 'eager' : 'lazy'}
							decoding={isLcp ? 'sync' : 'async'}
							fetchpriority={isLcp ? undefined : 'low'}
							class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
						/>
					{:else}
						<img
							src={generateArchitecturalSvgPlaceholder(titleText, badgeText)}
							alt={titleText}
							width={800}
							height={600}
							loading={isLcp ? 'eager' : 'lazy'}
							class="h-full w-full object-cover"
						/>
					{/if}
					<span
						class="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold backdrop-blur-xs"
						style="background-color: color-mix(in oklab, var(--bg-card-surface) 90%, transparent); border-color: var(--border-hinoki-strong); color: var(--text-sumi-bamboo);"
					>
						<Expand class="size-3.5" aria-hidden="true" />
						<span>{i18n.t('action_enlarge_photo')}</span>
					</span>
				</button>

				<div class="flex flex-1 flex-col gap-1.5 p-4">
					<span
						class="inline-flex w-fit items-center rounded-full border px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.12em] uppercase"
						style="background-color: var(--bg-bamboo-tint); border-color: var(--border-hinoki); color: var(--accent-peach);"
					>
						{badgeText}
					</span>
					<h4
						class="font-editorial text-base font-semibold"
						style="color: var(--text-sumi-bamboo);"
					>
						{titleText}
					</h4>
					<p class="text-sm leading-relaxed" style="color: var(--text-cedar-muted);">
						{descText}
					</p>
					{#if item.interactiveWidget === 'parking-map'}
						<div class="pt-1.5">
							<!-- eslint-disable svelte/no-navigation-without-resolve -->
							<a
								href={buildParkingNavigationUrl()}
								target="_blank"
								rel="noopener noreferrer"
								class="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-opacity hover:opacity-90"
								style="background-color: var(--accent-peach-vivid); color: #fffdfb;"
							>
								<!-- eslint-enable svelte/no-navigation-without-resolve -->
								<Car class="size-3.5" aria-hidden="true" />
								<span>{i18n.t('hero_cta_parking')}</span>
								<ExternalLink class="size-3" aria-hidden="true" />
							</a>
						</div>
					{/if}
				</div>
			</article>
		{/each}
	</div>

	<!-- Stage Dots -->
	<div
		class="flex items-center justify-center gap-2"
		role="tablist"
		aria-label={i18n.t('sub_a_title')}
	>
		{#each items as item, idx (item.slug)}
			<button
				type="button"
				role="tab"
				aria-selected={activeIndex === idx}
				aria-label={i18n.t(item.titleKey)}
				onclick={() => scrollToSlide(idx)}
				class="h-2.5 rounded-full transition-all"
				style="width: {activeIndex === idx ? '26px' : '10px'}; background-color: {activeIndex ===
				idx
					? 'var(--accent-peach-vivid)'
					: 'var(--border-hinoki-strong)'};"
			></button>
		{/each}
	</div>
</div>
