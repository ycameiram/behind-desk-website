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

## Decisions

- **`dynamicParams = false` is not available with Cache Components** (Next
  16 docs, `dynamicParams`): unknown or draft slugs reach the page at
  request time and call `notFound()`. The effect is the same 404.
- **Drafts may be `related` targets.** Validation runs against every file,
  so a published article can point at a draft; the queries hide it until
  it is published.
