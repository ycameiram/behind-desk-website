# Homepage build progress

Update this file at the end of every phase. Newest entries at the top of each list.

## Status

| Phase | Scope | Status | PR |
| --- | --- | --- | --- |
| 0 | Foundation (images, tokens, primitives, logo) | Done | [#3](https://github.com/ycameiram/behind-desk-website/pull/3) |
| 1 | Header + utility bar, Footer | Not started | |
| 2 | Hero, Trust bar | Not started | |
| 3 | At a glance, Services | Not started | |
| 4 | Expertise, Why | Not started | |
| 5 | Roadmap | Not started | |
| 6 | Pricing teaser, Insights | Not started | |
| 7 | FAQ, Final CTA | Not started | |
| 8 | Mobile, a11y, performance, QA | Not started | |

### Phase 0 notes

- All 11 photos from ASSETS.md processed into `public/images/interim/` via `scripts/prepare-images.mjs` (sharp: EXIF auto-rotate, metadata stripped, long edge ≤2400, JPEG q80 progressive). All outputs 106–216 KB. The zip's photos have a 2048px long edge, already under the 2400 cap, so nothing was resized down; the cap applies when the official full-resolution shoot is processed.
- Logo: `behinddesk-logo.svg` background rect removed (artwork untouched); `behinddesk-logo-light.svg` created for navy backgrounds. `siteConfig.logoLight` added.
- All SPEC supporting tokens added to `@theme` in `globals.css`; shown on `/styleguide` with the shared primitives (Eyebrow, SectionHeader, IconBadge, button variants, card-lift, shadows, radii).
- All 26 lucide icon names in ASSETS.md exist in installed lucide-react 1.89.0; none renamed.
- Placeholders added to `siteConfig.legal` / `siteConfig.address` as bracketed values.

## Decisions

<!-- Choices made where the spec allowed options, with a one-line reason. -->

- **Phase 0:** Light logo's inner desk shape filled with navy `#0B1F33` (ASSETS.md offered "transparent/navy"): navy keeps the desk masking the gold stroke behind it, as in the original artwork; transparent would reveal that stroke.
- **Phase 0:** Radius token names `--radius-panel/tile/card-sm/card` for 10/12/14/16px (SPEC says names are suggestions).
- **Phase 0:** Button sizes use fixed heights (44/46/53px) derived from the reference paddings (13/22 · 14/24 · 17/26), so bordered and filled buttons align on one row.
- **Phase 0:** SectionHeader intro defaults to 17px (the reference uses 17px in At-a-glance, 16px in Services); `introClassName` lets a slice set 16px where the reference does.
- **Phase 0:** Kept utility button variants `ghost`/`link`/`destructive` alongside the four SPEC variants (`primary`, `secondary`, `gold`, `onNavyOutline`); the sheet close button and mobile menu use `ghost`.
- **Phase 0:** `docs/design/` added to `.prettierignore` so formatting can never rewrite the locked reference files.

## Differences from the reference

<!-- Anything that does not match the design at 1440 / 1024 / 768 / 390px, and why. -->

- **Focus ring colour on light backgrounds:** the reference uses gold `#C6A15B` everywhere (2.4:1 on white, below WCAG 1.4.11's 3:1 for focus indicators). The scaffold keeps `gold-text #8B6A2B` on light surfaces and gold inside navy surfaces. Ring size/offset (2px, 3px) match the reference.

## Questions for the founders

<!-- Copy that reads wrong, missing content, unclear behaviour. Never guess: ask here. -->

- The gold button has no hover change in the reference (its hover sets the same gold background it already has). We left it without a hover effect rather than inventing one; confirm that is intended.

## Placeholders found

<!-- Also add them to docs/design/PLACEHOLDERS.md. -->

- None beyond those already in PLACEHOLDERS.md. `[Registered entity name]`, `SEC Reg. No. [—]` and `[Office address, Philippines]` now live in `siteConfig.legal` / `siteConfig.address` as bracketed values.
