<script lang="ts">
	import { Languages, RotateCcw, X, ZoomIn, ZoomOut } from '@lucide/svelte';
	import { generateArchitecturalSvgPlaceholder } from '#lib/data.js';
	import { attachLightDismissFallback } from '#lib/dialog.js';
	import { getGuidePicture, getResidencePicture } from '#lib/guide-images.js';
	import { i18n } from '#lib/i18n.svelte.ts';
	import { uiBus } from '#lib/ui-bus.svelte.ts';

	const ZOOM_STEPS = [1, 1.5, 2, 3] as const;

	let dialogEl: HTMLDialogElement | undefined = $state();
	let zoomIndex = $state(0);

	const zoom = $derived(ZOOM_STEPS[zoomIndex]);
	const payload = $derived(uiBus.lightbox);

	const activePicture = $derived.by(() => {
		if (!payload) return undefined;
		if (payload.kind === 'guide' && payload.guideItem) {
			return getGuidePicture(payload.guideItem.photoIndex);
		}
		if (payload.kind === 'residence' && payload.residencePhoto) {
			return getResidencePicture(payload.residencePhoto.id);
		}
		return undefined;
	});

	const badgeText = $derived.by(() => {
		if (!payload) return '';
		if (payload.kind === 'guide' && payload.guideItem) return i18n.t(payload.guideItem.badgeKey);
		if (payload.kind === 'residence' && payload.residencePhoto)
			return i18n.t(payload.residencePhoto.badgeKey);
		return '';
	});

	const titleText = $derived.by(() => {
		if (!payload) return '';
		if (payload.kind === 'guide' && payload.guideItem) return i18n.t(payload.guideItem.titleKey);
		if (payload.kind === 'residence' && payload.residencePhoto)
			return i18n.t(payload.residencePhoto.titleKey);
		return '';
	});

	const descText = $derived.by(() => {
		if (!payload) return '';
		if (payload.kind === 'guide' && payload.guideItem) return i18n.t(payload.guideItem.descKey);
		if (payload.kind === 'residence' && payload.residencePhoto)
			return i18n.t(payload.residencePhoto.descKey);
		return '';
	});

	const applianceLabels = $derived(
		payload?.kind === 'guide' ? (payload.guideItem?.applianceLabels ?? []) : []
	);

	const isBath = $derived(
		(payload?.kind === 'guide' && payload.guideItem?.tone === 'bath') ||
			(payload?.kind === 'residence' && payload.residencePhoto?.tone === 'bath')
	);

	$effect(() => {
		if (!dialogEl) return;
		return attachLightDismissFallback(dialogEl, () => closeModal());
	});

	$effect(() => {
		if (!dialogEl) return;
		if (payload && !dialogEl.open) {
			zoomIndex = 0;
			dialogEl.showModal();
		} else if (!payload && dialogEl.open) {
			dialogEl.close();
		}
	});

	function closeModal() {
		zoomIndex = 0;
		uiBus.closeLightbox();
	}

	function zoomIn() {
		zoomIndex = Math.min(ZOOM_STEPS.length - 1, zoomIndex + 1);
	}

	function zoomOut() {
		zoomIndex = Math.max(0, zoomIndex - 1);
	}

	function resetZoom() {
		zoomIndex = 0;
	}
</script>

<dialog
	bind:this={dialogEl}
	id="photo-lightbox-modal"
	closedby="any"
	aria-labelledby="lightbox-title"
	onclose={() => closeModal()}
	class="m-auto max-h-[92dvh] w-[min(95vw,60rem)] overflow-hidden rounded-2xl border p-0 shadow-2xl"
	style="background-color: var(--bg-card-surface); border-color: var(--border-hinoki-strong); color: var(--text-sumi-bamboo);"
