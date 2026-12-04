import type { Picture } from '@sveltejs/enhanced-img';

import heroCover from '#lib/assets/hero-cover.webp?enhanced';
import g1 from '#lib/assets/guide/1.webp?enhanced';
import g2 from '#lib/assets/guide/2.webp?enhanced';
import g3 from '#lib/assets/guide/3.webp?enhanced';
import g4 from '#lib/assets/guide/4.webp?enhanced';
import g5 from '#lib/assets/guide/5.webp?enhanced';
import g6 from '#lib/assets/guide/6.webp?enhanced';
import g7 from '#lib/assets/guide/7.webp?enhanced';
import g8 from '#lib/assets/guide/8.webp?enhanced';
import g9 from '#lib/assets/guide/9.webp?enhanced';
import g10 from '#lib/assets/guide/10.webp?enhanced';
import g11 from '#lib/assets/guide/11.webp?enhanced';
import g12 from '#lib/assets/guide/12.webp?enhanced';
import g13 from '#lib/assets/guide/13.webp?enhanced';
import g14 from '#lib/assets/guide/14.webp?enhanced';
import g15 from '#lib/assets/guide/15.webp?enhanced';
import g16 from '#lib/assets/guide/16.webp?enhanced';
import g17 from '#lib/assets/guide/17.webp?enhanced';
import g18 from '#lib/assets/guide/18.webp?enhanced';
import g19 from '#lib/assets/guide/19.webp?enhanced';
import g20 from '#lib/assets/guide/20.webp?enhanced';
import g21 from '#lib/assets/guide/21.webp?enhanced';
import g22 from '#lib/assets/guide/22.webp?enhanced';
import g23 from '#lib/assets/guide/23.webp?enhanced';
import g24 from '#lib/assets/guide/24.webp?enhanced';
import g25 from '#lib/assets/guide/25.webp?enhanced';
import g26 from '#lib/assets/guide/26.webp?enhanced';
import g27 from '#lib/assets/guide/27.webp?enhanced';
import g28 from '#lib/assets/guide/28.webp?enhanced';
import g29 from '#lib/assets/guide/29.webp?enhanced';
import g30 from '#lib/assets/guide/30.webp?enhanced';
import g31 from '#lib/assets/guide/31.webp?enhanced';
import g32 from '#lib/assets/guide/32.webp?enhanced';

import rSignboard from '#lib/assets/residence/signboard.webp?enhanced';
import rLiving from '#lib/assets/residence/living.webp?enhanced';
import rKotatsu from '#lib/assets/residence/kotatsu.webp?enhanced';
import rBedroomSage from '#lib/assets/residence/bedroom-sage.webp?enhanced';
import rBedroomFloral from '#lib/assets/residence/bedroom-floral.webp?enhanced';
import rBedroomAlcove from '#lib/assets/residence/bedroom-alcove.webp?enhanced';
import rMountainView from '#lib/assets/residence/mountain-view.webp?enhanced';
import rGarden from '#lib/assets/residence/garden.webp?enhanced';
import rVeranda from '#lib/assets/residence/veranda.webp?enhanced';

export const GUIDE_PICTURES: Readonly<Record<number, Picture>> = {
	1: g1,
	2: g2,
	3: g3,
	4: g4,
	5: g5,
	6: g6,
	7: g7,
	8: g8,
	9: g9,
	10: g10,
	11: g11,
	12: g12,
	13: g13,
	14: g14,
	15: g15,
	16: g16,
	17: g17,
	18: g18,
	19: g19,
	20: g20,
	21: g21,
	22: g22,
	23: g23,
	24: g24,
	25: g25,
	26: g26,
	27: g27,
	28: g28,
	29: g29,
	30: g30,
	31: g31,
	32: g32
};

export type ResidencePhotoId =
	| 'signboard'
	| 'living'
	| 'kotatsu'
	| 'bedroom-sage'
	| 'bedroom-floral'
	| 'bedroom-alcove'
	| 'mountain-view'
	| 'garden'
	| 'veranda';

export const RESIDENCE_PICTURES: Readonly<Record<ResidencePhotoId, Picture>> = {
	signboard: rSignboard,
	living: rLiving,
	kotatsu: rKotatsu,
	'bedroom-sage': rBedroomSage,
	'bedroom-floral': rBedroomFloral,
	'bedroom-alcove': rBedroomAlcove,
	'mountain-view': rMountainView,
	garden: rGarden,
	veranda: rVeranda
};

export const HERO_COVER_PICTURE: Picture = heroCover;

export function getGuidePicture(photoIndex: number): Picture | undefined {
	return GUIDE_PICTURES[photoIndex];
}

export function getResidencePicture(id: ResidencePhotoId): Picture {
	return RESIDENCE_PICTURES[id];
}
