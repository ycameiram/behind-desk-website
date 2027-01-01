# Performance budget

A _performance budget_ is a ceiling on how heavy a page may get. Each limit below is
the final measurement of this work (December 2026) **plus 10%**. Going over a limit
doesn't break anything, but it means a change made the site heavier, and someone should
decide on purpose whether that's worth it.

## Speed targets (every page, mobile)

| Measure                        | Target         | What it means                                       |
| ------------------------------ | -------------- | --------------------------------------------------- |
| Lighthouse Performance         | 90 or more     | Overall speed score on a mid-range phone on slow 4G |
| LCP (Largest Contentful Paint) | 2.5 s or less  | When the main photo or heading appears              |
| CLS (Cumulative Layout Shift)  | 0.1 or less    | How much the page jumps while loading               |
| TBT (Total Blocking Time)      | 200 ms or less | How long the phone is too busy to react to a tap    |

Desktop: 95 or more in every Lighthouse category.

## Page file (HTML)

**80 KB or less, compressed**, on every page. GitHub's speed check warns above it.

Until 2027-01-01 the setting `experimental.inlineCss` wrote the stylesheet into each
page instead of a file of its own. That saved a request when the stylesheet was 13 KB.
At 103 KB it was repeated four times per page, too far apart for compression to help.
It is now one file that the browser keeps between pages. Lighthouse medians of four
runs, the two versions measured in turn on one computer:

| Measure                | Home, before | Home, after | About, before | About, after |
| ---------------------- | ------------ | ----------- | ------------- | ------------ |
| Score                  | 95           | 100         | 98            | 100          |
| Total Blocking Time    | 241 ms       | 51 ms       | 192 ms        | 28 ms        |
| LCP                    | 1741 ms      | 1585 ms     | 2040 ms       | 1734 ms      |
| First Contentful Paint | 1262 ms      | 1360 ms     | 1223 ms       | 1209 ms      |
| Page file, compressed  | 128 KB       | 51 KB       | 109 KB        | 32 KB        |
| Stylesheet, compressed | in the page  | 21 KB       | in the page   | 21 KB        |

On Home, the working hours chart also waits until it is about a screen away before it
reads the time zones, which took about 50 ms at phone speed.

Tried and rejected: a React `Suspense` boundary around each section, to split up the
work at load. React then hid the sections until JavaScript ran.

## JavaScript per page

_First-load JS_ is the program code a visitor downloads before the page responds,
compressed. Measured with Next.js's bundle analyzer, the same way as in
`BASELINE.md`. About 290 KB of it is shared by every page (mostly the Next.js and
React framework, about 210 KB); the rest is the page's own interactive parts.

| Page                                              | Measured (KB) | Budget (KB) | Main page-specific code                   |
| ------------------------------------------------- | ------------- | ----------- | ----------------------------------------- |
| Every page (shared part)                          | 289.6         | 319         | framework, animation library, mobile menu |
| `/`                                               | 342.6         | 377         | roadmap                                   |
| `/employer-of-record`                             | 392.6         | 432         | calculator, comparison, roadmap           |
| `/talent-solutions`                               | 375.7         | 413         | expertise filter                          |
| `/ai-automation`                                  | 400.4         | 440         | finder, process, use cases, live workflow |
| `/about`                                          | 293.4         | 323         |                                           |
| `/careers` (added 2026-12-31)                     | 351.0         | 386         | application form                          |
| `/insights`                                       | 301.6         | 332         | search and filters                        |
| `/insights/topic/*`                               | 299.0         | 329         |                                           |
| `/insights/*` (article)                           | 309.5         | 340         | table of contents                         |
| `/contact`                                        | 370.9         | 408         | form and validation                       |
| `/privacy`, `/terms`, `/security`                 | 293.0         | 322         | table of contents, print button           |
| 404 page                                          | 289.6         | 319         |                                           |
| Animation features loaded after the page is ready | 52.1          | 57          |                                           |

`/careers` was 521.9 KB until its dropdowns (react-aria, about 100 KB), phone rules
and form checks (libphonenumber-js and zod, about 69 KB) were moved to load near the
form. To keep it that way, page code imports the dropdown from `ui/search-select`,
never `ui/search-select-control`, and the country list from `lib/phone-country`,
never `lib/phone`.

How to check:

```bash
pnpm build
pnpm next analyze --output --snapshot check
pnpm next analyze export --snapshot check > bundle.jsonl
```

`bundle.jsonl` lists every file per route; add up the compressed size of the
`/static/…js` files that are not in the route's `async` group. Or run
`pnpm next analyze` without arguments to explore it in the browser.

## Download weight per page (Lighthouse)

What Lighthouse actually sees transferred on the mobile profile, median of 3 runs.
Lighthouse's JavaScript number is higher than the table above for some pages because
it also counts code the browser fetches in the background for pages the visitor is
likely to open next (Next.js prefetches visible links).

| Page                          | JavaScript (KB) | Fonts (KB) | Images (KB) |
| ----------------------------- | --------------- | ---------- | ----------- |
| `/`                           | 390             | 296        | 30          |
| `/employer-of-record`         | 368             | 380        | 21          |
| `/talent-solutions`           | 353             | 296        | 23          |
| `/ai-automation`              | 371             | 296        | 2           |
| `/about`                      | 303             | 296        | 38          |
| `/careers` (added 2026-12-31) | 333             | 296        | 50          |
| `/insights`                   | 333             | 296        | 32          |
| `/contact`                    | 361             | 296        | 3           |
| `/privacy`                    | 303             | 296        | 2           |

`/employer-of-record` downloads one extra font file (83 KB) because the calculator
shows the peso sign (₱).

Budgets, checked automatically by Lighthouse CI as warnings (`lighthouserc.json`):

| Resource   | Largest measured | Budget                                                                                           |
| ---------- | ---------------- | ------------------------------------------------------------------------------------------------ |
| JavaScript | 390 KB           | 429 KB                                                                                           |
| Fonts      | 380 KB           | 418 KB                                                                                           |
| Images     | 38 KB            | 300 KB (one hero photo; photos are not meant to grow, but 42 KB would be too tight to be useful) |

## Rules that keep the budget

- Add a library only when it's needed, and check `pnpm next analyze` before and after.
- Interactive parts stay small client components; everything else renders on the server.
- Photos go through `next/image` with `sizes`; only the hero is preloaded.
- No new font files or font weights without checking the font total.
- No third-party scripts (chat widgets, trackers, embeds) without measuring them first.
- When importing a large library, import the functions you use, not everything:
  re-exporting all of zod from one shared file once added 98 KB to four pages.
