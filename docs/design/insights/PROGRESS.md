# Insights module: build progress

Branch `feature/insights` → PR into `develop`.

Sources of truth: the canvas boards `Insights.dc.html` (index) and
`Article.dc.html` (article mock), plus Nav and Footer; the article bodies
come from `content/insights/*.mdx` (text unchanged; under founder and legal
review, see `content/insights/REVIEW.md`).

## What was built

### I1: content layer

- `src/lib/insights.ts` moved to `src/lib/insights/` (the `@/lib/insights`
  import path is unchanged):
  - `schema.ts`: the zod frontmatter, exactly as in `content/insights/README.md`.
    The build fails with a clear message on:
    - an invalid field (the file is named and every problem listed)
    - a reserved slug (`topic`, `rss.xml`)
    - an unknown or self `related` slug
  - `derive.ts`: computed from the raw MDX at build time.
    - Reading time: body words without frontmatter or JSX tags ÷ 220,
      rounded, minimum 1.
    - Word count.
    - `##` headings, with ids from github-slugger fed every heading in
      order, as rehype-slug does.
  - `queries.ts`: pure, visibility-aware queries, newest first:
    - visible, by topic, featured (newest featured, else newest)
    - related (listed, then same category, then any)
    - topic counts
    - search (title, excerpt and tag, case-insensitive)
  - `index.ts`: the server-only loader. It is cached with `"use cache"`,
    since the content is fixed at build time. It also provides the async
    wrappers: `getInsights`, `getInsightsByTopic`, `getFeaturedInsight`,
    `getRelatedInsights`, `getTopicCounts`, `getInsight`,
    `getPublishedInsights`.
- `src/content/insights.ts`: the four topics as the single source of truth
  (category, URL slug, label, icon, board description, SEO description
  ≤ 160) and the "All topics" chip.
- `next.config.ts`: `remark-gfm` and `rehype-slug`, passed as strings for
  Turbopack.
- Tests:
  - schema accept and reject (reserved slugs, bad related, invalid URL,
    long excerpt)
  - reading time
  - heading ids compared against the real remark/rehype pipeline for every
    article
  - related fallback order
  - draft filtering in production mode
  - topic slug round-trip
  - search
  - every real article validates

### I2: shared card and MDX components

- `patterns/insight-card.tsx`: `featured`, `default` and `compact`
  variants from the board.
  - The whole card is one link with the card-lift hover, a gentle image
    zoom and an arrow nudge.
  - Gold-text eyebrow, serif title, excerpt, and `<time>` date · "n min
    read" (en-AU, "11 Dec 2026").
  - A development-only Draft badge.
  - The home `InsightsPreview` now uses it, and still hides when there are
    no articles.
- MDX elements (`src/components/mdx/*`, wired in `src/mdx-components.tsx`):
  - Headings: serif H2 (with `scroll-margin-top` for the sticky header)
    and H3.
  - Text: 18px / 1.75 paragraphs capped at 680px; lists, with the board's
    numbered circles for ordered lists; strong, hr, blockquote.
  - Links: internal via `next/link`; external open in a new tab with
    `rel="noopener noreferrer"` and a visually hidden "(opens in a new
    tab)".
  - Tables: a focusable, labelled region that scrolls sideways with an
    edge fade (`ScrollFadeRow` now passes region attributes through).
    Header cells get `scope="col"`; the first cell of each body row
    becomes `<th scope="row">`.
  - `KeyTakeaway`, `Callout` (note / warning) and `InlineCta` (the navy
    link card).
- Tokens: `prose` (#2B3342, article text) and `line-draft` (#B9B2A3, Draft
  badge). IconBadge sizes: `tile-navy-sm` (40px) and `tile-raised-sm`
  (44px).

### I3: journal index `/insights`

- `JournalHero` (shared with the topic pages): paper band, breadcrumb,
  gold-rule eyebrow, the board's H1 and lead, search on the right, topic
  bar underneath. Rows rise in with the CSS `hero-rise` stagger (desktop,
  motion allowed), so the H1 paints with the HTML.
- **Topic bar:**
  - Crawlable links to `/insights` and `/insights/topic/[slug]`, with
    `scroll={false}` and `aria-current="page"`, in a `nav` labelled
    "Topics".
  - Styled like `toggle-chip`; icons swap navy and gold.
  - The navy fill is a `layoutId` indicator on `spring`. It moves to the
    clicked pill straight away, then the new page renders with it in place.
  - Below md it scrolls sideways with an edge fade.
