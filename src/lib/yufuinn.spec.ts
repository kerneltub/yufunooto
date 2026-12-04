import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
	buildDirectionsUrl,
	buildParkingNavigationUrl,
	buildPropertyNavigationUrl,
	CANONICAL_ORIGIN,
	DEFAULT_CREDENTIALS,
	generateArchitecturalSvgPlaceholder,
	GUIDE_ITEMS,
	PARKING_MAP_SHARE_URL,
	PROPERTY_COORDS_EXACT,
	PROPERTY_MAP_SHARE_URL,
	RESIDENCE_GALLERY,
	resolveSafeOrigin,
	SUPPORT_CONTACTS,
	TOPIC_FILTERS,
	YUFUIN_DESTINATIONS
} from '#lib/data.js';
import { buildWifiQrPayload, generateQrMatrix, renderQrSvgPath } from '#lib/qr.js';

const ROOT = path.resolve(import.meta.dirname, '..', '..');
const LOCALES = ['en', 'ja', 'ko', 'zh-CN', 'zh-TW'] as const;

function readJson(filePath: string): Record<string, string> {
	return JSON.parse(fs.readFileSync(filePath, 'utf8')) as Record<string, string>;
}

describe('Yufu no Oto Master Prompt Compliance', () => {
	it('maintains 100% key parity across all 5 locales and exact static audit mirrors', () => {
		const enMessages = readJson(path.join(ROOT, 'messages', 'en.json'));
		const baseKeys = Object.keys(enMessages).sort();
		expect(baseKeys.length).toBeGreaterThan(250);

		for (const locale of LOCALES) {
			const msgPath = path.join(ROOT, 'messages', `${locale}.json`);
			const mirrorPath = path.join(ROOT, 'static', 'locales', `${locale}.json`);

			expect(fs.existsSync(msgPath), `missing ${msgPath}`).toBe(true);
			expect(fs.existsSync(mirrorPath), `missing ${mirrorPath}`).toBe(true);

			const rawMsg = fs.readFileSync(msgPath, 'utf8');
			const rawMirror = fs.readFileSync(mirrorPath, 'utf8');
			expect(rawMirror).toBe(rawMsg);

			const parsed = JSON.parse(rawMsg) as Record<string, string>;
			expect(Object.keys(parsed).sort()).toEqual(baseKeys);
		}
	});

	it('enforces zero exclamation marks, zero property conflation, and zero credential leaks across all locales', () => {
		const forbiddenPatterns = [
			/[!！]/,
			/Yufu Inn/i,
			/Secret base/i,
			/Aoiro Onsen/i,
			/\b3535\b/,
			/rx600m-1548a0-1/i,
			/162473a0d3b1d/i,
			/9989/,
			/419d01af4837a/i
		];

		for (const locale of LOCALES) {
			const dict = readJson(path.join(ROOT, 'messages', `${locale}.json`));
			for (const [key, value] of Object.entries(dict)) {
				if (key === '$schema') continue;
				for (const pattern of forbiddenPatterns) {
					expect(value, `${locale}.${key} matched forbidden ${pattern}`).not.toMatch(pattern);
				}
			}
		}
	});

	it('enforces zero sequential card numbers or hashes (#1, #2, 01) on guide badges and titles', () => {
		const cardNumberPrefix = /^(?:#\d+|0?\d+[.)\s:-])/;
		for (const locale of LOCALES) {
			const dict = readJson(path.join(ROOT, 'messages', `${locale}.json`));
			for (const item of GUIDE_ITEMS) {
				const badge = dict[item.badgeKey];
				const title = dict[item.titleKey];
				expect(badge, `${locale}.${item.badgeKey}`).toBeTruthy();
				expect(title, `${locale}.${item.titleKey}`).toBeTruthy();
				expect(badge, `${locale}.${item.badgeKey} must not start with card number`).not.toMatch(
					cardNumberPrefix
				);
				expect(title, `${locale}.${item.titleKey} must not start with card number`).not.toMatch(
					cardNumberPrefix
				);
			}
		}
	});

	it('provides an exact 32-item dataset covering 1..32 with 9 real gallery photos and matching disk assets', () => {
		expect(GUIDE_ITEMS).toHaveLength(32);
		expect(RESIDENCE_GALLERY).toHaveLength(9);
		expect(TOPIC_FILTERS).toHaveLength(9);
		expect(YUFUIN_DESTINATIONS).toHaveLength(8);

		const slugs = new Set<string>();
		const indices = GUIDE_ITEMS.map((item) => {
			slugs.add(item.slug);
			return item.photoIndex;
		}).sort((a, b) => a - b);

		expect(slugs.size).toBe(32);
		expect(indices).toEqual(Array.from({ length: 32 }, (_, i) => i + 1));

		for (let i = 1; i <= 32; i++) {
			expect(fs.existsSync(path.join(ROOT, 'static', 'images', `${i}.webp`))).toBe(true);
			expect(fs.existsSync(path.join(ROOT, 'src', 'lib', 'assets', 'guide', `${i}.webp`))).toBe(
				true
			);
		}
		for (const photo of RESIDENCE_GALLERY) {
			expect(
				fs.existsSync(path.join(ROOT, 'src', 'lib', 'assets', 'residence', `${photo.id}.webp`))
			).toBe(true);
		}
		expect(fs.existsSync(path.join(ROOT, 'src', 'lib', 'assets', 'hero-cover.webp'))).toBe(true);
		expect(fs.existsSync(path.join(ROOT, 'static', 'images', 'og-hero.jpg'))).toBe(true);
	});

	it('routes official support strictly through approved emergency and Knock Co., Ltd. contacts', () => {
		const numbers = SUPPORT_CONTACTS.map((c) => c.displayNumber);
		expect(numbers).toEqual(['119', '110', '050-3816-2787', '+81-3-6823-8830', '097-582-0660']);
		for (const contact of SUPPORT_CONTACTS) {
			expect(contact.telHref.startsWith('tel:')).toBe(true);
			expect(contact.telHref).not.toMatch(/090|080|070/);
		}
	});

	it('configures Cloudflare root _headers with noindex on HTML and ! X-Robots-Tag on media/robots/locales', () => {
		expect(fs.existsSync(path.join(ROOT, 'static', '_headers'))).toBe(false);
		const headersPath = path.join(ROOT, '_headers');
		expect(fs.existsSync(headersPath)).toBe(true);

		const headers = fs.readFileSync(headersPath, 'utf8');
		expect(headers).toContain('X-Robots-Tag: noindex, nofollow');
		expect(headers).toContain('/robots.txt');
		expect(headers).toContain('/images/*');
		expect(headers).toContain('/locales/*');
		expect(headers).toContain('! X-Robots-Tag');
		expect(headers).toContain('Cross-Origin-Resource-Policy: cross-origin');
	});

	it('resolves safe HTTPS Open Graph origins and verified residence and parking Google Maps links', () => {
		expect(resolveSafeOrigin('http://localhost:4173/')).toBe(CANONICAL_ORIGIN);
		expect(resolveSafeOrigin('http://127.0.0.1:5173/ja')).toBe(CANONICAL_ORIGIN);
		expect(resolveSafeOrigin('https://yufunooto-guide.pages.dev/ko')).toBe(CANONICAL_ORIGIN);
		expect(buildPropertyNavigationUrl()).toBe(PROPERTY_MAP_SHARE_URL);
		expect(buildParkingNavigationUrl()).toBe(PARKING_MAP_SHARE_URL);
		expect(buildDirectionsUrl('33.266525,131.369144', 'driving')).toContain(
			`origin=${encodeURIComponent(`${PROPERTY_COORDS_EXACT.lat},${PROPERTY_COORDS_EXACT.lng}`)}`
		);
	});

	it('generates a valid offline ISO/IEC 18004 Wi-Fi QR matrix and architectural SVG fallback', () => {
		const payload = buildWifiQrPayload(
			DEFAULT_CREDENTIALS.wifiSsid,
			DEFAULT_CREDENTIALS.wifiPassword
		);
		expect(payload).toBe('WIFI:T:WPA;S:rx600k-c68df3-1;P:419d01af4837a;;');

		const matrix = generateQrMatrix(payload);
		expect(matrix.version).toBeGreaterThanOrEqual(2);
		expect(matrix.size).toBe(matrix.version * 4 + 17);
		expect(matrix.modules).toHaveLength(matrix.size);

		expect(matrix.modules[0][0]).toBe(true);
		expect(matrix.modules[0][6]).toBe(true);
		expect(matrix.modules[6][0]).toBe(true);
		expect(matrix.modules[3][3]).toBe(true);
		expect(matrix.modules[1][1]).toBe(false);

		const svg = renderQrSvgPath(matrix, 3);
		expect(svg.viewBoxSize).toBe(matrix.size + 6);
		expect(svg.path.length).toBeGreaterThan(200);

		const placeholder = generateArchitecturalSvgPlaceholder('TOTO Mixer', 'BATH · MIXER', 'bath');
		expect(placeholder.startsWith('data:image/svg+xml;charset=utf-8,')).toBe(true);
		expect(decodeURIComponent(placeholder)).toContain('#4E656B');
	});
});
