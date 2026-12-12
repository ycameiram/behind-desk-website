# Performance and SEO baseline

Measured on 12 December 2026 on branch `feature/performance-seo` (develop at 479d158), before any change in this work. The site ran as a local production build (`pnpm build && pnpm start`); scores on the live Vercel site will differ slightly. Reports are saved locally in `.artifacts/lighthouse/baseline/` (not committed).

## Terms used in this document

- **Lighthouse**: Google's free audit tool built into Chrome. It scores a page from 0 to 100 in four areas: **Performance** (speed), **Accessibility** (usable by everyone, including screen-reader and keyboard users), **Best practices** (modern, safe web code) and **SEO** (basic search-engine readiness). 90 or more is "good".
- **Mobile / desktop**: Lighthouse imitates a mid-range phone on a slow 4G connection ("mobile"), or a fast computer ("desktop"). Mobile is the harder test and the one Google uses for ranking.
- **LCP (Largest Contentful Paint)**: how long until the biggest thing on screen (usually the hero photo or heading) appears. Good: 2.5 seconds or less.
- **CLS (Cumulative Layout Shift)**: how much the page jumps around while loading. Good: 0.1 or less. 0 means nothing moves.
- **TBT (Total Blocking Time)**: how long the phone is too busy running code to react to a tap. Good: 200 ms or less.
- **First-load JS**: the JavaScript (program code) a visitor downloads before the page is interactive, compressed, in kilobytes (KB). Measured with Next.js's bundle analyzer. It includes a 39 KB "polyfill" file that only very old browsers download, so real visitors get about 39 KB less.
- **Rendering mode**: how Next.js builds a page. "Static" (○) and "partial prerender" (◐) both mean the page is built ahead of time and served instantly from the cache, which is the fastest option.

## Rendering mode

Every public page is prerendered: Home, the three services, About, Insights (index, topics, articles), Contact and the legal pages are all ◐ (partial prerender: the HTML is built ahead of time; only small dynamic parts stream in). `robots.txt`, `sitemap.xml`, the RSS feed and the default share image are ○ (static). Only the per-article share image (`/insights/[slug]/opengraph-image`) renders on demand. Nothing opts into dynamic rendering by accident.

## Scores per route

The 404 page cannot be scored: Lighthouse refuses to audit a page that returns status 404 (which is the correct status). It is checked separately in Phase 2.

### Mobile

| Route | Perf | Access. | Best pr. | SEO | LCP | CLS | TBT | First-load JS (KB) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | 87 | 100 | 100 | 100 | 3.39 s | 0 | 260 ms | 341.8 |
| `/employer-of-record` | 93 | 100 | 100 | 100 | 1.81 s | 0 | 302 ms | 392.1 |
| `/talent-solutions` | 99 | 100 | 100 | 100 | 1.88 s | 0 | 97 ms | 374.9 |
| `/ai-automation` | 99 | 100 | 100 | 100 | 1.6 s | 0 | 65 ms | 400.3 |
| `/about` | 99 | 100 | 100 | 100 | 2.03 s | 0 | 71 ms | 293.3 |
| `/insights` | 100 | 100 | 100 | 100 | 1.32 s | 0 | 62 ms | 301.5 |
| `/insights/topic/eor-and-employment` | 100 | 100 | 100 | 100 | 1.3 s | 0 | 38 ms | 298.9 |
| `/insights/topic/outsourcing-and-talent` | 100 | 100 | 100 | 69 | 1.11 s | 0 | 36 ms | 298.9 |
| `/insights/topic/ai-and-automation` | 100 | 100 | 100 | 69 | 1.12 s | 0 | 17 ms | 298.9 |
| `/insights/topic/company-news` | 92 | 100 | 100 | 100 | 3.25 s | 0 | 15 ms | 298.9 |
| `/insights/pascua-v-doessel-offshore-contractors` | 99 | 100 | 100 | 100 | 1.81 s | 0 | 38 ms | 309.3 |
| `/contact` | 99 | 100 | 100 | 100 | 1.34 s | 0 | 96 ms | 370.8 |
| `/privacy` | 100 | 100 | 100 | 100 | 1.09 s | 0 | 29 ms | 289.6 |
| `/terms` | 100 | 100 | 100 | 100 | 1.09 s | 0 | 17 ms | 289.6 |
| `/security` | 100 | 100 | 100 | 100 | 1.13 s | 0 | 27 ms | 289.6 |

