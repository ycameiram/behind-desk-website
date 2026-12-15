# Insights content

Each article is one MDX file: `content/insights/<slug>.mdx`. The slug must be lowercase and hyphenated (`hiring-in-the-philippines`). It becomes the URL `/insights/<slug>`.

Files whose names start with `_` (such as `_template.mdx`) are never published. Copy `_template.mdx` to start a new article.

## Publishing rule

Every article starts as `draft: true`. Drafts show in development only, never in production, the sitemap or the RSS feed.

Set `draft: false` only when **all** of these are done:

1. A founder has approved the text.
2. Every item for that article in `REVIEW.md` is ticked.
3. Articles with `disclaimer: "legal"` have been reviewed by Philippine (and, where relevant, Australian) counsel, and `reviewedBy` is filled in.
4. `date` is set to the real publication date.
5. The image has written permission from the photographer and every identifiable person (see `public/images/interim/README.md`).

## Frontmatter (validated at build time by `src/lib/insights.ts`)

| Field        | Required | Type                                                | Notes                                                                    |
| ------------ | -------- | --------------------------------------------------- | ------------------------------------------------------------------------ |
| `title`      | yes      | string                                              | Article title, also the page `<title>`                                   |
| `tag`        | yes      | string                                              | Short label shown as the eyebrow, e.g. "Case law"                        |
| `category`   | yes      | `eor` \| `talent` \| `automation` \| `company`      | Drives the topic filter on /insights                                     |
| `excerpt`    | yes      | string, 160 characters or fewer                     | Index card text and meta description                                     |
| `seoTitle`   | no       | string, 40 characters or fewer                      | Search-result title when `title` is too long (" \| BehindDesk Global" is added) |
| `seoDescription` | no   | string, 120–160 characters                          | Meta description when the excerpt is too short for search results         |
| `date`       | yes      | `YYYY-MM-DD`                                        | Publication date, used for sorting and the sitemap                       |
| `updated`    | no       | `YYYY-MM-DD`                                        | Shown as "Updated" when the text changes materially                      |
| `image`      | yes      | path under `/public`                                | Card and Open Graph image                                                |
| `imageAlt`   | yes      | string                                              | Describes the photo                                                      |
| `featured`   | no       | boolean                                             | One published article at a time is featured on /insights                 |
| `disclaimer` | yes      | `legal` \| `general` \| `none`                      | Which note appears at the end of the article                             |
| `reviewedBy` | no       | string                                              | Name and role of the reviewer, e.g. "Jane Cruz, Philippine labour lawyer" |
| `sources`    | no       | list of `{ title, url }`                            | Rendered as "Sources" at the end of the article                          |
| `related`    | no       | list of slugs                                       | Up to 2 related articles; falls back to the same category                |
| `draft`      | no       | boolean, default `false`                            | See the publishing rule above                                            |

Reading time is calculated automatically.

## Components you can use in an article

```mdx
<KeyTakeaway>One or two sentences the reader should remember.</KeyTakeaway>

<Callout tone="note">Extra context.</Callout>
<Callout tone="warning">Something that could cost money or create risk.</Callout>

<InlineCta href="/employer-of-record#calculator" label="Estimate my cost" text="One line on why to click." />
```

Markdown tables, lists, bold and links work as normal. Use `##` for sections: they build the "On this page" list. Do not use `#` (the title is the only H1).

## Writing rules

- Plain English, Australian/British spelling, short paragraphs.
- No invented statistics, client stories, testimonials or quotes.
- Every legal, pay or tax figure needs a source in `sources`.
- Paraphrase sources; do not copy their text.
