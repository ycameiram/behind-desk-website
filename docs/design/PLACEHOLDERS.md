# Placeholders to fill before launch

Anything in `[square brackets]` in the design. Keep each value in config (`src/config/*`), never in a component, so it can be filled in one place. The agent adds rows here as it finds more.

| Placeholder | Where it shows | Config key (suggested) | Owner | Status |
| --- | --- | --- | --- | --- |
| `[Registered entity name]` | Footer bottom bar; About company details (hidden in production until filled) | `siteConfig.legal.entityName` | Founders | Removed 2026-12-12 (founder request; copy, row or FAQ deleted) |
| `SEC Reg. No. [—]` | Footer bottom bar; About company details (hidden in production until filled) | `siteConfig.legal.secRegNo` | Founders | Removed 2026-12-12 (founder request; copy, row or FAQ deleted) |
| `[Office address, Philippines]` | Footer; About company details; Organization JSON-LD `address` (all hidden/omitted in production until filled) | `siteConfig.address` | Founders | Removed 2026-12-12 (founder request; copy, row or FAQ deleted) |
| Holiday dates in seasonal message | Utility bar | `src/config/seasonal.ts` | Founders | Removed 2026-12-12 (founder request; copy, row or FAQ deleted) |
| Insights articles | Home → Insights | `content/insights/*.mdx` | Founders | All 7 published (2 on 2026-12-12, 5 on 2026-12-15). Lawyer and payroll review still open, see `content/insights/REVIEW.md` |
| Interim photo permissions | All photos | `public/images/interim/README.md` | Founders | Confirmed 2026-12-18 for the v2 photos (`v2-*.jpg`); others open |
| Calculator / fee verification | Nowhere: v2 shows no prices | `src/config/pricing.ts` (`verified`), kept but unused | Payroll | On hold |
| Setup fees, minimum term, notice period | EOR FAQ (answer excluded from JSON-LD) | `src/content/eor.ts` | Founders | Removed 2026-12-12 (founder request; copy, row or FAQ deleted) |
| EOR legal wording | EOR copy, FAQ | n/a | Philippine counsel | Pending |
| Replacement terms and guarantee period | Talent FAQ (answer excluded from JSON-LD) | `src/content/talent.ts` | Founders | Removed 2026-12-12 (founder request; copy, row or FAQ deleted) |
| `[Year]` (founded) | About facts strip; Organization JSON-LD `foundingDate` (hidden/omitted in production until filled) | `siteConfig.founded` | Founders | Removed 2026-12-12 (founder request; copy, row or FAQ deleted) |
| About story and founder profile | About. The story is the founder's text, with the approved portrait | `src/content/about.ts` | Founders | Done 2026-12-23 |
| `[Careers page to be built]` | About talent band (note not rendered; button → `/contact?topic=careers` meanwhile) | future `/careers` route | Founders | Done 2026-12-18: `/careers` (applications use the contact form for now) |
| Faith statement | About → Our Purpose, as supplied by the founder. The on/off switch is gone | `src/content/about.ts` | Founders | Done 2026-12-18 |
| Social profiles (`sameAs`) | Organization JSON-LD on every page (omitted while the list is empty). Add full URLs of official profiles only, e.g. the LinkedIn company page | `siteConfig.social` | Founders | Open |
| `[Security details to confirm.]` | AI & Automation FAQ "How do you keep our data safe?" (note stripped in production; answer excluded from JSON-LD) | `src/content/automation.ts` | Founders | Removed 2026-12-12 (founder request; copy, row or FAQ deleted) |
| `[Pricing ranges to confirm.]` | AI & Automation FAQ "How is pricing set?" (note stripped in production; answer excluded from JSON-LD) | `src/content/automation.ts` | Founders | Removed 2026-12-12 (founder request; copy, row or FAQ deleted) |
| Automation platform names | AI & Automation → Tools we can work with | `src/config/site.ts` (`automationPlatforms`) | Founders | To confirm |
| `[Newsletter provider]` (and the board's "[Newsletter tool to confirm.]") | Insights newsletter card and article strip (not rendered while `enabled: false`) | `siteConfig.newsletter` (`enabled`, `provider`, `endpoint`) | Founders | Removed 2026-12-12 (founder request; copy, row or FAQ deleted) |
| `[one business day]` (reply time) | Contact hero lead, "What happens next" step 2, success message, FAQ "How quickly will you reply?" (each sentence, step or item is dropped in production until filled; the meta description drops its reply clause) | `siteConfig.contact.replyTime` | Founders | Removed 2026-12-12 (founder request; copy, row or FAQ deleted) |
| `[hours]` | Contact "Good to know" hours row (row dropped in production until filled; no `hoursAvailable` in the ContactPage JSON-LD) | `siteConfig.contact.hours` | Founders | Removed 2026-12-12 (founder request; copy, row or FAQ deleted) |
| `[City]` | Contact "Good to know" location row ("[City], " dropped in production until filled) | `siteConfig.contact.city` | Founders | Removed 2026-12-12 (founder request; copy, row or FAQ deleted) |
| GoHighLevel webhook URL | Contact form delivery (production shows the error banner until set) | `GHL_WEBHOOK_URL` env var (server only, see `docs/design/contact/GHL.md`) | Founders | Open |
| Auto-reply copy to the sender | Nowhere: the v2 success screen does not mention a copy | n/a | Founders | Off |
| Legal "At a glance" summaries | Privacy, Terms and Security pages, above the legal text (not rendered while off) | `siteConfig.legal.showSummaries` | Founders + lawyer | Off |
| Legal text review | Privacy, Terms, Security: verbatim from the old site, including the "should be reviewed by qualified legal counsel" notes and the personal email in Privacy section 10 (`docs/seo-performance/PRIVACY-GAPS.md`) | `src/content/legal.ts` | Founders + lawyer | Open |
