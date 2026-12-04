import { browser } from '$app/env';
import type { GuideItem, ResidencePhoto, TopicFilterId } from '#lib/data.js';

export type CollapsibleKey =
	| 'part-1-arrival'
	| 'section-arrival-route'
	| 'section-entry-postbox'
	| 'section-entry-genkan'
	| 'module-living'
	| 'module-kitchen'
	| 'module-onsen'
	| 'module-laundry'
	| 'module-safe'
	| 'module-around';

export interface LightboxPayload {
	kind: 'guide' | 'residence';
	guideItem?: GuideItem;
	residencePhoto?: ResidencePhoto;
}

const PART_II_MODULES: readonly CollapsibleKey[] = [
	'module-living',
	'module-kitchen',
	'module-onsen',
	'module-laundry',
	'module-safe',
	'module-around'
];

class UiBus {
	// Desktop left-hand documentation index sidebar is ON by default
	sidebarOpen = $state(true);
	mobileDrawerOpen = $state(false);
	galleryOpen = $state(false);
	wifiModalOpen = $state(false);
	lightbox = $state<LightboxPayload | null>(null);
	activeSectionId = $state<string>('section-hero');
	searchQuery = $state('');
	activeTopic = $state<TopicFilterId>('all');

	// Part I open by default; Subsections A & B open, Subsection C collapsed; Part II 6 accordions collapsed by default
	openSections = $state<Record<CollapsibleKey, boolean>>({
		'part-1-arrival': true,
		'section-arrival-route': true,
		'section-entry-postbox': true,
		'section-entry-genkan': false,
		'module-living': false,
		'module-kitchen': false,
		'module-onsen': false,
		'module-laundry': false,
		'module-safe': false,
		'module-around': false
	});

	toggleSidebar(): void {
		this.sidebarOpen = !this.sidebarOpen;
	}

	openMobileDrawer(): void {
		this.mobileDrawerOpen = true;
	}

	closeMobileDrawer(): void {
		this.mobileDrawerOpen = false;
	}

	openGallery(): void {
		this.galleryOpen = true;
	}

	closeGallery(): void {
		this.galleryOpen = false;
	}

	openWifiModal(): void {
		this.wifiModalOpen = true;
	}

	closeWifiModal(): void {
		this.wifiModalOpen = false;
	}

	openGuideLightbox(guideItem: GuideItem): void {
		this.lightbox = { kind: 'guide', guideItem };
	}

	openResidenceLightbox(residencePhoto: ResidencePhoto): void {
		this.lightbox = { kind: 'residence', residencePhoto };
	}

	closeLightbox(): void {
		this.lightbox = null;
	}

	setSectionOpen(key: CollapsibleKey, isOpen: boolean): void {
		this.openSections[key] = isOpen;
	}

	toggleSection(key: CollapsibleKey): void {
		this.openSections[key] = !this.openSections[key];
	}

	expandAllModules(): void {
		this.openSections['part-1-arrival'] = true;
		this.openSections['section-arrival-route'] = true;
		this.openSections['section-entry-postbox'] = true;
		this.openSections['section-entry-genkan'] = true;
		for (const key of PART_II_MODULES) {
			this.openSections[key] = true;
		}
	}

	collapseAllModules(): void {
		this.openSections['section-entry-genkan'] = false;
		for (const key of PART_II_MODULES) {
			this.openSections[key] = false;
		}
	}

	resetFilters(): void {
		this.searchQuery = '';
		this.activeTopic = 'all';
	}

	jumpToSection(sectionId: string): void {
		this.mobileDrawerOpen = false;
		if (sectionId !== 'section-hero') {
			this.resetFilters();
		}

		if (
			sectionId === 'section-route-map' ||
			sectionId === 'section-arrival-route' ||
			sectionId === 'section-entry-postbox' ||
			sectionId === 'section-entry-genkan' ||
			sectionId === 'part-1-arrival'
		) {
			this.openSections['part-1-arrival'] = true;
			if (sectionId === 'section-arrival-route') this.openSections['section-arrival-route'] = true;
			if (sectionId === 'section-entry-postbox') this.openSections['section-entry-postbox'] = true;
			if (sectionId === 'section-entry-genkan') this.openSections['section-entry-genkan'] = true;
		}

		if (sectionId in this.openSections) {
			this.openSections[sectionId as CollapsibleKey] = true;
		}

		if (sectionId === 'section-support' || sectionId === 'section-around-destinations') {
			this.openSections['module-around'] = true;
		}

		this.activeSectionId = sectionId;

		if (!browser) return;
		requestAnimationFrame(() => {
			requestAnimationFrame(() => {
				const target = document.getElementById(sectionId);
				if (!target) return;
				const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
				target.scrollIntoView({
					behavior: prefersReduced ? 'instant' : 'smooth',
					block: 'start'
				});
				target.focus({ preventScroll: true });
			});
		});
	}
}

export const uiBus = new UiBus();
