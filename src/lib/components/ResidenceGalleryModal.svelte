<script lang="ts">
	import { Expand, Images, X } from '@lucide/svelte';
	import { RESIDENCE_GALLERY, type ResidencePhoto } from '#lib/data.js';
	import { attachLightDismissFallback } from '#lib/dialog.js';
	import { getResidencePicture } from '#lib/guide-images.js';
	import { i18n } from '#lib/i18n.svelte.ts';
	import { uiBus } from '#lib/ui-bus.svelte.ts';

	let dialogEl: HTMLDialogElement | undefined = $state();

	$effect(() => {
		if (!dialogEl) return;
		return attachLightDismissFallback(dialogEl, () => uiBus.closeGallery());
	});

	$effect(() => {
		if (!dialogEl) return;
		if (uiBus.galleryOpen && !dialogEl.open) {
			dialogEl.showModal();
		} else if (!uiBus.galleryOpen && dialogEl.open) {
			dialogEl.close();
		}
	});

	function inspectPhoto(photo: ResidencePhoto) {
		uiBus.closeGallery();
		requestAnimationFrame(() => {
			uiBus.openResidenceLightbox(photo);
		});
	}
</script>

<dialog
	bind:this={dialogEl}
	id="residence-gallery-modal"
	closedby="any"
	aria-labelledby="residence-gallery-title"
	onclose={() => uiBus.closeGallery()}
	class="m-auto max-h-[92dvh] w-[min(95vw,66rem)] overflow-hidden rounded-2xl border p-0 shadow-2xl"
	style="background-color: var(--bg-card-surface); border-color: var(--border-hinoki-strong); color: var(--text-sumi-bamboo);"
>
	<div class="flex max-h-[92dvh] flex-col">
		<!-- Modal Header -->
		<div
			class="flex shrink-0 items-start justify-between gap-4 border-b px-5 py-4 sm:px-6"
			style="background-color: var(--bg-hero-wood); border-color: var(--border-hinoki);"
		>
			<div>
				<p
					class="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.14em] uppercase"
					style="color: var(--accent-peach);"
				>
					<Images class="size-3.5" aria-hidden="true" />
					<span>{i18n.t('gallery_eyebrow')}</span>
				</p>
				<h2 id="residence-gallery-title" class="font-editorial mt-0.5 text-xl font-semibold">
					{i18n.t('gallery_title')}
				</h2>
				<p class="mt-0.5 text-xs sm:text-sm" style="color: var(--text-cedar-muted);">
					{i18n.t('gallery_subtitle')}
				</p>
			</div>

			<button
				type="button"
				onclick={() => uiBus.closeGallery()}
				aria-label={i18n.t('action_close')}
				class="inline-flex min-h-[46px] min-w-[46px] shrink-0 items-center justify-center rounded-xl border transition-colors"
				style="background-color: var(--bg-card-surface); border-color: var(--border-hinoki-strong); color: var(--text-sumi-bamboo);"
			>
				<X class="size-5" aria-hidden="true" />
			</button>
		</div>

		<!-- 7-Photo Grid -->
		<div class="warm-scroll flex-1 overflow-y-auto p-5 sm:p-6">
			<div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
				{#each RESIDENCE_GALLERY as photo (photo.id)}
					{@const picture = getResidencePicture(photo.id)}
					{@const badge = i18n.t(photo.badgeKey)}
					{@const title = i18n.t(photo.titleKey)}
					{@const desc = i18n.t(photo.descKey)}
					{@const isBath = photo.tone === 'bath'}

					<button
						type="button"
						onclick={() => inspectPhoto(photo)}
						class="group flex flex-col overflow-hidden rounded-2xl border text-left transition-shadow hover:shadow-md"
						style="background-color: var(--bg-hinoki-canvas); border-color: {isBath
							? 'var(--border-bath)'
							: 'var(--border-hinoki)'};"
					>
						<div
							class="relative aspect-[4/3] w-full overflow-hidden border-b"
							style="border-color: var(--border-hinoki);"
						>
							<enhanced:img
								src={picture}
								alt={title}
								sizes="(min-width: 1024px) 310px, (min-width: 640px) 45vw, 90vw"
								loading="lazy"
								decoding="async"
								fetchpriority="low"
								class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
							/>
							<span
								class="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold"
								style="background-color: color-mix(in oklab, var(--bg-card-surface) 92%, transparent); border-color: var(--border-hinoki-strong); color: var(--text-sumi-bamboo);"
							>
								<Expand class="size-3" aria-hidden="true" />
								<span>{i18n.t('action_enlarge_photo')}</span>
							</span>
						</div>

						<div class="space-y-1 p-3.5">
							<span
								class="inline-flex rounded-full border px-2 py-0.5 text-[10px] font-semibold tracking-[0.12em] uppercase"
								style={isBath
									? 'background-color: var(--bg-bath-tint); border-color: var(--border-bath); color: var(--accent-bath-mineral);'
									: 'background-color: var(--bg-bamboo-tint); border-color: var(--border-hinoki); color: var(--accent-peach);'}
							>
								{badge}
							</span>
							<div
								class="font-editorial text-base font-semibold"
								style="color: var(--text-sumi-bamboo);"
							>
								{title}
							</div>
							<p class="text-xs leading-relaxed" style="color: var(--text-cedar-muted);">
								{desc}
							</p>
						</div>
					</button>
				{/each}
			</div>
		</div>

		<!-- Modal Footer -->
		<div
			class="flex shrink-0 justify-end border-t px-5 py-3 sm:px-6"
			style="border-color: var(--border-hinoki);"
		>
			<button
				type="button"
				onclick={() => uiBus.closeGallery()}
				class="inline-flex min-h-[46px] items-center gap-2 rounded-xl border px-5 py-2 text-sm font-semibold"
				style="background-color: var(--bg-hero-wood); border-color: var(--border-hinoki-strong); color: var(--text-sumi-bamboo);"
			>
				{i18n.t('action_close')}
			</button>
		</div>
	</div>
</dialog>
