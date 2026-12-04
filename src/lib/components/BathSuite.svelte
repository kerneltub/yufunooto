<script lang="ts">
	import { Bath, CheckCircle2, Thermometer, Wind } from '@lucide/svelte';
	import { i18n } from '#lib/i18n.svelte.ts';
</script>

<div
	class="rounded-2xl border p-5 sm:p-6"
	style="background-color: var(--bg-bath-tint); border-color: var(--border-bath);"
>
	<div class="flex flex-wrap items-start justify-between gap-3">
		<div>
			<p
				class="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.14em] uppercase"
				style="color: var(--accent-bath-mineral);"
			>
				<Bath class="size-3.5" aria-hidden="true" />
				<span>{i18n.t('bath_suite_eyebrow')}</span>
			</p>
			<h3 class="font-editorial mt-1 text-xl font-semibold" style="color: var(--text-sumi-bamboo);">
				{i18n.t('bath_suite_title')}
			</h3>
		</div>

		<span
			class="font-mono-tabular inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold"
			style="background-color: var(--bg-card-surface); border-color: var(--border-bath); color: var(--accent-bath-mineral);"
		>
			<Thermometer class="size-3.5" aria-hidden="true" />
			<span>40°C – 42°C</span>
		</span>
	</div>

	<dl class="mt-4 grid gap-3 sm:grid-cols-3">
		<div
			class="rounded-xl border p-3.5"
			style="background-color: var(--bg-card-surface); border-color: var(--border-bath);"
		>
			<dt
				class="text-[11px] font-semibold tracking-wider uppercase"
				style="color: var(--accent-bath-mineral);"
			>
				{i18n.t('bath_spec_type_label')}
			</dt>
			<dd class="mt-1 text-sm leading-relaxed" style="color: var(--text-sumi-bamboo);">
				{i18n.t('bath_spec_type_val')}
			</dd>
		</div>

		<div
			class="rounded-xl border p-3.5"
			style="background-color: var(--bg-card-surface); border-color: var(--border-bath);"
		>
			<dt
				class="text-[11px] font-semibold tracking-wider uppercase"
				style="color: var(--accent-bath-mineral);"
			>
				{i18n.t('bath_spec_temp_label')}
			</dt>
			<dd class="mt-1 text-sm leading-relaxed" style="color: var(--text-sumi-bamboo);">
				{i18n.t('bath_spec_temp_val')}
			</dd>
		</div>

		<div
			class="rounded-xl border p-3.5"
			style="background-color: var(--bg-card-surface); border-color: var(--border-bath);"
		>
			<dt
				class="inline-flex items-center gap-1 text-[11px] font-semibold tracking-wider uppercase"
				style="color: var(--accent-bath-mineral);"
			>
				<Wind class="size-3.5" aria-hidden="true" />
				<span>{i18n.t('bath_spec_safety_label')}</span>
			</dt>
			<dd class="mt-1 text-sm leading-relaxed" style="color: var(--text-sumi-bamboo);">
				{i18n.t('bath_spec_safety_val')}
			</dd>
		</div>
	</dl>

	<ul class="mt-4 space-y-2">
		{#each ['bath_check_1', 'bath_check_2', 'bath_check_3'] as const as key (key)}
			<li
				class="flex items-start gap-2.5 text-sm leading-relaxed"
				style="color: var(--text-sumi-bamboo);"
			>
				<CheckCircle2
					class="mt-0.5 size-4 shrink-0"
					style="color: var(--accent-bath-mineral);"
					aria-hidden="true"
				/>
				<span>{i18n.t(key)}</span>
			</li>
		{/each}
	</ul>
</div>