### Desktop

| Route | Perf | Access. | Best pr. | SEO | LCP | CLS | TBT | First-load JS (KB) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | 100 | 100 | 100 | 100 | 0.75 s | 0 | 0 ms | 341.8 |
| `/employer-of-record` | 100 | 100 | 100 | 100 | 0.37 s | 0 | 0 ms | 392.1 |
| `/talent-solutions` | 100 | 100 | 100 | 100 | 0.41 s | 0 | 0 ms | 374.9 |
| `/ai-automation` | 100 | 100 | 100 | 100 | 0.37 s | 0 | 0 ms | 400.3 |
| `/about` | 100 | 100 | 100 | 100 | 0.47 s | 0 | 0 ms | 293.3 |
| `/insights` | 99 | 100 | 100 | 100 | 0.89 s | 0 | 0 ms | 301.5 |
| `/insights/topic/eor-and-employment` | 100 | 100 | 100 | 100 | 0.81 s | 0 | 0 ms | 298.9 |
| `/insights/topic/outsourcing-and-talent` | 100 | 100 | 100 | 69 | 0.3 s | 0 | 0 ms | 298.9 |
| `/insights/topic/ai-and-automation` | 100 | 100 | 100 | 69 | 0.31 s | 0 | 0 ms | 298.9 |
| `/insights/topic/company-news` | 99 | 100 | 100 | 100 | 0.87 s | 0 | 0 ms | 298.9 |
| `/insights/pascua-v-doessel-offshore-contractors` | 100 | 100 | 100 | 100 | 0.69 s | 0 | 0 ms | 309.3 |
| `/contact` | 100 | 100 | 100 | 100 | 0.3 s | 0 | 0 ms | 370.8 |
| `/privacy` | 100 | 100 | 100 | 100 | 0.27 s | 0 | 0 ms | 289.6 |
| `/terms` | 100 | 100 | 100 | 100 | 0.27 s | 0 | 0 ms | 289.6 |
| `/security` | 100 | 100 | 100 | 100 | 0.27 s | 0 | 0 ms | 289.6 |

Desktop is already at or near 100 everywhere. All mobile pages except two are 92–100. **Home (87)** and **EOR (93)** are the pages to fix. The two empty topic pages score 69 for SEO only because they deliberately carry `noindex` (they have no published articles yet and are kept out of Google). That is correct behaviour, not a bug.

## JavaScript (bundle analysis)