- **Search island:**
  - A labelled, controlled field with a clear button.
  - State lives in `?q=`, read with `useSearchParams` inside Suspense; the
    prerendered shell shows the same field.
  - It writes with the native `history.replaceState`, which Next syncs
    into `useSearchParams`: no server request per keystroke and no history
    entries.
- **Listing island:**
  - The featured card (index only, hidden while searching), then a 1 / 2
    (md) / 3 (xl) column grid.
  - Cards enter with Stagger/RevealItem. When the results change they
    animate with AnimatePresence `popLayout`, layout on `softSpring` and
    opacity/scale on `tween`.
  - "Latest articles" changes to "Results" while searching. A polite live
    region reads "Showing N articles".
  - "Show more" appears only past 12 articles.
  - Empty search: the board's message and "Clear filters", which resets
    `q`.
  - The prerendered shell is the full, unfiltered listing.
- **Browse by topic:** four cards with icon, label, board description and
  the live count. A topic with none says "Coming soon" and is not a link.
- **Newsletter:**
  - The form UI has idle, loading, success (pop) and error states.
  - It posts to `siteConfig.newsletter.endpoint` and succeeds only on a 2xx
    reply. With no endpoint it shows the error state; it never fakes a
    success.
  - It renders only when `siteConfig.newsletter.enabled`, which is `false`.
    "[Newsletter provider]" is added to `PLACEHOLDERS.md`.
- **Closing CTA:** `ClosingCta` gains a `light` tone (white, top rule, navy
  primary, outline secondary): Book a discovery call (Calendly) and Send a
  question (`/contact`).
- **Production with zero published articles:** hero (no search, no topic
  bar), then a calm panel ("Our first articles are on the way.") with links
  to the three service pages, then the closing CTA.

### I4: topic pages `/insights/topic/[topic]`

- `generateStaticParams` returns the four topic slugs; any other slug
  404s through `notFound()`.
- Same design as the index:
  - breadcrumb Home / Insights / {Topic}
  - the journal eyebrow, H1 = topic label, lead = board description
  - the topic bar with this topic active
  - search scoped to the topic
  - the grid (no featured card)
  - "More topics" with the other three topic cards
  - the closing CTA
