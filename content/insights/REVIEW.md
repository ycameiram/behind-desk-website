# Insights: review checklist before publishing

All nine articles are published (see the decisions below). The unticked items are still open: work through them and correct the live articles if anything is wrong. Facts were checked against the sources listed in each file's frontmatter on 11 December 2026. Laws and advisories change, so re-check anything dated before you publish.

`legal` = needs a lawyer's review before `draft: false`.

## Published on 2026-12-15 (founder decision)

The remaining five articles were approved for publishing on 2026-12-15. That includes the two marked `legal` (`13th-month-pay-philippines.mdx`, `eor-outsourcing-or-contractor.mdx`), published without the lawyer's review below: the gate was overridden, not completed. `reviewedBy` stays empty until a lawyer has read them.

Re-checked that day against the sources that could be opened:

- **13th-month pay:** Labor Advisory No. 21, the 24 December deadline, coverage, the formula, what basic salary excludes and the ₱90,000 ceiling match. No law raising the ceiling was found; bills are pending.
- **First 90 days:** holiday pay (200% / 130%), night shift differential (10%) and Proclamation No. 1427 match. Corrected: Vancouver is 15 hours behind Philippine time all year, because British Columbia stopped changing its clocks in March 2026.
- **AI with a human in the loop:** the Australian rule matches a law firm's summary. The Philippine advisory itself could not be opened, so "human intervention is required" was softened to "it calls for meaningful human intervention", in line with a secondary summary.
- **EOR, outsourcing or contractor:** the case reference matches published summaries; the decisions themselves could not be opened.

## Published on 2026-12-12 (founder decision)

The founder approved publishing two articles on 2026-12-12.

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

Corrected on 2026-12-31: it said "Our EOR fee is published on our website", which isn't true. It now says "We confirm our EOR fee in writing", as the Employer of Record page does. If the founders decide to show the fee, change it back.

- [ ] Founders confirm that "salary and employment costs are billed at cost" is right
- [ ] Founders approve the story, which is taken from the About page
- [ ] Decide whether to add the founding year once `siteConfig.founded` is set
- [ ] Decide whether to mention the faith statement (currently left out)

## five-workflows-to-automate-first.mdx (`none`)

- [ ] Check the examples match the tools and services you offer

## zapier-make-or-n8n.mdx (`general`, published 2027-01-01)

Facts checked on 31 December 2026 against the pages in its `sources`. Make's pricing page blocks automated visits, so Make's facts come from its help centre. That n8n is the only one you can host yourself comes from n8n's own comparison pages.

- [x] Approved to publish on 2027-01-01, as reported by the site owner in the work session. The reviewer's name was not given, so `reviewedBy` stays empty
- [x] We work with all three tools (same approval)
- [ ] Founders say whether we have a partner or affiliate deal with any of them. If so, the guide must say it
- [ ] Re-check the counting rules and the "checked on" date each year

## job-board-or-managed-hiring.mdx (`legal`, published 2027-01-01)

Facts about OnlineJobs.ph were read on its own pages on 31 December 2026, including the answers that open when you choose a question. The hours in "Count your own hours" are our own example, not a measurement.

- [x] Approved to publish on 2027-01-01, as reported by the site owner in the work session. The reviewer's name was not given, so `reviewedBy` stays empty
- [ ] Founders check we can answer the six questions under "If you use a provider" ourselves, above all who employs the person and how much of the fee reaches them. Readers will ask us
- [x] "The question both routes leave you with": the site owner approved publishing when told it needed a lawyer's check. No lawyer's name or written confirmation was given; add the name to `reviewedBy` once we have it
- [ ] Re-check OnlineJobs.ph's prices, limits and terms on the day it is published, and update "read on 31 December 2026"

## working-well-with-a-filipino-professional.mdx (`general`)

- [ ] Confirm holiday pay rules (200% / 130%) and night shift differential (10%, 10:00 pm–6:00 am) with payroll
- [ ] Update the holiday proclamation reference each year
- [ ] Re-check time differences if any country changes its daylight saving rules
