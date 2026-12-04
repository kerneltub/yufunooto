<script lang="ts">
	interface Props {
		size?: number;
		class?: string;
	}

	let { size = 32, class: className = '' }: Props = $props();
</script>

<svg
	width={size}
	height={size}
	viewBox="0 0 48 48"
	fill="none"
	aria-hidden="true"
	class={className}
>
	<rect
		x="2"
		y="2"
		width="44"
		height="44"
		rx="12"
		fill="var(--bg-hero-wood)"
		stroke="var(--border-hinoki-strong)"
		stroke-width="1.5"
	/>
	<path
		d="M11 25.5L24 14.5L37 25.5"
		stroke="var(--accent-peach-vivid)"
		stroke-width="2.8"
		stroke-linecap="round"
		stroke-linejoin="round"
	/>
	<path
		d="M16 24V34.5H32V24"
		stroke="var(--accent-hinoki-wood)"
		stroke-width="2.2"
		stroke-linecap="round"
		stroke-linejoin="round"
	/>
	<path
		d="M21.5 34.5V28H26.5V34.5"
		stroke="var(--accent-peach-vivid)"
		stroke-width="2"
		stroke-linecap="round"
		stroke-linejoin="round"
	/>
</svg>