- **No published articles in the topic:** a calm panel ("We haven't
  published in this topic yet.") with links to the other topics, and
  `robots: { index: false, follow: true }`.
- **Rendering:** `params` are read at the top of the page, not inside
  Suspense (changed 2026-12-30, see Decisions). Each topic is prerendered,
  and links to it use `prefetch` so navigation stays quick.

### I5: article pages `/insights/[slug]`

- Matches `Article.dc.html`. Sections live in
  `src/components/sections/insights/article/`.
- **Reading progress:** a 2px gold bar fixed under the header.
  - `useScroll` on the `<article>`, smoothed with `useSpring` (shared
    `spring` preset), `scaleX` from the left.
  - It slides up with the header when the header hides.
  - Not rendered under reduced motion.
- **Header:**
  - breadcrumb Home / Insights / {Topic}, where the topic is a link
  - tag eyebrow, plus a dashed Draft badge in development
  - serif H1 and the excerpt as the dek
  - rows rise with CSS (`Rise`, now shared in `src/components/motion/rise.tsx`)
    so the H1 paints with the HTML
- **Meta row:** logo mark, "BehindDesk Global team", `<time>` date,
  "Updated {date}" and "Reviewed by" only when set, and reading time.
- **Share** (client island), every control 44px:
  - Copy link: Clipboard API; "Link copied" with a check for 2s, announced
    in a `role="status"` region
  - LinkedIn share-offsite URL
  - Email `mailto:` with the title and URL
- **Hero image:** `priority` (the page's LCP), 20px radius, 520px tall on
  desktop, desktop-only parallax via `ParallaxImage`.
- **Body grid:**
  - xl: sticky "On this page" (220) · body (≤680) · sticky rail card (240)
  - lg to xl: TOC · body
  - below lg: an "On this page" disclosure with a spring chevron
- **TOC:** headings from `derive.ts` (the same ids as rehype-slug).
  - `useScrollSpy` marks the section in view with `aria-current="location"`.
  - The gold left border is a `layoutId` indicator.
  - Anchors use the site's smooth scroll, which is off under reduced motion.
- **End of article:**
  - sources (from frontmatter, open in a new tab)
  - the disclaimer for the type (`none` shows nothing)
  - feedback: `track("article_feedback", { slug, helpful })` from
    `@vercel/analytics`, then a thank-you pops in (status region)
  - the author box (team only, no names)
- **After the article:** "Keep reading" (`getRelatedInsights`, compact
  cards, staggered) → newsletter strip (only when enabled) → closing CTA.
- **Static generation:** `generateStaticParams` returns visible slugs, or
  the placeholder slug when there are none. `params` are read at the top
  of the page, as on the topic pages.
- **Real 404s** (`src/proxy.ts`):
  - With Cache Components, a request-time `notFound()` streams after the
    shell, so the status stays 200 (with noindex). The Next 16 docs
    (`loading.md`, "Status codes") recommend checking the slug in Proxy.
  - `next.config.ts` reads the `draft:` flags at build time
    (`src/lib/insights/visibility.ts`) and inlines the published slugs via
    `env`, so the proxy never touches the file system.
  - In production, anything not published (drafts, the placeholder,
    unknown slugs) and unknown topics are rewritten to a path no route
    matches, which renders `app/not-found.tsx` with a 404.
  - Development stays permissive for articles, so a new draft file shows
    without a restart.
  - A unit test checks the draft regex against the real frontmatter of
    every article.
  - Checked on a local production build: `/insights` and topics 200; all
    seven drafts, `__placeholder__`, `/insights/nope` and
    `/insights/topic/nope` 404.

### I6: SEO

- **`/insights`:**
  - `pageMetadata` "Insights" with the meta description and canonical.
  - The RSS feed is linked via `alternates.types`; `pageMetadata` gained an
    `alternateTypes` option.
  - JSON-LD: `Blog` (one `BlogPosting` per published article) and a
    `BreadcrumbList`.
- **Topics:**
  - Title "{Topic} insights", the same RSS link.
  - JSON-LD: `CollectionPage` → `ItemList` plus a `BreadcrumbList`, only
    when the topic has a published article. Empty topics stay
    `noindex, follow`.
- **Articles:** `insightArticleMetadata` (`src/lib/seo/insight-metadata.ts`).
  - Title, description, canonical.
  - Open Graph `article` with `publishedTime`, `modifiedTime`
    (updated || date) and `section` (the topic).
  - Twitter `summary_large_image`.
  - No explicit `images`: the segment's `opengraph-image.tsx` supplies them,
    since explicit images would override the file. Drafts (development only)
    are `noindex`.
  - JSON-LD: `BlogPosting` and a `BreadcrumbList`
    (`src/lib/seo/insights-jsonld.ts`). It carries headline, description,
    image, both dates, the organisation (with logo) as author and
    publisher, `mainEntityOfPage`, `articleSection` and `wordCount`. It is
    rendered only for published articles.
- **`/insights/[slug]/opengraph-image`:** 1200×630, navy, gold rule, tag,
  title and the light logo. It follows the root image's font set-up
  (ImageResponse default). Unknown or draft slugs 404.
- **Sitemap:** published articles (lastModified = updated || date) and topic
  pages with at least one published article (their newest change).
  `/insights` keeps `listingLastModified`. Drafts never appear, in any
  environment.
- **RSS:** `src/app/insights/rss.xml/route.ts`.
  - RSS 2.0 with an `atom:link` self link, published articles only,
    absolute URLs, `Content-Type: application/rss+xml`.
  - The body is cached, so it is prerendered with the build.
- Tests: JSON-LD builders, RSS (escaping, ordering, drafts, empty channel),
  sitemap inclusion and exclusion, article metadata, and `alternateTypes`.
- Checked on a local production build with zero published articles: the
  feed has no items, the sitemap lists only `/insights`, `blogPost` is `[]`,
  and empty topics are `noindex, follow` with no CollectionPage.

### I7: QA

- **e2e** (`e2e/insights.spec.ts`, git-ignored like every spec) adapts to
  the server it runs against:
  - **Dev (drafts visible), 11 passed:**
    - `/insights`, a topic and an article at 390 and 1440: one H1, axe
      (WCAG 2.0/2.1/2.2 A and AA) with no violations, no skipped heading
      levels, no console errors
    - no horizontal scroll at 360, 390, 768, 1024, 1280 and 1440
    - search writes `?q` and filters, and Clear resets it; topic chips
      navigate
    - TOC scroll-spy (`aria-current="location"`); Copy link (clipboard and
      live region); LinkedIn URL; feedback thank-you; Keep reading;
      `<time datetime>`
    - the mobile "On this page" disclosure; the progress bar is shown with
      motion and hidden under reduced motion
    - all seven drafts return 200
  - **Local production build (all drafts), 10 passed:**
    - every draft, `__placeholder__`, an unknown slug and an unknown topic
      return 404
    - the 404 page hydrates cleanly and keeps "Insights" active
    - the index and topic empty states; empty topics are `noindex`
    - the feed and sitemap carry no drafts
- **Touch targets:** no control under 44px on the three pages at 390;
  inline links in running text are exempt.
- **Bugs found and fixed in QA:**
  - The reading-progress bar was a render branch on `useReducedMotion()`,
    which caused a hydration mismatch under reduced motion. It is now
    always rendered and hidden with `motion-reduce:hidden`.
  - The proxied 404 rewrote to a root-level path, so the prerendered
    not-found HTML had no active nav link while the browser (on
    `/insights/...`) did: React error #418. It now rewrites to
    `src/app/insights/missing`, a prerendered 404 inside `/insights`.
    "missing" is a reserved slug.
- **Lighthouse 13.8** (local production build; simulated mobile and the
  desktop preset):
  - `/insights`: performance 95–100 on mobile over three runs (TBT varies
    between 50 and 260 ms) and 100 on desktop; accessibility,
    best practices and SEO 100. LCP 1.1 s on mobile, CLS 0.
  - `/insights/topic/eor-and-employment`: performance 100, accessibility
    100, best practices 100. SEO 69 only because of the intentional
    `noindex` on an empty topic (`is-crawlable`); it lifts when the topic
    has a published article.
  - **With one article published** (measured with `draft: false` set
    temporarily on `eor-outsourcing-or-contractor` for a local build, then
    restored; never committed):
    - article: performance 98–99 on mobile over five runs and 100 on
      desktop; accessibility, best practices and SEO 100. LCP (the hero
      image) 1.7–1.8 s on mobile and 0.6 s on desktop; CLS 0.
    - `/insights`: 98 mobile / 99 desktop; topic page: 100 / 99. Every
      other category 100.
  - **Fix from this run:** the article hero was requested at Low priority.
    In Next 16, `priority` is deprecated and only adds a preload, so mobile
    scored 94 in two of three runs. The hero now uses `preload` +
    `fetchPriority="high"` (Next 16 image docs).

- Screenshots in `.artifacts/insights/` (not committed):
  - `final-{index,topic,article}-{390,1440}.png` (dev, drafts visible)
  - `{index,topic}-prod-empty-{390,1440}.png` (production, zero articles)

## Decisions

- **`dynamicParams = false` is not available with Cache Components** (Next
  16 docs, `dynamicParams`): unknown or draft slugs reach the page at
  request time and call `notFound()`. The proxy (I5) turns those into real
  404 statuses before rendering.
- **Drafts may be `related` targets.** Validation runs against every file,
  so a published article can point at a draft; the queries hide it until
  it is published.
- **InlineCta icon** is picked from the link: calculator → Calculator,
  another article → Article, anything else → Compass. The board shows one
  example only.
- **Index H1** is 58px as on the board and scales down with `clamp()` on
  small screens. The article H1 is 56px, also as on the board.
- **Copy the boards don't show** (empty states, search labels and counts,
  "Coming soon", the sources heading, disclaimers by type) is written
  plainly in `src/content/insights.ts`. Nothing was invented about people,
  dates or results.
- **Search** matches title, excerpt and tag. The board's example query
  "CRM" returns the empty state, because no current article uses the word
  there.
- **Callout** (note / warning) is not on the boards. It uses existing
  tokens: a line border with Info, or gold tint with Warning.
- **Article rail copy** ("Not sure which model fits?") is the board's text
  and shows on every article. Ask the founders if they want it per topic.
- **Article eyebrow** is the article's `tag`, as the brief says. The board
  mock shows the topic label there.
- **Calendly links** open in the same tab, like everywhere else on the site.
- **Article OG title font** is ImageResponse's default sans, as on the root
  image, not the serif the brief mentions. A serif needs a font file in
  the repo; ask if one should be added.
- **OG image alt** is the site name: the `alt` export is static.
  Per-article alt text would need `generateImageMetadata`, which changes
  the image URL.
- **The article OG image renders on request** (cached data), because it
  depends on the slug. Pages, the feed and the sitemap are prerendered.
- **Proxy rewrite target** is `/insights/missing` (see I7) rather than a
  root path, so the 404 page's header matches the URL on hydration.
- **Other pages' heroes** (home, About, EOR, header logo) still use the
  deprecated `priority`. They are outside this module; worth the same
  `preload` + `fetchPriority="high"` change in a follow-up.
- **First two articles published (2026-12-12, founder decision,
  `feature/insights-publish`).** The case study from the old site
  (`pascua-v-doessel-offshore-contractors`, slug kept) now carries the old
  site's text verbatim, restructured into MDX: the h3 is the opening `##`,
  "The contractor question" is a `##` with the old h3 as `###` and the four
  points as a bold-label list, "Important:" in `<Callout tone="note">`,
  "The practical takeaway:" in `<KeyTakeaway>` (label kept, so the panel
  shows both the component's eyebrow and the old label). The old
  "General information only…" note is not repeated: `disclaimer: "legal"`
  already renders the site's equivalent note at the end. The founder
  overrode the lawyer-review gate for it (it was already public on the old
  site); see `content/insights/REVIEW.md`. `introducing-behinddesk-global`
  is published unchanged. The case study is the one featured article.
- **SEO check for the publish.** Titles, descriptions, canonicals, OG and
  Twitter cards, BlogPosting and BreadcrumbList JSON-LD, the sitemap and
  the RSS feed were already correct. Two fixes: topic pages now decide
  `noindex` from published articles only (drafts no longer make a topic
  indexable in development), and the topic CollectionPage's `isPartOf` Blog
  uses the same name as the /insights Blog JSON-LD ("The BehindDesk
  Journal", was "Insights"). A content test now checks that at most one
  article is featured and that it is published.
- **Remaining five articles published (2026-12-15, founder decision,
  `feature/favicon-theme`).** The two `legal` ones went out without the
  lawyer's review; `content/insights/REVIEW.md` records that, what was
  re-checked and two text corrections. All four topics now have articles,
  so every topic page is indexable and in the sitemap.
- **Article text in the page itself (2026-12-30, SEO plan task 8).** The
  Suspense shells on article and topic pages sent the text in a hidden block
  after the footer, and JavaScript moved it into place. A crawler that does
  not run JavaScript saw an empty `<main>` on all 11 pages. The shells are
  gone. `instant = false` records that these routes have no shared shell, and
  article cards and topic links use `prefetch` instead. `pnpm seo:audit` (CI)
  now fails if any page has no `<h1>` or under 100 words in `<main>` without
  JavaScript.
- **Links between guides and services (2026-12-30, SEO plan task 10).** No
  design covers this, so it reuses what exists: the "Keep reading" cards, the
  topic page's title ("EOR & employment insights") and the "All insights →"
  link, in a white band before each service page's closing section. The
  guides per service are listed in `serviceGuides` (`src/content/insights.ts`).
  In four articles, words already in the text became links to the matching
  service page; no wording changed. A unit test checks that every listed guide
  is published and links back.
- **Topic pages with one article stay out of search (2026-12-30, SEO plan, page
  audit).** "Outsourcing & talent" and "Company news" only repeat one article's
  card, so they are `noindex, follow` and not in the sitemap. Visitors still
  open them as before, and the articles themselves stay in search. Each page
  comes back by itself when its topic has a second article
  (`isTopicSearchable` in `src/lib/insights/queries.ts`).
- **Comparison guide, saved as a draft (2026-12-31, SEO plan task 24).**
  `zapier-make-or-n8n.mdx` is an ordinary article, so it needs no new design.
  It quotes no prices: they change, and Make's pricing page could not be
  checked. Instead it counts one workflow by each tool's own billing rules.
  It stays a draft until a founder approves it; what to check and how to
  publish it are in `content/insights/REVIEW.md`. The other pages in that part
  of the SEO plan wait on founder answers and buyer calls (tasks 22, 23 and
  26) or real openings (27).
- **Hiring guide, saved as a draft (2026-12-31, SEO plan task 26).**
  `job-board-or-managed-hiring.mdx` compares OnlineJobs.ph with a managed
  provider. It needed only public facts, so it was written before the buyer
  calls that the rest of the task waits for; it stays a draft either way.
  It says we sell managed hiring, and quotes OnlineJobs.ph's prices with the
  date they were read. What to check is in `content/insights/REVIEW.md`.
