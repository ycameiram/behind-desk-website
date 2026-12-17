# Website v2: approved design

Approved 2026-12-17. This folder replaces the v1 specs and boards for the home,
About, Talent Solutions, AI & Automation, Employer of Record, Careers and
Contact pages, the header and the footer. Insights and the legal pages keep
their v1 layout with the v2 type scale, width and colours.

## Order of authority

1. `reference/V2*.dc.html`: the approved boards (copy, sizes, colours)
2. `PROGRESS.md`: decisions made while building, and open questions
3. `CLAUDE.md`: coding rules

## The idea

One gold line is the desk. What your customer sees sits above it; the team and
systems behind it sit below, on navy. The line runs through every page opening
and travels with the visitor from page to page.

## Motion

Motion answers the visitor. Nothing fades in just because it was scrolled to.

| Where | What moves | Code |
| --- | --- | --- |
| Between pages | The old page holds still, the new one arrives on top (about half a second). The gold line slides to its new place. The header never moves | `components/motion/page-transition.tsx`, `desk-line.tsx`, end of `globals.css` |
| Article card to article | The photo grows into the article's photo, and back from the breadcrumb | `lib/insights/transition.ts` |
| Desk demo | Each press lights one step, sends one message, and a light runs between them (wide screens) | `sections/shared/desk/` |
| Seven selection stages, talent fields, business types | The highlight slides; the panel changes from the side you moved to | `components/motion/transition-panel.tsx` |
| Numbered steps | The rule above each step draws in once | `components/motion/draw-rule.tsx` |

With "reduce motion" switched on, everything changes instantly. Animate
`transform` and `opacity` only, with presets from `lib/motion.ts`.

New pages must wrap their content in `<PageTransition>` inside `page.tsx`, never
in a layout.

## Unique ids

The router keeps recently visited pages in the DOM, hidden. An `id` used on two
pages then exists twice, which breaks jump links and labels. Give shared
sections a page-specific `id` (see `ClosingBand`, `FaqSection`,
`SelectionSection`).

## Open-source parts

| Project | Licence | How it is used |
| --- | --- | --- |
| Motion | MIT | Package. All in-page animation |
| Radix UI | MIT | Package. Accordion, mobile menu |
| Motion Primitives | MIT | `TransitionPanel`, copied and adapted |
| Magic UI | MIT | `AnimatedBeam`, copied and adapted |

Licence texts: `THIRD_PARTY_NOTICES.md`.
