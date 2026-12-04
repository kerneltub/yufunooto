<script lang="ts">
	import { onMount } from 'svelte';
	import { Car, ExternalLink, MapPin, Navigation } from '@lucide/svelte';
	import {
		buildParkingNavigationUrl,
		buildPropertyNavigationUrl,
		PARKING_COORDS,
		PARKING_TO_RESIDENCE_POLYLINE,
		PROPERTY_COORDS
	} from '#lib/data.js';
	import { i18n } from '#lib/i18n.svelte.ts';

	let mapContainer: HTMLDivElement | undefined = $state();
	let mapReady = $state(false);

	onMount(() => {
		let mapInstance: import('leaflet').Map | undefined;
		let destroyed = false;

		async function initLeaflet() {
			if (!mapContainer) return;
			const [{ default: L }] = await Promise.all([
				import('leaflet'),
				import('leaflet/dist/leaflet.css')
			]);
			if (destroyed || !mapContainer) return;

			mapInstance = L.map(mapContainer, {
				zoomControl: false,
				dragging: false,
				scrollWheelZoom: false,
				doubleClickZoom: false,
				boxZoom: false,
				keyboard: false,
				touchZoom: false,
				attributionControl: true
			});

			L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
				attribution: '&copy; OpenStreetMap contributors',
				maxZoom: 19
			}).addTo(mapInstance);

			const latLngs: [number, number][] = PARKING_TO_RESIDENCE_POLYLINE.map(([lat, lng]) => [
				lat,
				lng
			]);

			const routeLine = L.polyline(latLngs, {
				color: '#C86D51',
				weight: 4.5,
				opacity: 0.92,
				dashArray: '8 7',
				lineCap: 'round'
			}).addTo(mapInstance);

			const parkingIcon = L.divIcon({
				className: 'yufu-map-pin-parking',
				html: `<div style="display:flex;align-items:center;gap:6px;background:#FFFDFB;color:#2A2320;border:2px solid #8F5E48;border-radius:999px;padding:4px 10px;font-size:11px;font-weight:700;white-space:nowrap;box-shadow:0 3px 10px rgba(42,35,32,0.18);">
					<span style="width:16px;height:16px;border-radius:999px;background:#8F5E48;color:#FFFDFB;display:inline-flex;align-items:center;justify-content:center;font-size:10px;font-weight:800;">P</span>
					<span>Parking (~100m)</span>
				</div>`,
				iconSize: [122, 28],
				iconAnchor: [61, 14]
			});

			const residenceIcon = L.divIcon({
				className: 'yufu-map-pin-residence',
				html: `<div style="display:flex;align-items:center;gap:6px;background:#C86D51;color:#FFFDFB;border:2px solid #FFFDFB;border-radius:999px;padding:5px 11px;font-size:11px;font-weight:700;white-space:nowrap;box-shadow:0 4px 12px rgba(42,35,32,0.28);">
					<span style="width:8px;height:8px;border-radius:999px;background:#FFFDFB;display:inline-block;"></span>
					<span>Yufu no Oto · 由布の音</span>
				</div>`,
				iconSize: [152, 30],
				iconAnchor: [76, 15]
			});

			L.marker([PARKING_COORDS.lat, PARKING_COORDS.lng], { icon: parkingIcon }).addTo(mapInstance);
			L.marker([PROPERTY_COORDS.lat, PROPERTY_COORDS.lng], { icon: residenceIcon }).addTo(
				mapInstance
			);

			mapInstance.fitBounds(routeLine.getBounds().pad(0.65), { maxZoom: 17 });
			mapReady = true;
		}

		void initLeaflet();

		return () => {
			destroyed = true;
			mapInstance?.remove();
		};
	});
</script>

<div
	id="section-route-map"
	tabindex="-1"
	class="scroll-section overflow-hidden rounded-2xl border"
	style="background-color: var(--bg-card-surface); border-color: var(--border-hinoki);"
>
	<div
		class="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3.5 sm:px-5"
		style="background-color: var(--bg-bamboo-tint); border-color: var(--border-hinoki);"
	>
		<div class="space-y-0.5">
			<h3
				class="font-editorial text-base font-semibold sm:text-lg"
				style="color: var(--text-sumi-bamboo);"
			>
				{i18n.t('map_title')}
			</h3>
			<p class="text-xs sm:text-sm" style="color: var(--text-cedar-muted);">
				{i18n.t('map_subtitle')}
			</p>
		</div>

		<span
			class="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold"
			style="background-color: var(--bg-card-surface); border-color: var(--border-hinoki-strong); color: var(--accent-peach);"
		>
			<Navigation class="size-3.5" aria-hidden="true" />
			<span>{i18n.t('map_distance_badge')}</span>
		</span>
	</div>

	<div class="relative h-64 w-full sm:h-72">
		<div
			bind:this={mapContainer}
			class="yufu-leaflet-map h-full w-full"
			role="img"
			aria-label="{i18n.t('map_station_label')} to {i18n.t('map_residence_label')}"
		></div>

		{#if !mapReady}
			<div
				class="pointer-events-none absolute inset-0 flex items-center justify-center text-sm font-medium"
				style="background-color: var(--bg-hero-wood); color: var(--text-cedar-muted);"
			>
				{i18n.t('map_loading')}
			</div>
		{/if}
	</div>

	<div
		class="flex flex-wrap items-center justify-between gap-3 border-t px-4 py-3 sm:px-5"
		style="border-color: var(--border-hinoki);"
	>
		<div
			class="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs"
			style="color: var(--text-cedar-muted);"
		>
			<span class="inline-flex items-center gap-1.5">
				<span class="size-2.5 rounded-full" style="background-color: var(--accent-hinoki-wood);"
				></span>
				<span>{i18n.t('map_station_label')}</span>
			</span>
			<span
				class="inline-flex items-center gap-1.5 font-semibold"
				style="color: var(--text-sumi-bamboo);"
			>
				<span class="size-2.5 rounded-full" style="background-color: var(--accent-peach-vivid);"
				></span>
				<span>{i18n.t('map_residence_label')}</span>
			</span>
			<span class="font-mono-tabular opacity-80">
				{PROPERTY_COORDS.lat.toFixed(6)}, {PROPERTY_COORDS.lng.toFixed(6)}
			</span>
		</div>

		<div class="flex flex-wrap items-center gap-2">
			<!-- eslint-disable svelte/no-navigation-without-resolve -->
			<a
				href={buildParkingNavigationUrl()}
				target="_blank"
				rel="noopener noreferrer"
				class="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors"
				style="background-color: var(--bg-bamboo-tint); border-color: var(--border-hinoki-strong); color: var(--text-sumi-bamboo);"
			>
				<!-- eslint-enable svelte/no-navigation-without-resolve -->
				<Car class="size-3.5" style="color: var(--accent-peach);" aria-hidden="true" />
				<span>{i18n.t('map_open_parking')}</span>
				<ExternalLink class="size-3.5" aria-hidden="true" />
			</a>

			<!-- eslint-disable svelte/no-navigation-without-resolve -->
			<a
				href={buildPropertyNavigationUrl()}
				target="_blank"
				rel="noopener noreferrer"
				class="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-opacity hover:opacity-90"
				style="background-color: var(--accent-peach-vivid); color: #fffdfb;"
			>
				<!-- eslint-enable svelte/no-navigation-without-resolve -->
				<MapPin class="size-3.5" aria-hidden="true" />
				<span>{i18n.t('map_open_gmaps')}</span>
				<ExternalLink class="size-3.5" aria-hidden="true" />
			</a>
		</div>
	</div>
</div>