>
	{#if payload}
		<div class="flex max-h-[92dvh] flex-col">
			<!-- Header Bar -->
			<div
				class="flex shrink-0 items-start justify-between gap-3 border-b px-4 py-3.5 sm:px-6"
				style="background-color: var(--bg-hero-wood); border-color: var(--border-hinoki);"
			>
				<div class="min-w-0">
					<span
						class="inline-flex rounded-full border px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.12em] uppercase"
						style={isBath
							? 'background-color: var(--bg-bath-tint); border-color: var(--border-bath); color: var(--accent-bath-mineral);'
							: 'background-color: var(--bg-bamboo-tint); border-color: var(--border-hinoki); color: var(--accent-peach);'}
					>
						{badgeText}
					</span>
					<h2
						id="lightbox-title"
						class="font-editorial mt-1 truncate text-lg font-semibold sm:text-xl"
					>
						{titleText}
					</h2>
				</div>

				<button
					type="button"
					onclick={closeModal}
					aria-label={i18n.t('action_close')}
					class="inline-flex min-h-[46px] min-w-[46px] shrink-0 items-center justify-center rounded-xl border transition-colors"
					style="background-color: var(--bg-card-surface); border-color: var(--border-hinoki-strong); color: var(--text-sumi-bamboo);"
				>
					<X class="size-5" aria-hidden="true" />
				</button>
			</div>

			<!-- Viewport-Fitted Stage: Zero scrollbars at 100%, overflow-auto ONLY when zoomed > 100% -->
			<div
				class="flex min-h-0 flex-1 flex-col {applianceLabels.length > 0
					? 'warm-scroll overflow-y-auto'
					: 'overflow-hidden'}"
			>
				<div
					data-lightbox-stage
					data-zoom={zoom}
					class="flex shrink-0 items-center justify-center p-3 sm:p-5 {zoom > 1
						? 'warm-scroll overflow-auto'
						: 'overflow-hidden'}"
					style="background-color: var(--bg-hinoki-canvas);"
				>
					{#if activePicture}
						<enhanced:img
							src={activePicture}
							alt={titleText}
							class={zoom > 1
								? 'block h-auto max-w-none rounded-xl shadow-sm'
								: applianceLabels.length > 0
									? 'block h-auto max-h-[min(44dvh,calc(92dvh-22rem))] w-auto max-w-full rounded-xl object-contain shadow-sm'
									: 'block h-auto max-h-[calc(92dvh-16rem)] w-auto max-w-full rounded-xl object-contain shadow-sm'}
							style={zoom > 1 ? `width: ${zoom * 100}%;` : undefined}
						/>
					{:else}
						<img
							src={generateArchitecturalSvgPlaceholder(
								titleText,
								badgeText,
								isBath ? 'bath' : 'default'
							)}
							alt={titleText}
							width={800}
							height={600}
							class="block h-auto max-h-[calc(92dvh-16rem)] w-auto max-w-full rounded-xl object-contain"
						/>
					{/if}
				</div>

				<!-- Caption & Optional Translated Appliance Control Table -->
				<div
					class="space-y-4 border-t px-4 py-3.5 sm:px-6"
					style="border-color: var(--border-hinoki);"
				>
					<p class="text-sm leading-relaxed" style="color: var(--text-cedar-muted);">
						{descText}
					</p>

					{#if applianceLabels.length > 0}
						<div class="space-y-2">
							<h3
								class="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase"
								style="color: var(--accent-peach);"
							>
								<Languages class="size-3.5" aria-hidden="true" />
								<span>{i18n.t('lightbox_translation_heading')}</span>
							</h3>

							<div
								class="overflow-x-auto rounded-xl border"
								style="border-color: var(--border-hinoki);"
							>
								<table class="w-full border-collapse text-left text-xs sm:text-sm">
									<thead
										style="background-color: var(--bg-bamboo-tint); color: var(--text-sumi-bamboo);"
									>
										<tr>
											<th class="px-3 py-2 font-semibold">{i18n.t('lightbox_col_jp')}</th>
											<th class="px-3 py-2 font-semibold">{i18n.t('lightbox_col_meaning')}</th>
											<th class="px-3 py-2 font-semibold">{i18n.t('lightbox_col_note')}</th>
										</tr>
									</thead>
									<tbody>
										{#each applianceLabels as row (row.jp)}
											<tr class="border-t" style="border-color: var(--border-hinoki);">
												<td
													class="font-mono-tabular px-3 py-2 font-semibold whitespace-nowrap"
													style="color: var(--accent-peach);"
												>
													{row.jp}
												</td>
												<td class="px-3 py-2 font-medium" style="color: var(--text-sumi-bamboo);">
													{row.meaning[i18n.locale]}
												</td>
												<td class="px-3 py-2" style="color: var(--text-cedar-muted);">
													{row.note[i18n.locale]}
												</td>
											</tr>
										{/each}
									</tbody>
								</table>
							</div>
						</div>
					{/if}
				</div>
			</div>

			<!-- Footer Bar with Zoom Controls & Ergonomic Bottom-Right Close -->
			<div
				class="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t px-4 py-3 sm:px-6"
				style="background-color: var(--bg-card-surface); border-color: var(--border-hinoki);"
			>
				<div class="flex items-center gap-1.5">
					<button
						type="button"
						onclick={zoomOut}
						disabled={zoomIndex === 0}
						aria-label={i18n.t('action_zoom_out')}
						class="inline-flex min-h-[42px] min-w-[42px] items-center justify-center rounded-xl border disabled:opacity-40"
						style="background-color: var(--bg-hinoki-canvas); border-color: var(--border-hinoki-strong);"
					>
						<ZoomOut class="size-4" aria-hidden="true" />
					</button>
					<button
						type="button"
						onclick={resetZoom}
						aria-label={i18n.t('action_zoom_reset')}
						class="font-mono-tabular inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold"
						style="background-color: var(--bg-hinoki-canvas); border-color: var(--border-hinoki-strong);"
					>
						<RotateCcw class="size-3.5" aria-hidden="true" />
						<span>{Math.round(zoom * 100)}%</span>
					</button>
					<button
						type="button"
						onclick={zoomIn}
						disabled={zoomIndex >= ZOOM_STEPS.length - 1}
						aria-label={i18n.t('action_zoom_in')}
						class="inline-flex min-h-[42px] min-w-[42px] items-center justify-center rounded-xl border disabled:opacity-40"
						style="background-color: var(--bg-hinoki-canvas); border-color: var(--border-hinoki-strong);"
					>
						<ZoomIn class="size-4" aria-hidden="true" />
					</button>
				</div>

				<button
					type="button"
					onclick={closeModal}
					class="inline-flex min-h-[46px] items-center gap-2 rounded-xl px-5 py-2 text-sm font-semibold"
					style="background-color: var(--accent-peach-vivid); color: #fffdfb;"
				>
					<span>{i18n.t('action_close')}</span>
				</button>
			</div>
		</div>
	{/if}
</dialog>
