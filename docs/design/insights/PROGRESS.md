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

## Decisions

- **`dynamicParams = false` is not available with Cache Components** (Next
  16 docs, `dynamicParams`): unknown or draft slugs reach the page at
  request time and call `notFound()`. The effect is the same 404.
- **Drafts may be `related` targets.** Validation runs against every file,
  so a published article can point at a draft; the queries hide it until
  it is published.
