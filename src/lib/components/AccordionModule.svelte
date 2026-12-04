<script lang="ts">
	import type { Snippet } from 'svelte';
	import { ChevronDown } from '@lucide/svelte';

	interface Props {
		id: string;
		open: boolean;
		ontoggle: () => void;
		title: string;
		subtitle?: string;
		eyebrow?: string;
		badgeText?: string;
		headingLevel?: 'h2' | 'h3';
		tone?: 'default' | 'bath' | 'hero';
		icon?: Snippet;
		children: Snippet;
	}

	let {
		id,
		open,
		ontoggle,
		title,
		subtitle,
		eyebrow,
		badgeText,
		headingLevel = 'h2',
		tone = 'default',
		icon,
		children
	}: Props = $props();

	const panelId = $derived(`${id}-panel`);

	const surfaceStyle = $derived(
		tone === 'bath'
			? 'background-color: var(--bg-card-surface); border-color: var(--border-bath);'
			: tone === 'hero'
				? 'background-color: var(--bg-hero-wood); border-color: var(--border-hinoki-strong);'
				: 'background-color: var(--bg-card-surface); border-color: var(--border-hinoki);'
	);

	const iconBgStyle = $derived(
		tone === 'bath'
			? 'background-color: var(--bg-bath-tint); color: var(--accent-bath-mineral); border-color: var(--border-bath);'
			: 'background-color: var(--bg-bamboo-tint); color: var(--accent-peach); border-color: var(--border-hinoki);'
	);

	const eyebrowColor = $derived(
		tone === 'bath' ? 'var(--accent-bath-mineral)' : 'var(--accent-peach)'
	);
</script>

<section
	{id}
	tabindex="-1"
	class="scroll-section rounded-2xl border transition-colors"
	style={surfaceStyle}
>
	<div class="px-4 py-3.5 sm:px-6 sm:py-4">
		<button
			type="button"
			onclick={ontoggle}
			aria-expanded={open}
			aria-controls={panelId}
			class="flex w-full items-center justify-between gap-4 rounded-xl text-left"
		>
			<div class="flex min-w-0 items-start gap-3.5">
				{#if icon}
					<span
						class="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-xl border"
						style={iconBgStyle}
						aria-hidden="true"
					>
						{@render icon()}
					</span>
				{/if}

				<div class="min-w-0">
					{#if eyebrow}
						<div
							class="text-[11px] font-semibold tracking-[0.14em] uppercase"
							style="color: {eyebrowColor};"
						>
							{eyebrow}
						</div>
					{/if}

					{#if headingLevel === 'h2'}
						<h2
							class="font-editorial text-lg leading-snug font-semibold sm:text-xl"
							style="color: var(--text-sumi-bamboo);"
						>
							{title}
						</h2>
					{:else}
						<h3
							class="font-editorial text-base leading-snug font-semibold sm:text-lg"
							style="color: var(--text-sumi-bamboo);"
						>
							{title}
						</h3>
					{/if}

					{#if subtitle}
						<p class="mt-0.5 text-sm leading-relaxed" style="color: var(--text-cedar-muted);">
							{subtitle}
						</p>
					{/if}
				</div>
			</div>

			<div class="flex shrink-0 items-center gap-2.5">
				{#if badgeText}
					<span
						class="hidden rounded-full border px-2.5 py-0.5 text-xs font-medium sm:inline-flex"
						style={tone === 'bath'
							? 'background-color: var(--bg-bath-tint); border-color: var(--border-bath); color: var(--accent-bath-mineral);'
							: 'background-color: var(--bg-bamboo-tint); border-color: var(--border-hinoki); color: var(--text-cedar-muted);'}
					>
						{badgeText}
					</span>
				{/if}
				<span
					class="flex size-9 items-center justify-center rounded-xl border transition-transform duration-200"
					style="background-color: var(--bg-hinoki-canvas); border-color: var(--border-hinoki); color: var(--text-sumi-bamboo); transform: rotate({open
						? '180deg'
						: '0deg'});"
					aria-hidden="true"
				>
					<ChevronDown class="size-4" />
				</span>
			</div>
		</button>
	</div>

	<div id={panelId} class="accordion-panel" data-open={open}>
		<div class="accordion-inner">
			<div
				class="border-t px-4 pt-5 pb-6 sm:px-6"
				style="border-color: {tone === 'bath' ? 'var(--border-bath)' : 'var(--border-hinoki)'};"
			>
				{@render children()}
			</div>
		</div>
	</div>
</section>
