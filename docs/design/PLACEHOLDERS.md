# Placeholders to fill before launch

Anything in `[square brackets]` in the design. Keep each value in config (`src/config/*`), never in a component, so it can be filled in one place. The agent adds rows here as it finds more.

| Placeholder | Where it shows | Config key (suggested) | Owner | Status |
| --- | --- | --- | --- | --- |
| `[Registered entity name]` | Footer bottom bar | `siteConfig.legal.entityName` | Founders | Open |
| `SEC Reg. No. [—]` | Footer bottom bar | `siteConfig.legal.secRegNo` | Founders | Open |
| `[Office address, Philippines]` | Footer | `siteConfig.address` | Founders | Open |
| Holiday dates in seasonal message | Utility bar | `src/config/seasonal.ts` | Founders | Open |
| Three Insights articles (drafts) | Home → Insights | `content/insights/*.mdx` | Founders | Draft |
| Interim photo permissions | All photos | `public/images/interim/README.md` | Founders | Open |
| Calculator / fee verification | Prices everywhere | `src/config/pricing.ts` (`verified`) | Payroll | Pending |
| Setup fees, minimum term, notice period | EOR FAQ (answer excluded from JSON-LD) | `src/content/eor.ts` | Founders | Open |
| EOR legal wording | EOR copy, FAQ | n/a | Philippine counsel | Pending |
| Replacement terms and guarantee period | Talent FAQ (answer excluded from JSON-LD) | `src/content/talent.ts` | Founders | Open |
