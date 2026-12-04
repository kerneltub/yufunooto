import { expect, test } from '@playwright/test';

test.describe('Yufu no Oto Digital Check-In Guide E2E', () => {
	test('defaults strictly to Peachy Light Mode even under dark OS preference and toggles Evening Mode', async ({
		browser
	}) => {
		const context = await browser.newContext({ colorScheme: 'dark' });
		const page = await context.newPage();

		await page.goto('/');
		await expect(page.locator('html')).toHaveAttribute('data-theme', 'yufu-peach-light');
		await expect(page.locator('h1')).toContainText('Welcome to Yufu no Oto');

		const heroCoverImg = page.locator('#section-hero picture img').first();
		await expect(heroCoverImg).toBeVisible();
		await expect(heroCoverImg).toHaveAttribute('fetchpriority', 'high');
		const heroNaturalWidth = await heroCoverImg.evaluate(
			(el) => (el as HTMLImageElement).naturalWidth
		);
		expect(heroNaturalWidth).toBeGreaterThan(600);

		const themeBtn = page.getByRole('button', { name: /evening dark mode/i });
		await themeBtn.click();
		await expect(page.locator('html')).toHaveAttribute('data-theme', 'yufu-peach-dark');

		await page.reload();
		await expect(page.locator('html')).toHaveAttribute('data-theme', 'yufu-peach-dark');

		await context.close();
	});

	test('emits clean Open Graph metadata without credential leaks, exposes verified house/parking map links, and detaches X-Robots-Tag on media', async ({
		page,
		request
	}) => {
		const htmlRes = await request.get('/');
		expect(htmlRes.status()).toBe(200);
		expect(htmlRes.headers()['x-robots-tag']).toContain('noindex');

		const ogRes = await request.get('/images/og-hero.jpg');
		expect(ogRes.status()).toBe(200);
		expect(ogRes.headers()['x-robots-tag']).toBeUndefined();

		const robotsRes = await request.get('/robots.txt');
		expect(robotsRes.status()).toBe(200);
		expect(robotsRes.headers()['x-robots-tag']).toBeUndefined();

		await page.goto('/');
		const ogImage = await page.locator('meta[property="og:image"]').getAttribute('content');
		const ogUrl = await page.locator('meta[property="og:url"]').getAttribute('content');
		const ogDesc = await page.locator('meta[property="og:description"]').getAttribute('content');
		const title = await page.title();

		expect(ogImage).toBe('https://yufunooto-guide.pages.dev/images/og-hero.jpg');
		expect(ogUrl).toBe('https://yufunooto-guide.pages.dev');
		expect(ogUrl).not.toContain('localhost');
		expect(title).not.toContain('9989');
		expect(ogDesc).not.toContain('9989');
		expect(ogDesc).not.toContain('419d01af4837a');

		// Verify user-supplied residence and parking Google Maps shortlinks
		await expect(
			page.locator('a[href="https://maps.app.goo.gl/p81ptUzTcgAKQyRb6"]').first()
		).toBeVisible();
		await expect(
			page.locator('a[href="https://maps.app.goo.gl/TjgjRaZGfYiNHhUC9"]').first()
		).toBeVisible();
	});

	test('supports instant search, 9 topic filters, masked PIN reveal, 9-photo gallery, lightbox, and Wi-Fi QR modal', async ({
		page
	}) => {
		await page.setViewportSize({ width: 1280, height: 860 });
		await page.goto('/');

		// Desktop sidebar is ON by default
		await expect(page.locator('aside')).toBeVisible();

		// Tap-to-reveal masked lockbox PIN
		const postboxSection = page.locator('#section-entry-postbox');
		await expect(postboxSection).toBeVisible();
		const pinToggle = postboxSection.getByRole('button', { name: /Reveal PIN/i }).first();
		await expect(pinToggle).toContainText('••••');
		await pinToggle.click();
		await expect(postboxSection.getByRole('button', { name: /Mask PIN/i }).first()).toContainText(
			'9989'
		);

		// Instant search filtering for real photographed TOTO Washlet
		const searchInput = page.locator('#guide-search-input');
		await searchInput.fill('washlet');
		await expect(page.locator('[data-guide-slug="restroom-bidet-controls"]')).toBeVisible();
		await page.getByRole('button', { name: /Reset search and filter/i }).click();

		// Open Residence Gallery modal (9 real photos) -> inspect into Lightbox with zero scrollbars at 100%
		await page
			.getByRole('button', { name: /Inside the Residence/i })
			.first()
			.click();
		const galleryDialog = page.locator('#residence-gallery-modal');
		await expect(galleryDialog).toBeVisible();
		await expect(galleryDialog.locator('picture img')).toHaveCount(9);

		await galleryDialog.locator('picture img').first().click();
		const lightbox = page.locator('#photo-lightbox-modal');
		await expect(lightbox).toBeVisible();
		const stage = lightbox.locator('[data-lightbox-stage]');
		const hasScrollbarsAt100 = await stage.evaluate(
			(el) => el.scrollHeight > el.clientHeight + 2 || el.scrollWidth > el.clientWidth + 2
		);
		expect(hasScrollbarsAt100).toBe(false);
		await lightbox
			.getByRole('button', { name: /^Close$/i })
			.last()
			.click();
		await expect(lightbox).toBeHidden();

		// Open Wi-Fi QR modal and verify inline SVG QR path
		await page
			.locator('header')
			.getByRole('button', { name: /Wi-Fi QR/i })
			.click();
		const wifiDialog = page.locator('#wifi-qr-modal');
		await expect(wifiDialog).toBeVisible();
		await expect(wifiDialog.locator('svg[role="img"] path')).toBeVisible();
		await wifiDialog
			.getByRole('button', { name: /^Close$/i })
			.last()
			.click();
	});

	test('switches across all 5 locales updating html lang while preserving scroll position', async ({
		page
	}) => {
		await page.setViewportSize({ width: 1280, height: 800 });
		await page.goto('/');

		await page.evaluate(() => window.scrollTo({ top: 320, behavior: 'instant' }));
		const select = page.locator('#header-locale-select');

		await select.selectOption('ja');
		await expect(page.locator('html')).toHaveAttribute('lang', 'ja');
		await expect(page.locator('h1')).toContainText('由布の音へようこそ');

		await select.selectOption('zh-CN');
		await expect(page.locator('html')).toHaveAttribute('lang', 'zh-Hans');
		await expect(page.locator('h1')).toContainText('欢迎入住由布之音');

		await select.selectOption('zh-TW');
		await expect(page.locator('html')).toHaveAttribute('lang', 'zh-Hant');

		await select.selectOption('ko');
		await expect(page.locator('html')).toHaveAttribute('lang', 'ko');
		await expect(page.locator('h1')).toContainText('유후노오토');

		const scrollAfter = await page.evaluate(() => window.scrollY);
		expect(scrollAfter).toBeGreaterThan(200);
	});

	test('renders mobile 5-button action dock and opens #mobile-index-drawer cleanly', async ({
		page
	}) => {
		await page.setViewportSize({ width: 390, height: 844 });
		await page.goto('/');

		const mobileNav = page.locator('nav[aria-label="Mobile quick actions"]');
		await expect(mobileNav).toBeVisible();
		await expect(mobileNav.locator('button')).toHaveCount(5);

		await mobileNav.getByRole('button', { name: /Index/i }).click();
		const drawer = page.locator('#mobile-index-drawer');
		await expect(drawer).toBeVisible();
		await drawer.getByRole('button', { name: /Close/i }).click();
		await expect(drawer).toBeHidden();
	});

	test('renders direct localized SSR routes cleanly with proper html lang and noindex header', async ({
		page,
		request
	}) => {
		const routeChecks: ReadonlyArray<{ path: string; htmlLang: string; heading: string }> = [
			{ path: '/ja', htmlLang: 'ja', heading: '由布の音へようこそ' },
			{ path: '/ko', htmlLang: 'ko', heading: '유후노오토' },
			{ path: '/zh-CN', htmlLang: 'zh-Hans', heading: '欢迎入住由布之音' },
			{ path: '/zh-TW', htmlLang: 'zh-Hant', heading: '歡迎入住由布之音' }
		];

		for (const check of routeChecks) {
			const res = await request.get(check.path);
			expect(res.status()).toBe(200);
			expect(res.headers()['x-robots-tag']).toContain('noindex');

			await page.goto(check.path);
			await expect(page.locator('html')).toHaveAttribute('lang', check.htmlLang);
			await expect(page.locator('h1')).toContainText(check.heading);
		}
	});

	test('drives interactive PURPOSE MC-100 widget, Bath TOTO mixer jump, and lightbox translation table', async ({
		page
	}) => {
		await page.setViewportSize({ width: 1280, height: 860 });
		await page.goto('/');

		// Filter first, then verify sidebar jump clears search and opens Kitchen module
		await page.locator('#guide-search-input').fill('safe');
		await expect(page.locator('[data-guide-slug="security-safe"]')).toBeVisible();
		await page
			.locator('aside')
			.getByRole('button', { name: /Kitchen, Hot Water/i })
			.click();
		await expect(page.locator('#guide-search-input')).toHaveValue('');

		// Interact with PURPOSE MC-100 7-step hot water simulator (50°C TOTO bath temp) and jump to Bath module
		const hwCard = page.locator('[data-guide-slug="kitchen-hot-water-panel"]');
		await expect(hwCard).toBeVisible();
		await hwCard.getByRole('button', { name: '50°' }).click();
		await expect(hwCard).toContainText('50°C');
		await hwCard.getByRole('button', { name: /Jump to Bath/i }).click();
		await expect(page.locator('#module-onsen')).toBeVisible();
		await expect(page.locator('[data-guide-slug="bath-toto-mixer"]')).toBeVisible();

		// Open TOTO Dual-Handle Mixer in Lightbox and confirm real Japanese button translation table renders
		await page.locator('[data-guide-slug="bath-toto-mixer"] button').first().click();
		const lightbox = page.locator('#photo-lightbox-modal');
		await expect(lightbox).toBeVisible();
		await expect(lightbox).toContainText('スパウト (下)');
		await lightbox
			.getByRole('button', { name: /^Close$/i })
			.last()
			.click();
	});
});
