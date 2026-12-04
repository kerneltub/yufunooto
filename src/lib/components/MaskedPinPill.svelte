<script lang="ts">
	import { Check, Copy, Eye, EyeOff, Lock } from '@lucide/svelte';
	import { i18n } from '#lib/i18n.svelte.ts';

	interface Props {
		pin: string;
		label: string;
		compact?: boolean;
	}

	let { pin, label, compact = false }: Props = $props();
	let revealed = $state(false);
	let copied = $state(false);
	let copyTimeout: ReturnType<typeof setTimeout> | undefined;

	async function copyPin() {
		try {
			await navigator.clipboard.writeText(pin);
			copied = true;
			clearTimeout(copyTimeout);
			copyTimeout = setTimeout(() => {
				copied = false;
			}, 2200);
		} catch {
			revealed = true;
		}
	}
</script>

<div
	class="flex flex-wrap items-center gap-2 rounded-xl border px-3 py-2"
	style="background-color: var(--bg-bamboo-tint); border-color: var(--border-hinoki-strong);"
>
	<span
		class="inline-flex items-center gap-1.5 text-xs font-medium"
		style="color: var(--text-cedar-muted);"
	>
		<Lock class="size-3.5" style="color: var(--accent-peach);" aria-hidden="true" />
		<span>{label}</span>
	</span>

	<div class="flex items-center gap-1.5 {compact ? '' : 'ml-auto'}">
		<button
			type="button"
			onclick={() => (revealed = !revealed)}
			aria-pressed={revealed}
			aria-label={revealed ? i18n.t('pin_hide_action') : i18n.t('pin_reveal_action')}
			class="font-mono-tabular inline-flex min-h-[38px] items-center gap-2 rounded-lg border px-3 py-1.5 text-base font-semibold tracking-[0.2em] transition-colors"
			style="background-color: var(--bg-card-surface); border-color: var(--border-hinoki-strong); color: var(--text-sumi-bamboo);"
		>
			<span>{revealed ? pin : '••••'}</span>
			{#if revealed}
				<EyeOff class="size-4 shrink-0" style="color: var(--accent-peach);" aria-hidden="true" />
			{:else}
				<Eye class="size-4 shrink-0" style="color: var(--accent-peach);" aria-hidden="true" />
			{/if}
		</button>

		<button
			type="button"
			onclick={copyPin}
			class="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors"
			style={copied
				? 'background-color: var(--status-success-bg); color: var(--status-success-ink); border: 1px solid transparent;'
				: 'background-color: var(--accent-peach-vivid); color: #fffdfb; border: 1px solid transparent;'}
		>
			{#if copied}
				<Check class="size-3.5" aria-hidden="true" />
				<span>{i18n.t('action_copied')}</span>
			{:else}
				<Copy class="size-3.5" aria-hidden="true" />
				<span>{i18n.t('action_copy')}</span>
			{/if}
		</button>
	</div>
</div>
