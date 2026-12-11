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

## Decisions

- **`dynamicParams = false` is not available with Cache Components** (Next
  16 docs, `dynamicParams`): unknown or draft slugs reach the page at
  request time and call `notFound()`. The effect is the same 404.
- **Drafts may be `related` targets.** Validation runs against every file,
  so a published article can point at a draft; the queries hide it until
  it is published.
