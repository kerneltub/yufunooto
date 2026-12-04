<script lang="ts">
	import { Check, Copy, Eye, EyeOff, Wifi } from '@lucide/svelte';
	import { i18n } from '#lib/i18n.svelte.ts';
	import { buildWifiQrPayload, generateQrMatrix, renderQrSvgPath } from '#lib/qr.js';

	interface Props {
		ssid: string;
		password: string;
		inModal?: boolean;
	}

	let { ssid, password, inModal = false }: Props = $props();

	let showPassword = $state(false);
	let copiedField = $state<'ssid' | 'password' | null>(null);
	let copyTimer: ReturnType<typeof setTimeout> | undefined;

	const qrData = $derived.by(() => {
		const payload = buildWifiQrPayload(ssid, password);
		const matrix = generateQrMatrix(payload);
		return renderQrSvgPath(matrix, 3);
	});

	async function copyText(value: string, field: 'ssid' | 'password') {
		try {
			await navigator.clipboard.writeText(value);
			copiedField = field;
			clearTimeout(copyTimer);
			copyTimer = setTimeout(() => {
				copiedField = null;
			}, 2200);
		} catch {
			if (field === 'password') showPassword = true;
		}
	}
</script>

<div
	class="rounded-2xl border p-5 sm:p-6"
	style="background-color: {inModal
		? 'var(--bg-hinoki-canvas)'
		: 'var(--bg-card-surface)'}; border-color: var(--border-hinoki);"
>
	<div class="grid gap-6 md:grid-cols-[minmax(0,1fr)_208px] md:items-center">
		<div class="space-y-4">
			<div>
				<p
					class="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.14em] uppercase"
					style="color: var(--accent-peach);"
				>
					<Wifi class="size-3.5" aria-hidden="true" />
					<span>{i18n.t('wifi_eyebrow')}</span>
				</p>
				<h3
					class="font-editorial mt-1 text-xl font-semibold"
					style="color: var(--text-sumi-bamboo);"
				>
					{i18n.t('wifi_title')}
				</h3>
				<p class="mt-1 text-sm leading-relaxed" style="color: var(--text-cedar-muted);">
					{i18n.t('wifi_subtitle')}
				</p>
			</div>

			<div class="space-y-3">
				<!-- SSID row -->
				<div
					class="flex flex-wrap items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5"
					style="background-color: var(--bg-bamboo-tint); border-color: var(--border-hinoki);"
				>
					<div class="min-w-0">
						<div class="text-[11px] font-medium" style="color: var(--text-cedar-muted);">
							{i18n.t('wifi_ssid_label')}
						</div>
						<div
							class="font-mono-tabular truncate text-sm font-semibold sm:text-base"
							style="color: var(--text-sumi-bamboo);"
						>
							{ssid}
						</div>
					</div>
					<button
						type="button"
						onclick={() => copyText(ssid, 'ssid')}
						class="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors"
						style={copiedField === 'ssid'
							? 'background-color: var(--status-success-bg); color: var(--status-success-ink); border-color: transparent;'
							: 'background-color: var(--bg-card-surface); color: var(--text-sumi-bamboo); border-color: var(--border-hinoki-strong);'}
					>
						{#if copiedField === 'ssid'}
							<Check class="size-3.5" aria-hidden="true" />
							<span>{i18n.t('action_copied')}</span>
						{:else}
							<Copy class="size-3.5" aria-hidden="true" />
							<span>{i18n.t('action_copy')}</span>
						{/if}
					</button>
				</div>

				<!-- Password row -->
				<div
					class="flex flex-wrap items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5"
					style="background-color: var(--bg-bamboo-tint); border-color: var(--border-hinoki);"
				>
					<div class="min-w-0">
						<div class="text-[11px] font-medium" style="color: var(--text-cedar-muted);">
							{i18n.t('wifi_pass_label')}
						</div>
						<div
							class="font-mono-tabular truncate text-sm font-semibold sm:text-base"
							style="color: var(--text-sumi-bamboo);"
						>
							{showPassword ? password : '•••••••••••••'}
						</div>
					</div>
					<div class="flex items-center gap-1.5">
						<button
							type="button"
							onclick={() => (showPassword = !showPassword)}
							aria-pressed={showPassword}
							aria-label={showPassword ? i18n.t('wifi_hide_pass') : i18n.t('wifi_reveal_pass')}
							class="inline-flex min-h-[38px] items-center justify-center rounded-lg border px-2.5 py-1.5 text-xs font-medium"
							style="background-color: var(--bg-card-surface); color: var(--text-sumi-bamboo); border-color: var(--border-hinoki-strong);"
						>
							{#if showPassword}
								<EyeOff class="size-4" aria-hidden="true" />
							{:else}
								<Eye class="size-4" aria-hidden="true" />
							{/if}
						</button>
						<button
							type="button"
							onclick={() => copyText(password, 'password')}
							class="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors"
							style={copiedField === 'password'
								? 'background-color: var(--status-success-bg); color: var(--status-success-ink);'
								: 'background-color: var(--accent-peach-vivid); color: #fffdfb;'}
						>
							{#if copiedField === 'password'}
								<Check class="size-3.5" aria-hidden="true" />
								<span>{i18n.t('action_copied')}</span>
							{:else}
								<Copy class="size-3.5" aria-hidden="true" />
								<span>{i18n.t('action_copy')}</span>
							{/if}
						</button>
					</div>
				</div>
			</div>
		</div>

		<!-- Local ISO/IEC 18004 Inline SVG QR Code -->
		<div class="flex flex-col items-center">
			<div
				class="w-48 rounded-2xl border p-3 shadow-xs"
				style="background-color: #fffdfb; border-color: var(--border-hinoki-strong);"
			>
				<svg
					viewBox="0 0 {qrData.viewBoxSize} {qrData.viewBoxSize}"
					role="img"
					aria-label="Wi-Fi QR code for {ssid}"
					class="block h-auto w-full"
					shape-rendering="crispEdges"
				>
					<rect width={qrData.viewBoxSize} height={qrData.viewBoxSize} fill="#fffdfb" />
					<path d={qrData.path} fill="#2a2320" />
				</svg>
			</div>
			<p class="mt-2 text-center text-[11px] leading-snug" style="color: var(--text-cedar-muted);">
				{i18n.t('wifi_qr_caption')}
			</p>
		</div>
	</div>
</div>
