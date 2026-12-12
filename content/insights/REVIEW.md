# Insights: review checklist before publishing

All seven articles are drafts written for the BehindDesk team to review. Facts were checked against the sources listed in each file's frontmatter on 11 December 2026. Laws and advisories change, so re-check anything dated before you publish.

`legal` = needs a lawyer's review before `draft: false`.

## Published on 2026-12-12 (founder decision)

The founder approved publishing two articles on 2026-12-12; every other article stays `draft: true`.

- `pascua-v-doessel-offshore-contractors.mdx`: the body was replaced with the case study from the old site (`legacy/index.html`, `#case-study`), in the old site's wording, restructured into MDX only. Its sources are now the two decisions the old site linked ([2025] FWCFB 43 and [2025] FWC 1833). The founder approved publishing it without the lawyer review below, overriding the `legal` gate, because the same text was already published on the old site. `reviewedBy` stays empty. The open items in its section below apply to the earlier draft summary, which is no longer in the file.
- `introducing-behinddesk-global.mdx`: published with the body unchanged. It contained no old tagline and no `[…]` placeholder notes.
- `featured: true` moved from `eor-outsourcing-or-contractor.mdx` (a draft) to the case study.

## For every article

- [ ] A founder has read and approved the text
- [ ] `date` is set to the real publication date
- [ ] The photo has written permission (photographer and every person in it), or has been replaced
- [ ] `reviewedBy` is filled in where `disclaimer: "legal"`

## eor-outsourcing-or-contractor.mdx (`legal`)

- [ ] Wording matches your EOR service agreement and the EOR page
- [ ] Philippine counsel confirms the description of contractors and misclassification risk

## pascua-v-doessel-offshore-contractors.mdx (`legal`, published 2026-12-12 by founder decision, featured)

- [ ] A lawyer checks the case summary against the three decisions: [2024] FWC 2669, [2025] FWCFB 43, [2025] FWC 1833
- [ ] Confirm the merits decision date (27 June 2025) and compensation (A$10,800) against the decision itself. Our automated check could not open the FWC PDF; the figures come from L&E Global and Payoneer summaries
- [ ] Confirm the section 15AA commencement date (26 August 2024)

## 13th-month-pay-philippines.mdx (`legal`)

- [ ] Payroll provider or counsel checks coverage, exclusions from basic salary and the worked examples
- [ ] Confirm the current DOLE advisory (Labor Advisory No. 21, Series of 2026) and the compliance report date for this year
- [ ] Confirm the ₱90,000 tax-exempt ceiling is still current (bills to raise it were pending as of December 2026)
- [ ] Update the "For 2026" sentence each year, or remove it

## ai-assistants-human-in-the-loop.mdx (`general`)

- [ ] Confirm the NPC Advisory No. 2024-04 summary
- [ ] Confirm the Australian Privacy Act ADM obligation (APP 1.7–1.9, from 10 December 2026)
- [ ] Make sure the "four patterns" match how you actually build workflows

## introducing-behinddesk-global.mdx (`none`, published 2026-12-12)

- [ ] Founders approve the story, which is taken from the About page
- [ ] Decide whether to add the founding year once `siteConfig.founded` is set
- [ ] Decide whether to mention the faith statement (currently left out)

## five-workflows-to-automate-first.mdx (`none`)

- [ ] Check the examples match the tools and services you offer

## working-well-with-a-filipino-professional.mdx (`general`)

- [ ] Confirm holiday pay rules (200% / 130%) and night shift differential (10%, 10:00 pm–6:00 am) with payroll
- [ ] Update the holiday proclamation reference each year
- [ ] Re-check time differences if any country changes its daylight saving rules
