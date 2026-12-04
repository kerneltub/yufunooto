<script lang="ts">
	import { X } from '@lucide/svelte';
	import { attachLightDismissFallback } from '#lib/dialog.js';
	import { i18n } from '#lib/i18n.svelte.ts';
	import { uiBus } from '#lib/ui-bus.svelte.ts';
	import WifiInlineCard from './WifiInlineCard.svelte';

	interface Props {
		ssid: string;
		password: string;
	}

	let { ssid, password }: Props = $props();
	let dialogEl: HTMLDialogElement | undefined = $state();

	$effect(() => {
		if (!dialogEl) return;
		const cleanup = attachLightDismissFallback(dialogEl, () => uiBus.closeWifiModal());
		return cleanup;
	});

	$effect(() => {
		if (!dialogEl) return;
		if (uiBus.wifiModalOpen && !dialogEl.open) {
			dialogEl.showModal();
		} else if (!uiBus.wifiModalOpen && dialogEl.open) {
			dialogEl.close();
		}
	});
</script>

<dialog
	bind:this={dialogEl}
	id="wifi-qr-modal"
	closedby="any"
	aria-labelledby="wifi-modal-title"
	onclose={() => uiBus.closeWifiModal()}
	class="m-auto max-h-[92dvh] w-[min(94vw,40rem)] rounded-2xl border p-0 shadow-2xl"
	style="background-color: var(--bg-card-surface); border-color: var(--border-hinoki-strong); color: var(--text-sumi-bamboo);"
>
	<div
		class="flex items-center justify-between gap-3 border-b px-5 py-4"
		style="border-color: var(--border-hinoki);"
	>
		<h2 id="wifi-modal-title" class="font-editorial text-lg font-semibold">
			{i18n.t('nav_wifi_qr')} · {i18n.t('brand_name')}
		</h2>
		<button
			type="button"
			onclick={() => uiBus.closeWifiModal()}
			aria-label={i18n.t('action_close')}
			class="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border transition-colors"
			style="background-color: var(--bg-hero-wood); border-color: var(--border-hinoki); color: var(--text-sumi-bamboo);"
		>
			<X class="size-5" aria-hidden="true" />
		</button>
	</div>

	<div class="p-4 sm:p-5">
		<WifiInlineCard {ssid} {password} inModal />
	</div>

	<div class="flex justify-end border-t px-5 py-3" style="border-color: var(--border-hinoki);">
		<button
			type="button"
			onclick={() => uiBus.closeWifiModal()}
			class="inline-flex min-h-[46px] items-center gap-2 rounded-xl border px-5 py-2 text-sm font-semibold"
			style="background-color: var(--bg-hero-wood); border-color: var(--border-hinoki-strong); color: var(--text-sumi-bamboo);"
		>
			{i18n.t('action_close')}
		</button>
	</div>
</dialog>
