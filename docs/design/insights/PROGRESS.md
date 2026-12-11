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
- **Instant navigation:** the topic is URL data, so the page reads `params`
  inside Suspense. The dev overlay flagged the top-level read.
  - Client navigations reuse one App Shell: the hero frame with breadcrumb
    root, eyebrow and placeholders sized like the real hero.
  - Each topic is prerendered, so first loads get the full HTML.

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
  the placeholder slug when there are none. `params` are read inside
  Suspense with a header-sized shell, as on the topic pages.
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