Tool: `next analyze` (Next.js's built-in analyzer for Turbopack; no extra dependency needed).

- Every page shares about **290 KB** of JavaScript. About 210 KB of that is the Next.js and React framework itself (fixed cost). The site's own shared code is small: animation library ~30 KB, mobile menu dialog ~15 KB, the class-name helper `cn` ~10 KB, analytics ~3 KB.
- Pages with interactive sections add their own code on top: AI & Automation **+111 KB** (finder, process, use cases), EOR **+102 KB** (calculator, comparison, diagram, roadmap), Talent **+85 KB**, Contact **+81 KB** (the form, with `react-hook-form` and `zod` validation), Home **+52 KB** (roadmap).
- An extra 52 KB of animation features loads in the background after the page is ready.

Ten largest client modules (compressed KB):

| KB | Module | Notes |
| --- | --- | --- |
| 62.9 | react-dom (client) | React itself; fixed |
| 38.5 | next polyfill-nomodule | old browsers only; modern browsers skip it |
| 12.7 | react-hook-form | Contact form only |
| 8.8 | zod (schemas) | Contact form validation |
| 8.5 | motion-dom projection | animation layout engine |
| 7.6 | react-server-dom client | framework; fixed |
| 6.3 | next segment cache | framework; fixed |
| 5.6 | cn engine | class-name merging |
| 4.7 | cn tables | class-name merging |
| 4.6 | zod util | Contact form validation |

## Images

All photos are served through `next/image`, which resizes them and serves modern formats. No source photo is over 2400 px wide or 300 KB, so none needs resizing.

| File | KB | Size (px) | Used on | Above the fold | `sizes` |
| --- | --- | --- | --- | --- | --- |
| home-hero.jpg | 210 | 2048×1365 | Home hero (desktop) | yes, preloaded | art-directed, full width |
| home-hero-mobile.jpg | 123 | 1365×2048 | Home hero (mobile) | yes, preloaded | art-directed |
| service-employ.jpg | 130 | 1365×2048 | EOR hero, Home services | EOR: yes, preloaded | `(min-width: 768px) 24vw, 100vw` |
| service-empower.jpg | 206 | 2048×2048 | Talent hero, Home services | Talent: yes, preloaded | `(min-width: 768px) 46vw, 100vw` |
| service-automate.jpg | 106 | 2048×1365 | Home services, Automation, Talent | no | 33vw / 46vw |
| why.jpg | 216 | 2048×1365 | About hero, Home "why" | About: yes, preloaded | `(min-width: 768px) 1024px, 100vw` |
| cta-team.jpg | 143 | 2048×1365 | Home final CTA, About, article | no | `(min-width: 768px) 960px, 100vw` |
| insight-case-law.jpg | 182 | 1546×2048 | Talent screening, case-study article | article: yes | 46vw / article width |
| insight-eor-models.jpg | 164 | 2048×1444 | About story, draft article | no | `(min-width: 768px) 768px, 100vw` |
| talent-healthcare.jpg | 127 | 1365×2048 | Home services | no | `110px` |
| talent-finance.jpg | 119 | 1365×2048 | **not used** | – | – |
| behinddesk-logo.svg / -light.svg | 1 | vector | header / footer | header: yes | fixed size |

## Fonts

Fonts are self-hosted by `next/font` (no request to Google). Every page downloads three preloaded files, **294 KB** in total:

- Source Serif 4, upright (127 KB) and **italic (120 KB)**. Both include the "opsz" (optical size) axis, which makes the serif subtly adjust its shapes at large and small sizes. That axis is the main reason the files are large.
- Inter, upright (47 KB).

**Italic is used**: footer tagline, the Home hero tagline card ("Our Team Behind It."), About values statement and article pull-quotes. So it must stay. **The opsz axis is used** via `font-optical-sizing: auto` on headings; removing it is a design decision (see Phase 5).

EOR also downloads an extra 83 KB "latin-ext" font file because its calculator labels use the peso sign (₱), which is outside the basic Latin set.

## Top 10 issues (with expected impact)

1. **Home is slow to show its hero photo on mobile (LCP 3.4 s).** The 24 KB hero photo competes with 294 KB of fonts for the same slow connection. *Impact: high.* This is the only page under 90 on mobile.
2. **Fonts are heavy (294 KB on every page).** The italic file is preloaded everywhere although it only appears in the footer or below the fold on phones. *Impact: high on all mobile LCP times.*
3. **Phones are busy for 260–300 ms after loading Home and EOR (TBT).** The browser "wakes up" (hydrates) every interactive section at once, including ones far below the fold (roadmap, calculator). *Impact: medium.*
4. **Page-specific JavaScript of 80–110 KB** on AI & Automation, EOR, Talent and Contact. *Impact: medium.*
5. **Preview and staging sites can be indexed by Google.** `robots.txt` allows crawling on every deployment, so Vercel preview URLs could appear in search as duplicates. *Impact: high for SEO hygiene.*
6. **The 404 page is a placeholder** ("TODO" text). *Impact: medium (trust and crawl quality).*
7. **Default share image is a placeholder** and no page has its own share image. *Impact: medium (how links look on LinkedIn, WhatsApp, etc.).*
8. **The legal pages are placeholders** although they are in the sitemap. *Impact: high for trust.*
9. **No security headers** (HSTS, frame protection, content-type sniffing, etc.). *Impact: medium (Best Practices and trust).*
10. **Organization logo in structured data is an SVG**; Google asks for a PNG/JPG of at least 112 px. And the topic page with the newest article (company-news) shows its first card photo slowly (3.25 s) because that photo is lazy-loaded. *Impact: low–medium.*

Smaller notes: the header logo uses `priority` (preloaded on every page, a small extra request at high priority); `talent-finance.jpg` is unused.
