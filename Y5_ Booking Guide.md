\# \*\*ROLE & OBJECTIVE\*\*

Act as a Principal Frontend Architect and Hospitality Editorial Designer. This document serves as the production master specification, frontend architecture blueprint, and editorial guide for \*\*Yufu no Oto (由布の音)\*\* Digital Check-In and House Guide Web Application — a private whole-house residence located at \*\*338-1 Yufuincho Nakagawa, Yufu, Oita 879-5104 (〒879-5104 大分県由布市湯布院町中川338-1)\*\*, coordinates \*\*\`33.26252934812235, 131.35334707672583\`\*\*, managed by \*\*Knock Co., Ltd. (株式会社ノック)\*\*. Conceived as a modern suburban sanctuary featuring a peachy, dreamy, gender-neutral aesthetic appealing equally to men and women, Yufu no Oto offers convenient access to JR Yufuin Station alongside a fully equipped residential bathroom setup.

This specification documents the refined, production-verified SvelteKit 3 \+ Svelte 5 Runes architecture, peachy dreamy visual identity, documentation-style navigation system, static Leaflet route map, and complete 32-item facility dataset exclusively for Yufu no Oto. Every surface, ink, and accent token is tuned around \*\*warm peach tones, soft amber highlights, dreamy cream layers, and clean architectural neutrals\*\* — providing an inviting, gender-neutral interior feel across all modules. All 32 photographic guide items, residence showcase photographs, local SVG Wi-Fi QR connectivity, hot water controls, safety workflows, Yufuin landmarks, AI action inspection directives, and emergency numbers are unified into a single Cloudflare Pages edge-SSR blueprint.

Three operational realities are codified in the production implementation:

1\. \*\*Confirmed Photographic Layout & 32-Item Structure:\*\* Visual inspection of the residence photo set confirmed 32 distinct operational and facility items mapping cleanly to the residential layout.  
2\. \*\*Credential Privacy & De-Indexing:\*\* Because the guide contains literal keypad and safe codes (\`9989\`) alongside Wi-Fi credentials (\`rx600k-c68df3-1\` / \`419d01af4837a\`), Sections 4 and 5 enforce search-engine de-indexing (\`X-Robots-Tag: noindex, nofollow\` on HTML routes while detaching \`X-Robots-Tag\` on \`/images/\*\`, \`/robots.txt\`, and \`/locales/\*\` so social preview crawlers are never blocked), tap-to-reveal masked PIN pills, Cloudflare Pages environment-variable overrides (\`YUFU\_ACCESS\_PIN\`, \`YUFU\_SAFE\_PIN\`, \`YUFU\_WIFI\_SSID\`, \`YUFU\_WIFI\_PASSWORD\`), and an operational recommendation to decouple the exterior postbox PIN from the interior safe PIN.  
3\. \*\*Channel-Dependent Check-In Windows:\*\* Major booking channels publish differing check-in hours for this residence (15:00 on Rakuten Travel versus 17:00 on Jalan and Booking.com, with 10:00 check-out across all platforms); the UI therefore instructs guests to follow the arrival time shown on their booking confirmation rather than hardcoding a single check-in hour.

\---

\#\# \*\*1. DESIGN PHILOSOPHY: PEACHY DREAMY GENDER-NEUTRAL SANCTUARY\*\*

Yufu no Oto offers a welcoming, dreamy suburban atmosphere centered on warm peach and terracotta accents, soft cream surfaces, clean architectural lines, and intuitive layout clarity. The aesthetic balances masculine and feminine sensibilities through neutral peach wood tones, soft warm light, and crisp typography without overly decorative or overly stark elements.  
The aesthetic is warm, welcoming, unhurried, and legible across outdoor sunlight and evening indoor use — avoiding overly saturated colors or visual clutter. Surface geometry uses clean architectural radii (\`rounded-xl\` and \`rounded-2xl\` with subtle \`1px\` warm hairline borders), matching \`aspect-\[4/3\]\` image presentation, disciplined interactive cursor/focus affordances, and a custom minimal warm scrollbar. To honor Yufu no Oto's signature thermal amenity without cooling the overall site, a \*\*softened mineral stone slate (\`\#4E656B\`)\*\* is scoped exclusively to Private Aoiro Onsen components.  
The aesthetic is warm, welcoming, unhurried, and legible across outdoor sunlight and evening indoor use — avoiding overly saturated colors or visual clutter. Surface geometry uses clean architectural radii (\`rounded-xl\` and \`rounded-2xl\` with subtle \`1px\` warm hairline borders), matching \`aspect-\[4/3\]\` image presentation, disciplined interactive cursor/focus affordances, and a custom minimal warm scrollbar. To honor Yufu Inn's signature thermal amenity without cooling the overall site, a \*\*softened mineral stone slate (\`\#4E656B\`)\*\* is scoped exclusively to Private Aoiro Onsen components.  
\* \*\*Default Mode (Initial Theme) — Peachy Cream Dream (\`yufu-peach-light\`):\*\* Light Mode is \*\*strictly the default theme on first visit\*\*, regardless of OS dark-mode preferences (\`prefers-color-scheme: dark\` never overrides the initial light theme; Dark Mode activates only when explicitly chosen and persisted in \`localStorage\`). Canvas and cards utilize warm peachy ivory (\`\#FAF4EE\`), sunlit cream (\`\#FFFDFB\`), soft peach accents (\`\#F5E6DC\`), warm peach terracotta primary actions (\`\#C86D51\`), and sumi espresso body text (\`\#2A2320\`).  
\* \*\*Default Mode (Initial Theme) — Warm Hardwood & Cream (\`yufu-hardwood-light\`):\*\* Light Mode is \*\*strictly the default theme on first visit\*\*, regardless of OS dark-mode preferences (\`prefers-color-scheme: dark\` never overrides the initial light theme; Dark Mode activates only when explicitly chosen and persisted in \`localStorage\`). Canvas and cards utilize warm natural ivory (\`\#FBF9F5\`), sunlit cream (\`\#FFFDF9\`), soft oak accents (\`\#EADBCE\`), warm amber/terracotta primary actions (\`\#B85D3B\`), and sumi espresso body text (\`\#2A2421\`).  
\* \*\*Optional Evening Mode — Dim Subdued Peach Timber (\`yufu-peach-dark\`):\*\* An accessible toggle in the sticky header transitions the interface into a soft evening peach timber palette (\`\#1E1917\` background, \`\#29211E\` cards, \`\#F7F0EB\` text, and warm peach highlights).

\---

\#\# \*\*2. STRICT EDITORIAL & VISUAL RULES\*\*

1\. \*\*NO IMAGE NUMBERS OR HASHES (\`\#1\`, \`\#2\`, \`01\`, etc.) ON CARDS:\*\* Never prefix card titles, subtitles, or badges with sequential numbers. Every photographic card is identified strictly by a \*\*Contextual Micro-Badge\*\* (for example, \`PREFECTURAL RD 216 · TURN LEFT\`, \`POSTBOX INTERIOR · KEYPAD\`, \`HOT WATER · CHOFU PANEL\`, \`ECO SORTING · 3-BIN SYSTEM\`, \`CLIMATE GUIDE · FUJITSU AC\`) paired with a clear descriptive title.  
2\. \*\*NO Cartoon Mascots or Speech Bubbles:\*\* Uphold Japanese editorial poise using authentic residence photography, crisp \`1px\` warm borders, generous whitespace, Lucide line icons (\`@lucide/svelte\`), and restrained typographic hierarchy.  
3\. \*\*NO Exclamation Marks in Instructional Copy:\*\* Maintain a calm, unhurried, hospitable voice across every headline, safety instruction, and localized message. Automated Vitest compliance checks (\`src/lib/yufuinn.spec.ts\`) enforce \*\*zero \`\!\` or \`！\` characters\*\* across all five locale dictionaries.  
4\. \*\*NO Wall Plaque Photography:\*\* Printed wall posters, registration notices, and framed permits are excluded from the photo gallery. All legal bathing permits (Oita Central Health Center Permit \`No. 209-2\`), lab chemistry (\`大薬検 第 7R-22030010号\`), microbiological clearances (\`第 6P-21030061号\`), thermal warnings, and house rules are rendered as clean, accessible UI cards.  
5\. \*\*EXCLUSION OF LOCAL STAFF MOBILE & PROPERTY DISAMBIGUATION:\*\* Official management routes strictly through the \*\*Knock Co., Ltd. Management Desk (\`+81-3-6823-8830\` / \`03-6823-8830\`)\*\*, supplemented by the \*\*Oita Prefectural Central Public Health Center (\`097-582-0660\`)\*\*, \*\*Japan Visitor Hotline (\`050-3816-2787\`)\*\*, \*\*Ambulance/Fire (\`119\`)\*\*, and \*\*Police (\`110\`)\*\*. Editors and engineers must never conflate \*\*Yufu no Oto (由布の音)\*\* at \`338-1 Yufuincho Nakagawa\` with other regional properties.  
6\. \*\*CREDENTIAL PRIVACY & ZERO METADATA LEAKAGE:\*\* The physical access PIN (\`9989\`) and Wi-Fi password (\`419d01af4837a\`) must never appear inside \`\<title\>\`, \`\<meta name="description"\>\`, \`og:description\`, or public search snippets. Within the UI, PINs render inside masked tap-to-reveal pills (\`••••\` toggling to \`9989\`) with one-tap copy confirmation and support Cloudflare Pages runtime environment variable injection.

\---

\#\# \*\*3. MULTILINGUAL SYSTEM (5 LOCALES)\*\*

The application is fully internationalized across five locales powered by \*\*Inlang Paraglide JS v3\*\* (\`@inlang/paraglide-js\`), enforcing 100% key parity across all locales and static mirrors, zero missing keys at build time, and zero exclamation marks across every dictionary.

\| Locale Code \| Language Name \| Native Name \| Short Label \| HTML Lang \|  
\| :---- \| :---- \| :---- \| :---- \| :---- \|  
\| \`en\` \| English \| English \| \`EN\` \| \`en\` \|  
\| \`ja\` \| Japanese \| 日本語 \| \`日本語\` \| \`ja\` \|  
\| \`ko\` \| Korean \| 한국어 \| \`한국어\` \| \`ko\` \|  
\| \`zh-CN\` \| Simplified Chinese \| 简体中文 \| \`简体\` \| \`zh-Hans\` \|  
\| \`zh-TW\` \| Traditional Chinese \| 繁體中文 \| \`繁體\` \| \`zh-Hant\` \|

Source message files reside in \`messages/\*.json\` (\`en.json\`, \`ja.json\`, \`ko.json\`, \`zh-CN.json\`, \`zh-TW.json\`), mirrored identically to \`static/locales/\*.json\` for auditing, and compile via \`paraglideVitePlugin\` into tree-shakable TypeScript modules under \`src/lib/paraglide\`. Across all non-Japanese locales (\`en\`, \`ko\`, \`zh-CN\`, \`zh-TW\`), hardware instructions preserve exact Japanese control labels printed on physical devices in parentheses. Paraglide resolves active language state via \`strategy: \['url', 'cookie', 'baseLocale'\]\` through \`src/hooks.ts\` (\`reroute\`) and \`src/hooks.server.ts\`, allowing guests to switch languages from the sticky top header selector (\`\#header-locale-select\`) on all screen sizes while updating \`\<html lang\>\` and restoring scroll position instantaneously (\`behavior: 'instant'\`) without smooth-scroll drift.

\---

\#\# \*\*4. TECHNICAL ARCHITECTURE & CLOUDFLARE PAGES DEPLOYMENT\*\*

Yufu no Oto runs on a modern \*\*SvelteKit 3 \+ Svelte 5 Runes\*\* edge-SSR stack deployed to \*\*Cloudflare Pages\*\*, combining CSS-first Tailwind CSS v4 & DaisyUI v5 theming, Paraglide JS v3 i18n, MDsveX 1.0 \+ Mermaid 12 diagrams, Leaflet static route mapping, \`@lucide/svelte\` iconography, and \`@sveltejs/enhanced-img\` responsive image optimization.

\| Architectural Layer \| Technology & Version \| Production Role \|  
\| :---- \| :---- \| :---- \|  
\| \*\*Application Framework\*\* \| SvelteKit 3 \+ Svelte 5 Runes (\`^3.2.0\` / \`^5.57.3\`) \| Reactive UI (\`\$state\`, \`\$derived\`, \`\$props\`, \`\$effect\`) with Cloudflare edge SSR \|  
\| \*\*Styling Engine\*\* \| Tailwind CSS v4 (\`@tailwindcss/vite\`, \`@tailwindcss/forms\`, \`@tailwindcss/typography\`) \| CSS-first styling pipeline with zero legacy \`tailwind.config.js\` \|  
\| \*\*Component Theming\*\* \| DaisyUI v5 (\`@plugin 'daisyui/theme'\`) \| Native OKLCH light default (\`yufu-bamboo-light\`) and optional evening (\`yufu-bamboo-dark\`) themes \|  
\| \*\*Internationalization\*\* \| Inlang Paraglide JS v3 (\`@inlang/paraglide-js\`) \| Framework-agnostic Vite plugin with \`getLocale()\` / \`setLocale()\` runtime API \|  
\| \*\*Rich Docs & Diagrams\*\* \| MDsveX 1.0 \+ \`@mdsvex/plugin-diagram\` \| Interactive tabs, callouts, ruby annotations, and structural diagrams \|  
\| \*\*Route Mapping & Icons\*\* \| Leaflet (\`leaflet\`, \`@types/leaflet\`) \+ \`@lucide/svelte\` \| Client-only SSR-safe static route map from JR Yufuin Station \+ cohesive free line icons \|  
\| \*\*Image Optimization\*\* \| \`@sveltejs/enhanced-img\` \| Build-time responsive AVIF/WebP \`\<picture\>\` generation for guide & residence galleries \|  
\| \*\*Language & Build\*\* \| TypeScript 6 & Vite 8 \| Strict dataset typing, fast bundling, and asset fingerprinting \|  
\| \*\*Edge Deployment\*\* \| \`@sveltejs/adapter-cloudflare\` v8 \+ Wrangler 4 \| Real-time Cloudflare Pages SSR, \`\_routes.json\` generation, and root \`\_headers\` rules \|  
\| \*\*Quality Assurance\*\* \| Vitest 5 (\`server\`, \`client\`, \`storybook\`) \+ Playwright \| Automated editorial/privacy assertions, Chromium component tests, and live \`wrangler pages dev\` E2E \|

Edge SSR is enforced by \`export const prerender \= false; export const ssr \= true;\` in \`src/routes/+layout.ts\`, ensuring Open Graph tags and localized HTML render in the initial server response for messaging link-preview scrapers. In SvelteKit 3, \`@sveltejs/adapter-cloudflare\` and compiler options live directly inside \`vite.config.ts\` (no separate \`svelte.config.js\`). Excluding \`/\_app/immutable/\*\`, \`/images/\*\`, \`/css/\*\`, \`/js/\*\`, and \`/locales/\*\` keeps \`\_routes.json\` well below Cloudflare's rule limits while serving static media directly from Cloudflare's edge cache:

\`\`\`ts  
// vite.config.ts (excerpt)  
import { paraglideVitePlugin } from '@inlang/paraglide-js';  
import { diagram } from '@mdsvex/plugin-diagram';  
import { mdsvex } from 'mdsvex';  
import { enhancedImages } from '@sveltejs/enhanced-img';  
import tailwindcss from '@tailwindcss/vite';  
import adapter from '@sveltejs/adapter-cloudflare';  
import { sveltekit } from '@sveltejs/kit/vite';  
import { defineConfig } from 'vitest/config';

export default defineConfig({  
	plugins: \[  
		paraglideVitePlugin({  
			project: './project.inlang',  
			outdir: './src/lib/paraglide',  
			strategy: \['url', 'cookie', 'baseLocale'\]  
		}),  
		mdsvex({  
			heading\_ids: true,  
			unwrap\_images: true,  
			plugins: \[  
				/\* callouts, elements, steps, tabs, code\_blocks, ... \*/  
				diagram({ engine: 'mermaid', theme: 'base' })  
			\]  
		}),  
		enhancedImages(),  
		tailwindcss(),  
		sveltekit({  
			compilerOptions: {  
				runes: ({ filename }) \=\>  
					filename.split(/\[/\\\\\]/).includes('node\_modules') ? undefined : true  
			},  
			adapter: adapter({  
				routes: {  
					include: \['/\*'\],  
					exclude: \['/\_app/immutable/\*', '/images/\*', '/css/\*', '/js/\*', '/locales/\*'\]  
				}  
			})  
		})  
	\]  
});  
\`\`\`

Edge caching and privacy headers are coordinated through \*\*project-root \`\_headers\`\*\* (required by \`@sveltejs/adapter-cloudflare\` v8 rather than \`static/\_headers\`) and \`static/robots.txt\`. HTML routes emit \`X-Robots-Tag: noindex, nofollow\`, while \`/robots.txt\`, \`/images/\*\`, and \`/locales/\*\` explicitly detach that header via \`\! X-Robots-Tag\` so social link-preview crawlers (\`facebookexternalhit\`, LINE, WhatsApp, Twitterbot) receive clean HTTP 200 responses with \`Cache-Control: public, max-age=31536000, immutable\`, \`Access-Control-Allow-Origin: \*\`, and \`Cross-Origin-Resource-Policy: cross-origin\` on \`/images/\*\`:

\`\`\`text  
/\*  
  X-Robots-Tag: noindex, nofollow  
  X-Content-Type-Options: nosniff  
  Referrer-Policy: strict-origin-when-cross-origin

/robots.txt  
  \! X-Robots-Tag

/images/\*  
  \! X-Robots-Tag  
  Cache-Control: public, max-age=31536000, immutable  
  Access-Control-Allow-Origin: \*  
  Cross-Origin-Resource-Policy: cross-origin

/locales/\*  
  \! X-Robots-Tag  
  Cache-Control: public, max-age=86400  
  Access-Control-Allow-Origin: \*  
\`\`\`

To maintain CLS \= 0.00 across mobile networks, all 32 facility photographs render through \`@sveltejs/enhanced-img\` with explicit \`width="800"\` and \`height="600"\` attributes paired with \`aspect-\[4/3\]\`, applying \`loading="eager"\` and \`fetchpriority="high"\` strictly to the first two arrival route cards (\`1.webp\`, \`2.webp\`) and \`loading="lazy"\` \+ \`decoding="async"\` to all remaining imagery. The Wi-Fi QR code (\`WIFI:T:WPA;S:rx600k-c68df3-1;P:419d01af4837a;;\`) is generated locally via \`src/lib/qr.ts\` (ISO/IEC 18004 inline SVG) with zero external API calls.

\---

\#\# \*\*5. RICH LINK PREVIEW CARD SPECIFICATION\*\*

When the Yufu no Oto guide URL (\`https\://yufunooto-guide.pages.dev\` or assigned production domain) is shared across LINE, WhatsApp, Facebook Messenger, iMessage, X, or Slack, edge SSR emits complete Open Graph and X card tags so messaging applications display a sharp residence preview card.

1\. \*\*Dedicated Social Preview Asset (\`og-hero.jpg\`):\*\* Stored at \`static/images/og-hero.jpg\` (version the filename, such as \`og-hero-v2.jpg\`, whenever replaced so social caches refresh cleanly). Exported at standard 1.91:1 Open Graph dimensions of \*\*1200 x 630 pixels\*\*, progressive JPEG format (\~154 KB, well under the 5 MB ceiling), composed around the Yufu no Oto exterior & wooden signboard.  
2\. \*\*Absolute HTTPS Meta Tags (\`src/routes/+page.svelte\` via \`\<svelte:head\>\`):\*\* Emits \`og:type\` (\`website\`), \`og:url\` (\`https\://yufunooto-guide.pages.dev\` via \`resolveSafeOrigin\` so \`localhost\` / \`127.0.0.1\` never leaks), \`og:title\` (\`Yufu no Oto · 由布の音 \| Digital Check-In Guide\`), \`og:description\` (\`Welcome to Yufu no Oto in Yufuincho Nakagawa. Access route, key access, house appliances, AI action inspection directives, and bath guide.\`), \`og:image\` and \`og:image:secure\_url\` (\`https\://yufunooto-guide.pages.dev/images/og-hero.jpg\`), \`og:image:type\` (\`image/jpeg\`), \`og:image:width\` (\`1200\`), \`og:image:height\` (\`630\`), \`og:image:alt\` (\`Yufu no Oto residence exterior\`), \`twitter:card\` (\`summary\_large\_image\`), and \`twitter:image\`. Access PINs and Wi-Fi passwords are never emitted in share metadata.  
3\. \*\*Legacy Scraper Tag & Post-Deploy Verification (\`src/app.html\`):\*\* Includes \`\<link rel="image\_src" href="https\://yufunooto-guide.pages.dev/images/og-hero.jpg" /\>\` inside \`\<head\>\`. After every deployment, verify HTTP 200 OK delivery for \`/\`, \`/images/og-hero.jpg\` (confirming \`X-Robots-Tag\` is detached), and \`/robots.txt\`, and refresh via Meta's Sharing Debugger.

\---

\#\# \*\*6. DESIGN SYSTEM TOKENS & DAISYUI PALETTE\*\*

The complete design system lives in \`src/routes/layout.css\` using Tailwind CSS v4 and DaisyUI v5's CSS-first \`@plugin 'daisyui/theme'\` blocks. Every foreground-background pairing clears WCAG 2.1 AA (\`\>=4.5:1\`) or AAA (\`\>=7.0:1\`) contrast thresholds across both the default warm Light Mode and optional Evening Mode.

Two deliberate palette decisions anchor the system. First, broad surfaces stay warm and inviting (\`\#FAF4EE\` warm peachy ivory, \`\#FFFDFB\` cream cards, \`\#F5E6DC\` soft peach) while primary interactive accents use calibrated terracotta peach (\`\#C86D51\`) for strong readability. Second, structural clarity and clean neutral accents ensure an uncompressed, uncluttered visual rhythm.

\#\#\# \*\*Color Tokens & Custom Warm Scrollbar\*\*

\`\`\`css  
@import 'tailwindcss';  
@plugin 'daisyui' {  
	themes:  
		yufu-peach-light \--default,  
		yufu-peach-dark;  
}  
@plugin '@tailwindcss/forms';  
@plugin '@tailwindcss/typography';

/\* Default Light Mode: Peachy Dreamy Sanctuary Ivory, Hinoki Wood & Terracotta Peach \*/  
@plugin 'daisyui/theme' {  
	name: 'yufu-peach-light';  
	default: true;  
	prefersdark: false;  
	color-scheme: 'light';  
	\--color-base-100: oklch(97.2% 0.014 65.2); /\* \#FAF4EE Warm Peachy Ivory \*/  
	\--color-base-200: oklch(93.8% 0.026 62.4); /\* \#F5E8DF Sunlit Peach Cream \*/  
	\--color-base-300: oklch(89.4% 0.034 58.8); /\* \#ECD9CE Soft Peach Cedar \*/  
	\--color-base-content: oklch(25.4% 0.024 48.2); /\* \#2A2320 Warm Sumi Espresso \*/  
	\--color-primary: oklch(56.2% 0.125 42.4); /\* \#C86D51 Refined Terracotta Peach \*/  
	\--color-primary-content: oklch(98.8% 0.006 65); /\* \#FFFDFB Warm Ivory White \*/  
	\--color-secondary: oklch(54.1% 0.082 52.6); /\* \#8F5E48 Warm Peach Walnut \*/  
	\--color-secondary-content: oklch(98.8% 0.006 65);  
	\--color-accent: oklch(58.1% 0.052 55.5); /\* \#7E6558 Warm Muted Peach Walnut \*/  
	\--color-accent-content: oklch(98.8% 0.006 65);  
	\--color-neutral: oklch(32.2% 0.032 50.1); /\* \#3E2F27 Deep Roasted Cedar \*/  
	\--color-neutral-content: oklch(97.2% 0.014 65.2);  
	\--color-info: oklch(48.1% 0.032 205.5); /\* \#4E656B Mineral Info \*/  
	\--color-info-content: oklch(98.8% 0.006 65);  
	\--color-success: oklch(47.2% 0.068 128.4); /\* \#4F6B3F Soft Matcha Moss \*/  
	\--color-success-content: oklch(98.8% 0.006 65);  
	\--color-warning: oklch(54.2% 0.112 62.1); /\* \#9A5A1A Warm Lantern Amber \*/  
	\--color-warning-content: oklch(98.8% 0.006 65);  
	\--color-error: oklch(49.5% 0.145 28.1); /\* \#A3372B Traditional Enji Alert \*/  
	\--color-error-content: oklch(98.8% 0.006 65);  
}

/\* Optional Evening Mode: Dim Subdued Peach Timber \*/  
@plugin 'daisyui/theme' {  
	name: 'yufu-peach-dark';  
	default: false;  
	prefersdark: false;  
	color-scheme: 'dark';  
	\--color-base-100: oklch(21.15% 0.015 48.2); /\* \#1E1917 Warm Charcoal Peach \*/  
	\--color-base-200: oklch(24.1% 0.018 50.4); /\* \#251E1A Deep Tatami Evening \*/  
	\--color-base-300: oklch(29.9% 0.024 52.8); /\* \#332722 Warm Umber Peach Pill \*/  
	\--color-base-content: oklch(95.8% 0.014 68.2); /\* \#F7F0EB Warm Lantern Peach \*/  
	\--color-primary: oklch(72.5% 0.118 45.1); /\* \#E08C70 Soft Peach Terracotta Glow \*/  
	\--color-primary-content: oklch(19.5% 0.016 48);  
	\--color-secondary: oklch(80.4% 0.082 65.2); /\* \#E5BD94 Warm Evening Hinoki \*/  
	\--color-secondary-content: oklch(19.5% 0.016 48);  
	\--color-accent: oklch(74.8% 0.036 205.2); /\* \#9CB6BD Soft Mineral Mist \*/  
	\--color-accent-content: oklch(19.5% 0.016 48);  
	\--color-neutral: oklch(29.9% 0.024 52.8);  
	\--color-neutral-content: oklch(95.8% 0.014 68.2);  
	\--color-info: oklch(74.8% 0.036 205.2);  
	\--color-info-content: oklch(19.5% 0.016 48);  
	\--color-success: oklch(71.2% 0.072 126.4);  
	\--color-success-content: oklch(19.5% 0.016 48);  
	\--color-warning: oklch(78.6% 0.114 74.5);  
	\--color-warning-content: oklch(19.5% 0.016 48);  
	\--color-error: oklch(70.8% 0.136 26.8);  
	\--color-error-content: oklch(19.5% 0.016 48);  
}  
\`\`\`  
@import 'tailwindcss';  
@plugin 'daisyui' {  
	themes:  
		yufu-bamboo-light \--default,  
		yufu-bamboo-dark;  
}  
@plugin '@tailwindcss/forms';  
@plugin '@tailwindcss/typography';

/\* Default Light Mode: Warm Japanese Ryokan Ivory, Hinoki Wood & Terracotta \*/  
@plugin 'daisyui/theme' {  
	name: 'yufu-bamboo-light';  
	default: true;  
	prefersdark: false;  
	color-scheme: 'light';  
	\--color-base-100: oklch(97.15% 0.0128 84.56); /\* \#FAF5EC Warm Washi Ivory \*/  
	\--color-base-200: oklch(93.12% 0.0245 78.42); /\* \#F2E7D5 Sunlit Hinoki Beige \*/  
	\--color-base-300: oklch(88.65% 0.0315 74.18); /\* \#E8D8C0 Natural Cedar Cream \*/  
	\--color-base-content: oklch(25.45% 0.0225 48.2); /\* \#2B211B Warm Sumi Espresso \*/  
	\--color-primary: oklch(46.2% 0.095 38.4); /\* \#8C4A32 Refined Bengara Terracotta \*/  
	\--color-primary-content: oklch(98.5% 0.0065 82); /\* \#FFFDF8 Warm Ivory White \*/  
	\--color-secondary: oklch(44.1% 0.062 58.6); /\* \#6E4F33 Warm Hinoki Walnut \*/  
	\--color-secondary-content: oklch(98.5% 0.0065 82); /\* \#FFFDF8 \*/  
	\--color-accent: oklch(52.1% 0.042 65.5); /\* \#6E5A4E Warm Muted Walnut \*/  
	\--color-accent-content: oklch(98.5% 0.0065 82);  
	\--color-neutral: oklch(30.2% 0.028 50.1); /\* \#3A2C23 Deep Roasted Cedar \*/  
	\--color-neutral-content: oklch(97.15% 0.0128 84.56); /\* \#FAF5EC \*/  
	\--color-info: oklch(48.1% 0.032 205.5); /\* \#4E656B Mineral Info \*/  
	\--color-info-content: oklch(98.5% 0.0065 82); /\* \#FFFDF8 \*/  
	\--color-success: oklch(47.2% 0.068 128.4); /\* \#4F6B3F Soft Matcha Moss \*/  
	\--color-success-content: oklch(98.5% 0.0065 82); /\* \#FFFDF8 \*/  
	\--color-warning: oklch(54.2% 0.112 62.1); /\* \#9A5A1A Warm Lantern Amber \*/  
	\--color-warning-content: oklch(98.5% 0.0065 82); /\* \#FFFDF8 \*/  
	\--color-error: oklch(49.5% 0.145 28.1); /\* \#A3372B Traditional Enji Alert \*/  
	\--color-error-content: oklch(98.5% 0.0065 82); /\* \#FFFDF8 \*/  
}

/\* Optional Evening Mode: Lantern-Lit Ryokan Timber \*/  
@plugin 'daisyui/theme' {  
	name: 'yufu-bamboo-dark';  
	default: false;  
	prefersdark: false;  
	color-scheme: 'dark';  
	\--color-base-100: oklch(20.15% 0.0135 50.2); /\* \#1A1512 Warm Charcoal Cedar \*/  
	\--color-base-200: oklch(23.1% 0.0165 52.4); /\* \#211A15 Deep Tatami Evening \*/  
	\--color-base-300: oklch(28.9% 0.021 54.8); /\* \#30261F Warm Umber Pill \*/  
	\--color-base-content: oklch(95.4% 0.0125 80.2); /\* \#F5EFE6 Warm Lantern Ivory \*/  
	\--color-primary: oklch(70.5% 0.098 42.1); /\* \#D4896A Soft Terracotta Glow \*/  
	\--color-primary-content: oklch(18.5% 0.014 48); /\* \#17120F \*/  
	\--color-secondary: oklch(78.4% 0.072 71.2); /\* \#D9B282 Warm Evening Hinoki \*/  
	\--color-secondary-content: oklch(18.5% 0.014 48); /\* \#17120F \*/  
	\--color-accent: oklch(74.8% 0.036 205.2); /\* \#9CB6BD Soft Mineral Mist \*/  
	\--color-accent-content: oklch(18.5% 0.014 48); /\* \#17120F \*/  
	\--color-neutral: oklch(28.9% 0.021 54.8); /\* \#30261F \*/  
	\--color-neutral-content: oklch(95.4% 0.0125 80.2); /\* \#F5EFE6 \*/  
	\--color-info: oklch(74.8% 0.036 205.2); /\* \#9CB6BD \*/  
	\--color-info-content: oklch(18.5% 0.014 48); /\* \#17120F \*/  
	\--color-success: oklch(71.2% 0.072 126.4); /\* \#8FB27B Soft Evening Moss \*/  
	\--color-success-content: oklch(18.5% 0.014 48); /\* \#17120F \*/  
	\--color-warning: oklch(78.6% 0.114 74.5); /\* \#E3AF62 Evening Lantern Ochre \*/  
	\--color-warning-content: oklch(18.5% 0.014 48); /\* \#17120F \*/  
	\--color-error: oklch(70.8% 0.136 26.8); /\* \#E87D73 Soft Crimson Alert \*/  
	\--color-error-content: oklch(18.5% 0.014 48); /\* \#17120F \*/  
}

:root,  
\[data-theme='yufu-peach-light'\] {  
	\--bg-hinoki-canvas: \#faf4ee;  
	\--bg-card-surface: \#fffdfb;  
	\--bg-hero-wood: \#f5e8df;  
	\--bg-cedar-pill: \#ecd9ce;  
	\--bg-bamboo-tint: \#f8ece4;  
	\--bg-aoiro-tint: \#f3f0ea;  
	\--text-sumi-bamboo: \#2a2320;  
	\--text-cedar-muted: \#6B574D;  
	\--accent-bamboo: \#c86d51;  
	\--accent-bamboo-soft: \#d88167;  
	\--accent-hinoki-wood: \#8f5e48;  
	\--accent-aoiro-onsen: \#7e6558;  
	\--accent-aoiro-mist: \#dcd2d4;  
	\--status-warning-bg: \#fdf2e4;  
	\--status-danger-bg: \#fdeee9;  
	\--status-danger-ink: \#a3372b;  
	\--status-warning-ink: \#9a5a1a;  
	\--border-hinoki: rgba(72, 48, 32, 0.13);  
	\--border-hinoki-strong: rgba(72, 48, 32, 0.26);  
	\--border-aoiro: rgba(78, 101, 107, 0.24);  
	\--border-danger: rgba(163, 55, 43, 0.28);  
	\--hover-warm: rgba(200, 109, 81, 0.07);  
	\--scrollbar-thumb: \#9d8373;  
	\--scrollbar-thumb-hover: \#7e6656;  
	\--scrollbar-track: \#f1e4d9;  
}  
	\--bg-hinoki-canvas: \#faf5ec;  
	\--bg-card-surface: \#fffdf8;  
	\--bg-hero-wood: \#f2e7d5;  
	\--bg-cedar-pill: \#e8d8c0;  
	\--bg-bamboo-tint: \#f5e9de;  
	\--bg-aoiro-tint: \#f1efe9;  
	\--text-sumi-bamboo: \#2b211b;  
	\--text-cedar-muted: \#665548;  
	\--accent-bamboo: \#8c4a32;  
	\--accent-bamboo-soft: \#a66248;  
	\--accent-hinoki-wood: \#6e4f33;  
	\--accent-aoiro-onsen: \#6e5a4e;  
	\--accent-aoiro-mist: \#d9cecf;  
	\--status-warning-bg: \#faf0de;  
	\--status-danger-bg: \#fbece8;  
	\--status-danger-ink: \#a3372b;  
	\--status-warning-ink: \#9a5a1a;  
	\--border-hinoki: rgba(68, 45, 28, 0.13);  
	\--border-hinoki-strong: rgba(68, 45, 28, 0.26);  
	\--border-aoiro: rgba(78, 101, 107, 0.24);  
	\--border-danger: rgba(163, 55, 43, 0.28);  
	\--hover-warm: rgba(140, 74, 50, 0.07);  
	\--scrollbar-thumb: \#957e68;  
	\--scrollbar-thumb-hover: \#765f4b;  
	\--scrollbar-track: \#efe4d2;  
}

\[data-theme='yufu-peach-dark'\] {  
	\--bg-hinoki-canvas: \#1e1917;  
	\--bg-card-surface: \#261f1c;  
	\--bg-hero-wood: \#231b18;  
	\--bg-cedar-pill: \#332722;  
	\--bg-bamboo-tint: \#382721;  
	\--bg-aoiro-tint: \#242624;  
	\--text-sumi-bamboo: \#f7f0eb;  
	\--text-cedar-muted: \#c8b8ab;  
	\--accent-bamboo: \#e08c70;  
	\--accent-bamboo-soft: \#eba288;  
	\--accent-hinoki-wood: \#e5bd94;  
	\--accent-aoiro-onsen: \#c2b4a4;  
	\--accent-aoiro-mist: \#605045;  
	\--status-warning-bg: \#302518;  
	\--status-danger-bg: \#361d1a;  
	\--status-danger-ink: \#e87d73;  
	\--status-warning-ink: \#e3af62;  
	\--border-hinoki: rgba(247, 240, 235, 0.13);  
	\--border-hinoki-strong: rgba(247, 240, 235, 0.25);  
	\--border-aoiro: rgba(156, 182, 189, 0.26);  
	\--border-danger: rgba(232, 125, 115, 0.34);  
	\--hover-warm: rgba(224, 140, 112, 0.1);  
	\--scrollbar-thumb: \#927d6d;  
	\--scrollbar-thumb-hover: \#b29c8b;  
	\--scrollbar-track: \#241d1a;  
}  
	\--bg-hinoki-canvas: \#1a1512;  
	\--bg-card-surface: \#241d18;  
	\--bg-hero-wood: \#211a15;  
	\--bg-cedar-pill: \#30261f;  
	\--bg-bamboo-tint: \#33241d;  
	\--bg-aoiro-tint: \#222422;  
	\--text-sumi-bamboo: \#f5efe6;  
	\--text-cedar-muted: \#c4b5a5;  
	\--accent-bamboo: \#d4896a;  
	\--accent-bamboo-soft: \#e0a084;  
	\--accent-hinoki-wood: \#d9b282;  
	\--accent-aoiro-onsen: \#bdae9c;  
	\--accent-aoiro-mist: \#5c4e43;  
	\--status-warning-bg: \#2e2416;  
	\--status-danger-bg: \#331c19;  
	\--status-danger-ink: \#e87d73;  
	\--status-warning-ink: \#e3af62;  
	\--border-hinoki: rgba(245, 239, 230, 0.13);  
	\--border-hinoki-strong: rgba(245, 239, 230, 0.25);  
	\--border-aoiro: rgba(156, 182, 189, 0.26);  
	\--border-danger: rgba(232, 125, 115, 0.34);  
	\--hover-warm: rgba(212, 137, 106, 0.1);  
	\--scrollbar-thumb: \#8d7866;  
	\--scrollbar-thumb-hover: \#ae9682;  
	\--scrollbar-track: \#221b16;  
}  
\`\`\`

\#\#\# \*\*Typography Hierarchy\*\*

Typography pairs literary Japanese serif display headers with crisp geometric UI sans across all five script systems:  
\* \*\*Editorial Display Headings:\*\* 'Shippori Mincho', 'Noto Serif JP', Georgia, serif (Weights: 500, 600\) — reserved for the property wordmark (\`Yufu no Oto · 由布の音\`), Hero headline, and main section headers.  
\* \*\*Editorial Sanctuary Display Headings:\*\* \`'Shippori Mincho', 'Noto Serif JP', Georgia, serif\` (Weights: 500, 600\) — reserved for the property wordmark (\`Yufu no Oto · 由布の音\`), Hero headline, section headers, and Private Aoiro Onsen banner.  
\* \*\*Architectural UI Headings & Body Sans:\*\* \`'DM Sans', 'Zen Kaku Gothic New', 'Noto Sans JP', 'Noto Sans KR', 'Noto Sans SC', 'Noto Sans TC', system-ui, sans-serif\` (Weights: 400, 500, 700\) — clean legibility for dense mobile checklists across Latin, Japanese, Korean, Simplified Chinese, and Traditional Chinese.  
\* \*\*Technical & Safety Monospace:\*\* 'JetBrains Mono', ui-monospace, monospace — applied with \`font-variant-numeric: tabular-nums\` to Wi-Fi credentials (\`rx600m-1548a0-1\`, \`162473a0d3b1d\`), masked PIN pills (\`3535\`), coordinates, and emergency phone numbers.

\---

\#\# \*\*7. GLOBAL UX COMPONENTS & MOBILE ERGONOMICS\*\*

1\. \*\*Sticky Header & Navigation Bar (\`src/routes/+layout.svelte\`):\*\* Full-width \`max-w-7xl\` bar featuring:  
   \* \*\*Desktop Left-Hand Index Toggle (\`PanelLeftClose\` / \`PanelLeftOpen\`):\*\* Visible on desktop (\`lg:\`), toggling the persistent left-hand documentation index panel (ON by default).  
   \* \*\*Wordmark & Emblem:\*\* Minimalist gable-roof SVG (\`BrandEmblem.svelte\`) paired with \`Yufu no Oto · 由布の音\` and localized Nakagawa subtitle.  
   \* \*\*Quick Actions:\*\* Desktop links for \*\*Unlock Key\*\*, \*\*Bath Guide\*\*, and \*\*Wi-Fi QR\*\* (with active-section highlighting).  
   \* \*\*Residence Gallery Icon Button (\`Images\` icon):\*\* Visible on both desktop and mobile (\`aria-label="Inside the Residence"\`, \`aria-haspopup="dialog"\`), opening the 7-photo \*\*Residence Gallery Modal (\`ResidenceGalleryModal.svelte\`)\*\* on demand without cluttering the page body.  
   \* \*\*Evening Mode Toggle (\`Moon\` / \`Sun\`) & 5-Language Native Selector (\`\#header-locale-select\`):\*\* Always accessible on every viewport width.  
2\. \*\*Documentation-Style Left-Hand Index Sidebar & Mobile Drawer (\`src/lib/components/GuideIndexSidebar.svelte\`):\*\*  
   \* \*\*Desktop (\`lg:\` / \`\>=1024px\`):\*\* Turned \*\*ON by default\*\* (\`uiBus.sidebarOpen \= true\`) inside a \`max-w-7xl\` two-column documentation shell (\`272px\` sticky sidebar \+ \`min-w-0 flex-1\` content column). Displays hierarchical links with \`@lucide/svelte\` icons across Residence Overview, Part I, and Part II, tracks the active viewport section via \`IntersectionObserver\` \+ \`aria-current="location"\` \+ left accent bar, auto-expands collapsed targets on click, and includes utility controls for \*\*Expand All\*\*, \*\*Collapse All\*\*, \*\*Residence Photo Gallery\*\*, and \*\*Wi-Fi QR\*\*.  
   \* \*\*Mobile & Smaller Screens (\`\<1024px\`):\*\* The desktop sidebar hides automatically so the hero search bar and icon filter tabs lead discovery, while a left-anchored native \`\<dialog closedby="any"\>\` drawer (\`\#mobile-index-drawer\`) opens cleanly whenever toggled from the mobile bottom navigation bar.  
3\. \*\*Hero Welcome, Integrated Icon Search & Concise Actions (\`src/routes/+page.svelte\`):\*\* Framed in warm sunlit hinoki (\`\#F2E7D5\` light / \`\#211A15\` dark) with subtle geometric kumiko lattice SVG line art. Replaces legacy summary tiles with the \*\*Instant Search & Topic Filter Bar\*\* directly inside \`\#section-hero\`:  
   \* Real-time client-side search across all 37 facility items, Private Aoiro Onsen safety/chemistry, Yufuin landmarks, and support contacts (\`Search\` input icon \+ \`X\` clear button).  
   \* \*\*9 Topic Filter Chips with \`@lucide/svelte\` Icons:\*\* \`All\` (\`LayoutGrid\`), \`Arrival Route\` (\`MapPinned\`), \`Key & Entrance\` (\`KeyRound\`), \`Sitting Room & AC\` (\`Sofa\`), \`Kitchen & Hot Water\` (\`UtensilsCrossed\`), \`Private Aoiro Onsen\` (\`Waves\`), \`Laundry & Bidet\` (\`WashingMachine\`), \`Safe\` (\`ShieldCheck\`), and \`Getting Around & Support\` (\`Compass\`) — wrapping cleanly across two balanced rows on desktop/tablet (\`sm:flex-wrap\`) and scrolling horizontally on narrow phones.  
   \* \*\*Address Card & Shortened Primary CTAs:\*\* Displays \`338-1 Yufuincho Nakagawa, Yufu, Oita 879-5104\` and \`〒879-5104 大分県由布市湯布院町中川338-1\`, a one-tap Japanese address copy pill, and two concise primary action buttons: \*\*"Open in Maps"\*\* (\`MapPin\` icon, deep-linking to \`destination=33.26252934812235,131.35334707672583\&travelmode=driving\`) and \*\*"Bath & Washroom"\*\* (\`Bath\` icon, jumping directly to Module 4), followed by the check-in/check-out note.  
4\. \*\*Residence Gallery Modal & Viewport-Fitted Lightbox (\`ResidenceGalleryModal.svelte\` & \`LightboxModal.svelte\`):\*\*  
   \* The 7-photo Residence Gallery (\`signboard\`, \`onsen\`, \`kotatsu\`, \`bedroom\`, \`twin\`, \`hallway\`, \`kitchen\`) lives exclusively inside \`ResidenceGalleryModal.svelte\` (removed from the main page body) with uniform \`aspect-\[4/3\]\`, \`rounded-2xl\` thumbnails.  
   \* Selecting any gallery or guide photo opens \`LightboxModal.svelte\` (\`\<dialog closedby="any"\>\`). At \*\*100% viewing size\*\*, the stage uses \`shrink-0 overflow-hidden\` and \`w-auto h-auto max-w-full object-contain\` constrained by viewport-relative \`max-h-\[calc(92dvh-...)\]\` so enlarged images stay centered with original aspect ratio and \*\*zero internal horizontal or vertical scrollbars\*\* (\`overflow-auto\` engages only when zoomed above 100%). Accessible top-right and bottom-right Close buttons plus appliance translation reference tables remain visible and ergonomic (\`min-h-\[46px\]\`).  
5\. \*\*Fixed Mobile Action Dock (\`\<768px\`):\*\* Anchored to the bottom viewport with \`env(safe-area-inset-bottom)\` padding, exposing five single-thumb actions with Lucide icons: \*\*Key PIN\*\*, \*\*Wi-Fi QR\*\*, \*\*Bath Guide\*\*, \*\*Support\*\*, and \*\*Index\*\* (toggling \`\#mobile-index-drawer\`).  
6\. \*\*Custom Warm Scrollbar, Smooth Scrolling, Cursor & Accessibility:\*\*  
   \* Minimal thin scrollbar (\`scrollbar-width: thin\`, warm \`--scrollbar-thumb\` / \`--scrollbar-track\` tokens, high-contrast \`@media (prefers-contrast: more)\` override, and \`@supports not (scrollbar-color: auto)\` WebKit fallback).  
   \* Smooth scrolling gated strictly by \`@media (prefers-reduced-motion: no-preference)\`.  
   \* Explicit \`cursor: pointer\` on clickable interactive controls (\`button:not(:disabled)\`, \`a\[href\]\`, \`select\`, \`summary\`, \`.interactive-surface\`) and never on static text containers, paired with \`:focus-visible\` terracotta outlines and \`tabindex="-1"\` landmark focus targets.  
   \* Smart architectural fallback vector art (\`generateArchitecturalSvgPlaceholder\`) synchronized to warm ryokan tokens.

\---

\#\# \*\*8. INFORMATION ARCHITECTURE & PROGRESSIVE DISCLOSURE\*\*

Yufu no Oto organizes its arrival map, 32 photographic facility guides, and local access directory into a clean collapsible two-part hierarchy navigable either by scrolling, via the left-hand documentation Index, or via search and filter tabs.

\#\#\# \*\*PART I: ACCESS & ARRIVAL (\`\#part-1-arrival\` — Entire Section Collapsible, Open by Default)\*\*

\* \*\*Static Graphical Leaflet Route Map (\`YufuinRouteMap.svelte\` / \`\#section-route-map\`):\*\* Positioned at the top of Part I. Dynamically imports \`leaflet\` client-side in \`onMount\` (100% Cloudflare SSR-safe) and renders the route from \*\*JR Yufuin Station (\`33.262651, 131.355104\`)\*\* to \*\*Yufu no Oto (\`33.26252934812235, 131.35334707672583\`)\*\*.  
\* \*\*Subsection A — Approach & Arrival Route (\`\#section-arrival-route\`, collapsible, open by default):\*\* Touch-swipeable horizontal snap carousel (\`ArrivalCarousel.svelte\`) displaying landmark stages with contextual micro-badges, chevrons, and live stage counter.  
\* \*\*Subsection B — Postbox & Key Retrieval (\`\#section-entry-postbox\`, collapsible, open by default):\*\* Opens with a tap-to-reveal masked keypad PIN banner (\`9989\`), followed by step-by-step key retrieval guidance.  
\* \*\*Subsection C — Genkan Threshold & Entrance Amenities (\`\#section-entry-genkan\`, collapsible, collapsed by default):\*\* Dedicated section presenting \`11.webp\` (indoor slippers, umbrellas, seasonal insecticide sprays, and secondary beverage refrigerator) in a balanced single card (\`max-w-xl\`).

\#\#\# \*\*PART II: IN-HOUSE LIVING & AMENITIES (6 Collapsible Accordions, Collapsed by Default)\*\*

Six collapsible \`AccordionModule\` panels with smooth CSS grid-row animations (\`Expand All\` / \`Collapse All\` controls both above Part II and inside the Index sidebar) align one-to-one with Modules 2 through 7:

1\. \*\*Sitting Room, Lighting, Climate & Electrical Systems (\`\#module-living\` / Module 2):\*\* Entrance wall switches, Panasonic \`HK9493\` ceiling light remote (with interactive button map), Sharp AQUOS TV remote, Fujitsu \`AR-RDA2J\` and Daikin \`ARC478A30\` AC translated overlays, restricted do-not-adjust utility gas valve, and Toshiba 30A circuit breaker board (7 photographic cards).  
2\. \*\*Culinary, Kitchen, Hot Water Control & Waste Sorting (\`\#module-kitchen\` / Module 3):\*\* Crockery, tableware cupboards, lower-cabinet cookware & rice cooker, stove drawers, CHOFU whole-house hot water panel (with interactive 7-step bar-scale simulator), Rinnai \`RTE564BE\` push-and-turn gas valve, griller restriction, Cleanup \`RH-60FH1\` range hood, winter freeze-prevention water trickle, Toshiba \`GR-T14P\` refrigerator, Iris Ohyama microwave/oven, and 3-bin sorting legend (12 photographic cards).  
3\. \*\*Bath & Bathroom Systems (\`\#module-onsen\` / Module 4):\*\* Standard residential deep bath control, hot water mixer, water temperature setting, and sanitation guidelines.  
4\. \*\*Laundry, Washroom, Bidet & Bath Water Mixer (\`\#module-laundry\` / Module 5):\*\* Panasonic \`NA-F50B9\` washing machine translated overlay, washroom heated bidet overview, TOTO Washlet bidet control manual, and the confirmed Private Aoiro Onsen bath & mixing valves card (\`33.webp\`, \`activePreset33 \= 'preset-onsen-valve'\`) (4 photographic cards).  
4\. \*\*Laundry, Washroom & Bidet (\`\#module-laundry\` / Module 5):\*\* Washing machine operation, detergent usage, heated bidet seat controls, and washroom towel setup.  
5\. \*\*Security Safe & Valuables (\`\#module-safe\` / Module 6):\*\* SentrySafe electronic keypad operation card with masked tap-to-reveal PIN pill (\`9989\`) and knob instruction.  
6\. \*\*Connectivity, Getting Around Yufuin, Etiquette & Support Contacts (\`\#module-around\` / Module 7):\*\* Inline Residence Wi-Fi QR & copy card, Yufuin destinations with Google Maps deep links from \`33.26252934812235, 131.35334707672583\`, parking notice, AI action inspection directives, and emergency contacts.  
\---

\#\# \*\*9. COMPLETE DATASET SPECIFICATION (32 CORE ITEMS)\*\*

Every photographic item is keyed by a semantic \`slug\`, \`photoIndex\` (\`1\`–\`32\`), \`fallbackNumberedPath\`, \`badgeKey\`, and Paraglide message keys. Sequential numbering (\`1.\` through \`32.\`) appears exclusively inside this engineering specification to map \`1.webp\`–\`32.webp\` cleanly without gaps or duplicates.

\#\#\# \*\*Module 1: Access & Arrival (Items 1–11)\*\*

\#\#\#\# \*\*Subsection A — Approach from Oita Prefectural Road 216\*\*

1\. \`slug: "route-approach-1"\` \| \`./images/1.webp\` \| \`APPROACH · STAGE 1\` — \*\*Approach to Property:\*\* Follow the arrival route leading to the residence area near Yufuincho Nakagawa.  
2\. \`slug: "route-approach-2"\` \| \`./images/2.webp\` \| \`APPROACH · STAGE 2\` — \*\*Suburban Lane:\*\* Continue along the residential lane toward the property entry point.  
3\. \`slug: "route-approach-3"\` \| \`./images/3.webp\` \| \`APPROACH · STAGE 3\` — \*\*Property Entrance:\*\* Turn onto the final driveway approach toward Secret base Yufu Inn.  
4\. \`slug: "arrival-signboard"\` \| \`./images/4.webp\` \| \`LANDMARK · SIGNBOARD\` — \*\*Residence Signboard:\*\* Look for the house signboard marking Yufu no Oto.  
5\. \`slug: "parking-space"\` \| \`./images/5.webp\` \| \`PARKING · ON-SITE\` — \*\*On-Site Parking:\*\* Park designated vehicles within Yufu no Oto's dedicated parking zone (1 vehicle capacity).  
6\. \`slug: "entry-exterior"\` \| \`./images/6.webp\` \| \`EXTERIOR · ENTRANCE\` — \*\*Main Entrance Approach:\*\* Walk up to the main front entry door.

\#\#\#\# \*\*Subsection B — Postbox & Key Retrieval\*\*

7\. \`slug: "entry-postbox"\` \| \`./images/7.webp\` \| \`EXTERIOR · POSTBOX\` — \*\*Locating Postbox:\*\* Locate the postbox adjacent to the main entryway.  
8\. \`slug: "entry-postbox-keypad"\` \| \`./images/8.webp\` \| \`POSTBOX INTERIOR · KEYPAD\` — \*\*Locating the Internal Keypad:\*\* Look inside the opened postbox to find the keypad lockbox securing the house key.  
8\. \`slug: "entry-keypad-pin"\` \| \`./images/8.webp\` \| \`KEYPAD · PIN ENTRY\` — \*\*Entering PIN Code:\*\* Enter your 4-digit code (\`9989\`, rendered in a tap-to-reveal masked pill) on the key lockbox.  
9\. \`slug: "entry-key-release"\` \| \`./images/9.webp\` \| \`KEY RETRIEVAL · UNLOCK\` — \*\*Retrieving Key:\*\* Pull the release trigger and remove the physical house key from the compartment.

\#\#\#\# \*\*Subsection C — Genkan Threshold & Entrance Amenities\*\*

10\. \`slug: "entry-main-door"\` \| \`./images/10.webp\` \| \`MAIN DOOR · UNLOCKING\` — \*\*Unlocking Main Door:\*\* Insert key to unlock and open the main entrance door.  
11\. \`slug: "entry-genkan"\` \| \`./images/11.webp\` \| \`GENKAN · SHOE REMOVAL\` — \*\*Entrance Genkan:\*\* Remove outdoor footwear at the genkan step before entering the hardwood living spaces.  
\#\#\# \*\*Module 2: Sitting Room, Lighting, Climate & Electrical (Items 12–16)\*\*

12\. \`slug: "living-wall-switches"\` \| \`./images/12.webp\` \| \`LIGHTING · WALL SWITCHES\` — \*\*Living Area Lighting:\*\* Operates lighting across the central sitting room and hallways.  
13\. \`slug: "living-lighting-remote"\` \| \`./images/13.webp\` \| \`LIGHTING · REMOTE CONTROL\` — \*\*Ceiling Light Remote:\*\* Adjust brightness levels and color warmth using the room remote.  
14\. \`slug: "living-ac-remote"\` \| \`./images/14.webp\` \| \`CLIMATE · AIR CONDITIONER\` — \*\*Air Conditioner Remote:\*\* Set heating or cooling modes for optimal indoor comfort.  
15\. \`slug: "living-tv-remote"\` \| \`./images/15.webp\` \| \`MEDIA · TV REMOTE\` — \*\*Television Remote:\*\* Main control unit for television entertainment in the sitting area.  
16\. \`slug: "electrical-breaker"\` \| \`./images/16.webp\` \| \`UTILITY · BREAKER BOARD\` — \*\*Circuit Breaker Panel:\*\* Main breaker panel for electrical circuit resets if required.

\#\#\# \*\*Module 3: Culinary, Kitchen, Hot Water & Waste (Items 17–23)\*\*

17\. \`slug: "kitchen-overview"\` \| \`./images/17.webp\` \| \`KITCHEN · HARDWOOD COUNTER\` — \*\*Kitchen Counter & Sink:\*\* Fully equipped prep area for guest culinary use.  
18\. \`slug: "kitchen-cookware"\` \| \`./images/18.webp\` \| \`COOKWARE · POTS & PANS\` — \*\*Cookware Storage:\*\* Pots, frying pans, and cooking tools located in lower cabinets.  
19\. \`slug: "kitchen-tableware"\` \| \`./images/19.webp\` \| \`TABLEWARE · DISHES & CUPS\` — \*\*Plates & Glassware:\*\* Stored in overhead and side kitchen cupboards.  
20\. \`slug: "kitchen-appliances"\` \| \`./images/20.webp\` \| \`APPLIANCES · MICROWAVE & KETTLE\` — \*\*Microwave & Kettle:\*\* Food warming appliances situated on the kitchen counter.  
21\. \`slug: "kitchen-refrigerator"\` \| \`./images/21.webp\` \| \`APPLIANCE · REFRIGERATOR\` — \*\*Refrigerator Storage:\*\* Chilled storage unit for food items and beverages.  
22\. \`slug: "kitchen-hot-water-panel"\` \| \`./images/22.webp\` \| \`HOT WATER · CONTROL PANEL\` — \*\*Hot Water System Panel:\*\* Turn on main power for continuous domestic hot water.  
23\. \`slug: "kitchen-waste-sorting"\` \| \`./images/23.webp\` \| \`ECO SORTING · 3-BIN SYSTEM\` — \*\*Waste Sorting Bins:\*\* Separate burnable waste, recyclable plastics, and cans/bottles.

\#\#\# \*\*Module 4: Bath & Bathroom Systems (Items 24–25)\*\*

Secret base Yufu Inn includes a traditional residential deep bath setup for quiet, relaxing soaks.

\| Specification Field \| Bath Setup Data \|  
\| :---- \| :---- \|  
\| \*\*Bath Type\*\* \| Standard domestic soaking bathtub with automated hot water supply \|  
\| \*\*Water Temperature\*\* \| Adjusted via bath wall control panel (recommended \`40°C\`–\`42°C\`) \|  
\| \*\*Safety Guidelines\*\* \| Test water temperature prior to entering bath; ensure exhaust fan is running \|

Items 24 and 25 detail bath controls and bath water mixing instructions:  
24\. \`slug: "bath-control-panel"\` \| \`./images/24.webp\` \| \`BATH · WATER CONTROL\` — \*\*Bathroom Hot Water Panel:\*\* Set water temperature and fill level for the deep soaking tub.  
25\. \`slug: "bath-tub-faucet"\` \| \`./images/25.webp\` \| \`BATH · FAUCET & SHOWER\` — \*\*Bath Faucet & Shower Head:\*\* Dual-control faucet for shower use and bathtub filling.

\#\#\# \*\*Module 5: Laundry, Washroom, Bidet & Bath Water Mixer\*\*  
\#\#\# \*\*Module 5: Laundry, Washroom & Bidet (Items 26–28)\*\*  
26\. \`slug: "washroom-vanity"\` \| \`./images/26.webp\` \| \`WASHROOM · VANITY SINK\` — \*\*Vanity Mirror & Basin:\*\* Washroom sink area with hair dryer and hand soap.  
27\. \`slug: "laundry-washer"\` \| \`./images/27.webp\` \| \`LAUNDRY · WASHING MACHINE\` — \*\*Washing Machine:\*\* Top-loading washing machine for guest laundry.  
28\. \`slug: "restroom-bidet"\` \| \`./images/28.webp\` \| \`RESTROOM · HEATED BIDET\` — \*\*Bidet Toilet Controls:\*\* Electronic bidet toilet seat controls.

\#\#\# \*\*Module 6: Security Safe & Valuables\*\*

29\. \`slug: "security-safe"\` \| \`./images/29.webp\` \| \`SECURITY · IN-ROOM SAFE\` — \*\*Security Safe:\*\* Secure personal valuables using the 4-digit code (\`9989\`, masked tap-to-reveal pill).

\#\#\# \*\*Module 7: Connectivity, Getting Around Yufuin, Etiquette & Support Contacts (Structured UI)\*\*

30\. \`slug: "wifi-router"\` \| \`./images/30.webp\` \| \`CONNECTIVITY · WI-FI ROUTER\` — \*\*Wi-Fi Router Unit:\*\* High-speed internet access point (\`SSID: rx600k-c68df3-1\`).  
Rendered both as an on-demand modal (\`WifiQrModal.svelte\`) from the Header / Index Sidebar / Mobile Dock and inline inside Module 7 (\`WifiInlineCard.svelte\`):  
\* \*\*Network SSID:\*\* \`rx600k-c68df3-1\` (One-Tap Copy pill)  
\* \*\*Password:\*\* \`419d01af4837a\` (Masked toggle \+ One-Tap Copy pill)  
\* \*\*Local SVG QR Payload:\*\* \`WIFI:T:WPA;S:rx600k-c68df3-1;P:419d01af4837a;;\`  
31\. \`slug: "ai-action-inspection"\` \| \`./images/31.webp\` \| \`INSPECTION · AI DIRECTIVE\` — \*\*AI Action Inspection Directive:\*\* Automated house verification and operational state logging directive.  
32\. \`slug: "emergency-manual"\` \| \`./images/32.webp\` \| \`SAFETY · EMERGENCY GUIDE\` — \*\*Emergency Safety Manual:\*\* Comprehensive residence safety protocols and emergency procedure guide.

\#\#\#\# \*\*Getting Around Yufuin & Regional Access\*\*  
Each destination card displays estimated travel time paired with a one-tap Google Maps deep link originating from \*\*Yufu no Oto (\`33.26252934812235, 131.35334707672583\`)\*\*:

\| Destination \| Guest Guide Travel Time \| Verified Point Coordinates / Route Query \| Guest Highlight & Deep Link Mode \|  
\| :---- \| :---- \| :---- \| :---- \|  
\| \*\*Yunotsubo Kaido (湯の坪街道)\*\* \| \~7 minutes on foot \| Place query \`湯の坪街道, Yufu, Oita\` \| Yufuin's main shopping, craft, cafe, and street-food promenade (\`walking\`) \|  
\| \*\*Lake Kinrin (金鱗湖)\*\* \| Short walk \| \`33.266525, 131.369144\` \| Spring-fed lake celebrated for early-morning mist (\`walking\`) \|  
\| \*\*JR Yufuin Station (JR由布院駅)\*\* \| \~3 min by car / \~10 min on foot \| \`33.262651, 131.355104\` \| JR Kyudai Main Line rail hub and Yufuin gateway (\`walking\`) \|  
\| \*\*Yufuin IC (大分自動車道 湯布院IC)\*\* \| \~10 minutes by car \| \`33.258892, 131.330629\` \| Direct Oita Expressway interchange (\`driving\`) \|  
\| \*\*Mt. Yufu Trailhead (由布岳正面登山口)\*\* \| \~15 minutes by car \| \`33.264972, 131.396639\` (776m elev.) \| Primary hiking trailhead for Mt. Yufu (\`driving\`) \|  
\| \*\*Beppu (別府)\*\* \| \~40 minutes by car \| Place query \`別府市, Oita, Japan\` \| Neighboring coastal hot spring city and geothermal parks (\`driving\`) \|  
\| \*\*Fukuoka (福岡)\*\* \| \~1.5 hours by car \| Place query \`福岡市, Fukuoka, Japan\` \| Kyushu international airport and metropolitan center (\`driving\`) \|

Complimentary private parking is available on site at Yufu no Oto (1 vehicle capacity).

\#\#\#\# \*\*Guest Registration, House Etiquette & Support Contacts\*\*  
All property regulations and official phone numbers render as structured UI cards with one-tap \`tel:\` dialing actions:  
1\. \*\*Mandatory Guest Identity Verification (本人確認書類):\*\* Under Japan's Hotel Business Act (旅館業法), all guests submit valid government ID (Passport for international travelers; Residence Card, Japanese Driver's License, or MyNumber Card for domestic residents).  
2\. \*\*House Etiquette & Seasonal Mountain Care:\*\* Strictly non-smoking whole-house residence; check-out \`10:00\` (check-in \`15:00\` or \`17:00\` per booking voucher); quiet hours after \`21:00\`; seasonal entrance sprays (\`11.webp\`) and winter freeze-prevention water trickle (\`20.webp\`).  
3\. \*\*Emergency & Official Support Contacts (One-Tap Dialing Cards):\*\*  
   \* \*\*Ambulance & Fire (救急・消防):\*\* \`119\` (24h toll-free)  
   \* \*\*Police (警察):\*\* \`110\` (24h toll-free)  
   \* \*\*Japan Visitor Hotline (JNTO — 24h Multilingual):\*\* \`050-3816-2787\` (\`+81-50-3816-2787\`)  
   \* \*\*Management Desk — Knock Co., Ltd. (株式会社ノック):\*\* \`+81-3-6823-8830\` (\`03-6823-8830\`)  
   \* \*\*Public Health & Medical Consultation:\*\* Oita Prefectural Central Public Health Center — Yufu Health Department (大分県中部保健所 由布保健部), \`097-582-0660\`

\---

\#\# \*\*10. FILE ASSETS & SOURCE CODE DIRECTORY MAPPING\*\*

\| Directory / File \| Description & Technical Role \|  
\| :---- \| :---- \|  
\| \`src/routes/+layout.svelte\` \| Global shell managing Paraglide v3 locale state, Light Mode default \+ Evening Mode toggle, sticky header with Residence Gallery icon button & desktop Index toggle, 2-column \`max-w-7xl\` documentation layout, \`ResidenceGalleryModal\`, and 5-button mobile bottom dock (\`Key PIN\`, \`Wi-Fi QR\`, \`Aoiro Onsen\`, \`Support\`, \`Index\`) \|  
\| \`src/routes/+layout.svelte\` \| Global shell managing Paraglide v3 locale state, Light Mode default \+ Evening Mode toggle, sticky header with Residence Gallery icon button & desktop Index toggle, 2-column \`max-w-7xl\` documentation layout, \`ResidenceGalleryModal\`, and 5-button mobile bottom dock (\`Key PIN\`, \`Wi-Fi QR\`, \`Bath Guide\`, \`Support\`, \`Index\`) \|  
\| \`src/routes/+page.svelte\` & \`+page.server.ts\` \| Main Svelte 5 Runes page rendering the Hero (with embedded Lucide-icon search & filter bar, address card, and concise CTAs), Part I collapsible arrival guide (Leaflet static map \+ carousel \+ postbox PIN \+ Genkan), Part II 6 collapsible accordions, \`WifiQrModal\`, \`LightboxModal\`, \`IntersectionObserver\` scrollspy, and Open Graph \`\<svelte:head\>\` tags; server loader reads optional Cloudflare runtime secret overrides \|  
\| \`src/routes/layout.css\` \| Tailwind CSS v4 \+ DaisyUI v5 OKLCH warm hardwood light/dark themes, custom warm scrollbar, reduced-motion smooth scrolling, collapsible grid animation, and MDsveX prose styling \|  
\| \`src/lib/components/GuideIndexSidebar.svelte\` \| Persistent desktop left-hand documentation index sidebar (ON by default) \+ left-anchored mobile \`\<dialog\>\` index drawer (\`\#mobile-index-drawer\`) sharing one single source of navigation links and quick controls \|  
\| \`src/lib/components/ResidenceGalleryModal.svelte\` \| Native \`\<dialog closedby="any"\>\` modal presenting all 7 \`@sveltejs/enhanced-img\` residence showcase photos, triggered from the navbar icon button and sidebar utility button \|  
\| \`src/lib/components/YufuinRouteMap.svelte\` \| Client-side SSR-safe Leaflet static route map from JR Yufuin Station (\`33.262651, 131.355104\`) to Yufu no Oto (\`33.26252934812235, 131.35334707672583\`) over warm-toned OpenStreetMap tiles \|  
\| \`src/lib/components/LightboxModal.svelte\` \| Native \`\<dialog\>\` photo viewer with zero-scrollbar 100% viewport fit, zoom controls (\`100%\`–\`300%\`), and translated appliance button tables \|  
\| \`src/lib/components/AccordionModule.svelte\` \| Smooth CSS grid-row collapsible section component (\`h2\`/\`h3\`, \`default\`/\`aoiro\`/\`hero\` tones, rotating chevron, \`tabindex="-1"\` focus target) \|  
\| \`src/lib/components/ArrivalCarousel.svelte\` \| 6-stage touch-swipeable horizontal snap arrival route carousel (\`1.webp\`–\`6.webp\`) \|  
\| \`src/lib/components/GuideCard.svelte\` \| Consistent \`aspect-\[4/3\]\` guide card with interactive Panasonic remote map, CHOFU 7-step temperature bar simulator, 3-bin sorting legend, masked PIN pills, and cross-section jump anchors \|  
\| \`src/lib/components/BathSuite.svelte\` \| Bath safety overview and operation cards \|  
\| \`src/lib/components/{WifiInlineCard,WifiQrModal,MaskedPinPill,BrandEmblem}.svelte\` \| Offline inline SVG Wi-Fi QR cards/modal, tap-to-reveal PIN pills, and custom geometric gable/wood emblem \|  
\| \`src/lib/data.ts\` & \`src/lib/guide-images.ts\` \| Typed 32-item dataset, verified coordinates (\`33.26252934812235, 131.35334707672583\`), static JR Yufuin Station polyline path, destinations, support contacts, architectural SVG fallback generator, and \`@sveltejs/enhanced-img\` imports \|  
\| \`src/lib/qr.ts\`, \`i18n.svelte.ts\`, \`theme.svelte.ts\`, \`ui-bus.svelte.ts\` \| Offline ISO/IEC 18004 QR generator, scroll-preserving Paraglide locale store, Light-Mode-first theme store, and reactive cross-component UI event bus \|  
\| \`src/hooks.ts\` & \`src/hooks.server.ts\` \| Paraglide URL \`reroute\` hook and server middleware (\`paraglideMiddleware\`) \|  
\| \`messages/\*.json\` & \`static/locales/\*.json\` \| Five localized dictionaries (\`en\`, \`ja\`, \`ko\`, \`zh-CN\`, \`zh-TW\`) and static audit mirrors \|  
\| \`static/images/1.webp..32.webp\` & \`og-hero.jpg\` \| 32 facility photos (4:3 WebP) \+ 1200x630 progressive JPEG Open Graph preview image (\`src/lib/assets/{guide,residence}/\*.webp\` feed \`@sveltejs/enhanced-img\`) \|  
\| \`vite.config.ts\`, \`wrangler.jsonc\`, \`\_headers\`, \`static/robots.txt\` \| SvelteKit 3 \+ Cloudflare Pages adapter v8 build config, Wrangler project config, root \`\_headers\` with \`\! X-Robots-Tag\` asset detachments, and crawler policy \|  
\| \`src/lib/yufuinn.spec.ts\`, \`src/routes/page.svelte.e2e.ts\`, \`playwright.config.ts\` \| Automated Master Prompt compliance tests (key parity, zero exclamation marks, privacy/banned number checks, QR matrix verification) and live \`wrangler pages dev\` Playwright E2E verification \|  
\| \`.prettierignore\` \| Excludes \`src/lib/content/\*.svx\` so Prettier never indents MDsveX \`mermaid\` fences or directives \|

