# Insights content

Each article is one MDX file: `content/insights/<slug>.mdx`. The slug must be lowercase and hyphenated (`hiring-in-the-philippines`). It becomes the URL `/insights/<slug>`.

Files whose names start with `_` (such as `_template.mdx`) are never published. Copy `_template.mdx` to start a new article.

## Frontmatter (all required, validated at build time by `src/lib/insights.ts`)

| Field     | Type                 | Notes                                                      |
| --------- | -------------------- | ---------------------------------------------------------- |
| `title`   | string               | Article title, also the page `<title>`                     |
| `tag`     | string               | Category shown as the eyebrow                              |
| `excerpt` | string               | Index card text and meta description                       |
| `date`    | `YYYY-MM-DD`         | Publication date, used for sorting and the sitemap         |
| `image`   | path under `/public` | Card and Open Graph image, e.g. `/images/insights/foo.jpg` |

Do not use interim photos without written permission (see `public/images/interim/README.md`).
