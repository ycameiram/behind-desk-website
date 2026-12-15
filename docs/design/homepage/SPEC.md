# Homepage build spec (LOCKED DESIGN)

Source of truth, in this order:

1. This file (copy, structure, behaviour, acceptance checks)
2. `docs/design/reference/Main.dc.html` (desktop homepage: exact spacing, sizes, colours)
3. `docs/design/reference/Nav.dc.html`, `Footer.dc.html`, `Roadmap.dc.html` (shared components)
4. `docs/design/reference/Mobile.dc.html` (mobile layout and order)
5. `docs/design/reference/Typography.dc.html` (type scale)

**Rules**

- Copy text **verbatim**. Do not rewrite, add, shorten or "improve" copy. If something reads wrong, list it in `PROGRESS.md` under "Questions" and keep the original.
- Do **not** invent sections, stats, testimonials, client logos, badges, certifications, timelines or claims. If a slot has no approved content, leave it out and log it.
- Prices and fees come **only** from `src/config/pricing.ts`. Contact details and links come **only** from `src/config/site.ts`. Never hard-code US$190, US$300, the email or the Calendly URL in components.
- Text in `[square brackets]` is a placeholder the founders must fill. Put it in config, not in components, and list it in `docs/design/PLACEHOLDERS.md`.
- Build **one phase at a time** (see bottom). Stop after each phase.

---

## Design tokens to add (Phase 0)

The scaffold has the core palette in `src/app/globals.css`. Add these supporting tokens from the design (names are suggestions; keep them in `@theme`):

| Token | Value | Used for |
| --- | --- | --- |
| `--color-gold-tint` | `#F4EEE2` | Icon tiles on light backgrounds |
| `--color-gold-line` | `#E2D6BC` | Borders of icon circles |
| `--color-line-soft` | `#ECE9E2` | Inner dividers inside cards |
| `--color-line-warm` | `#E2DED4` | Dividers on `paper` sections (FAQ, Why) |
| `--color-chip` | `#F4F1EA` | Role chips |
| `--color-navy-raised` | `#12284A` | Raised elements on navy |
| `--color-navy-panel` | `#0E2240` | Segmented control background |
| `--color-navy-line` | `#22385A` | Dividers / inactive track on navy |
| `--color-navy-border` | `#1E3354` | Borders on navy |
| `--color-navy-border-strong` | `#3A4E6E` | Outline buttons / inactive rings on navy |
| `--color-on-navy-body` | `#CDD4E1` | Body text on navy |
| `--color-on-navy-muted` | `#B9C2D3` | Secondary text on navy |
| `--color-on-navy-dim` | `#8D98AE` | Fine print on navy |
| `--color-cream` | `#E9DDC4` | Seasonal message text |
| radius | 10, 12, 14, 16px | small panels / icon tiles / small cards / cards |
| `--shadow-card-hover` | `0 18px 40px rgb(11 31 58 / .10)` | Card hover |
| `--shadow-float` | `0 24px 50px rgb(7 20 39 / .16)` | Floating hero price card |

Section rhythm: desktop vertical padding 104–112px, mobile 64–72px. Content width uses the existing `container-site` utility (1240px).

Shared UI patterns (build once in Phase 0, reuse everywhere):

- **Eyebrow**: existing `eyebrow` utility, colour `gold-text` on light, `gold` on navy. Hero eyebrow has a 28×1px gold rule before it.
- **SectionHeader**: eyebrow + H2, optional right-aligned intro paragraph (max ~400px) that wraps below on mobile.
- **Buttons**: radius 8px, 15–16px Inter 600.
  - `primary`: navy bg, white text; hover gold bg + navy-deep text.
  - `secondary`: 1.5px navy border, navy text; hover navy bg + white text.
  - `gold` (on navy only): gold bg, navy-deep text, 700 weight.
  - `onNavyOutline`: 1.5px `navy-border-strong` border, white text.
- **IconBadge**: square or circle tile with a lucide icon (stroke-width 1.6). Variants used: 44px circle white + `gold-line` border + navy icon; 44px rounded-10 `gold-tint` + navy icon; 48px rounded-12 navy + gold icon.
- **Card lift**: on hover translateY(-3px), `shadow-card-hover`, border becomes gold. Disabled under `prefers-reduced-motion`.
- Icons: lucide-react, see `docs/design/ASSETS.md` for the name map. All decorative icons `aria-hidden`.

---

## Slice G1 — Utility bar + Header (shared)

Reference: `Nav.dc.html`.

**Utility bar** (navy-deep, 13px, not sticky)
- Left: if a seasonal message is active (existing `getActiveSeasonalMessage`), show `✦` (gold) + message in `cream`. Otherwise show: `Philippine Employer of Record, specialist talent and automation for international businesses`
- Right: email link (white) `hello@behinddeskglobal.com` + `Serving AU · US · CA · UK` (`on-navy-dim`), built from `siteConfig.servedCountries`.
- This **replaces** the separate `SeasonalBanner` strip (keep the config + Asia/Manila logic and the `connection()` approach).
- Mobile: hide the right-hand group below `md`; keep the message.

**Main header** (white, 1px `line` bottom border, sticky)
- Logo mark 46px tall + wordmark `BehindDesk Global` (Source Serif 23px, 600, navy, -0.01em) + tagline below `EMPLOY · EMPOWER · AUTOMATE` (Inter 10px, 600, 0.24em, `gold-text`).
- Nav (lg+): `Employer of Record`, `Talent Solutions`, `AI & Automation`, `About`, `Insights`, `Contact`. 15px/500, `body` colour; active page = navy text + 2px gold bottom border; `aria-current="page"`.
- CTA: `Book a discovery call →` (primary button, arrow in gold) → `siteConfig.calendlyUrl`, opens in the same tab.
- Mobile/tablet: existing Sheet menu, same items + CTA text `Book a discovery call`. Header on mobile = logo mark 34px + wordmark 19px (no tagline) + 44px round menu button.
- Mobile only (<768px): a fixed bottom bar `Book a discovery call` (gold bg, navy-deep text, 700, radius 10, 12px from the edges, 16px from the bottom, shadow) as in `Mobile.dc.html`. Add bottom padding to the page so it never covers the footer text; hide it while the mobile menu is open.

## Slice G2 — Footer (shared)

Reference: `Footer.dc.html`. navy-deep, 72px top padding.
- Col 1: light logo + `BehindDesk Global` (serif 23/600 white); text `Philippine Employer of Record, specialist talent and business automation for international businesses.`; italic serif line in `cream`: `Your Business in the Spotlight. Our Team Behind It.` (brand tagline from `src/content/shared/brand.ts`; changed on founder request on 2026-12-12)
- `SERVICES`: Employer of Record, Talent Solutions, AI & Automation, EOR cost calculator (→ `/employer-of-record#calculator`)
- `COMPANY`: About us, How it works (→ `/#how`), Insights, Contact
- `GET IN TOUCH`: email, Book a discovery call (Calendly), `[Office address, Philippines]`
- Bottom bar: `© {year} BehindDesk Global · [Registered entity name] · SEC Reg. No. [—]` and links Privacy · Security · Terms of use.

---

## Slice H1 — Hero

Reference: `Main.dc.html` → `<!-- HERO -->`. White background. Desktop: two columns (text ~55%, image ~45%), gap 56px, padding 72/80px.

- Eyebrow (with gold rule): `PHILIPPINE EOR · SPECIALIST TALENT · AUTOMATION`
- H1: `The people and systems behind growing businesses.`
- Lead (19px, max 580px): `We help international businesses employ Filipino professionals, build dedicated remote teams, and automate the work that slows them down, with clear pricing and responsibilities from day one.`
- Buttons: primary `Book a discovery call` (Calendly) · secondary `Explore Employer of Record` (`/employer-of-record`)
- Service quick links: 3-column bordered box (radius 12, 1px `line`, inner dividers): each = navy icon 24px, label (15/700 navy), sub-label (13px muted):
  - Building2 · `Employ` · `Philippine EOR →` → `/employer-of-record`
  - Users · `Empower` · `Specialist talent →` → `/talent-solutions`
  - Zap · `Automate` · `AI & systems →` → `/ai-automation`
- Image: `home-hero.jpg`, height 600px, `object-position: 50% 30%`, radius `16px 160px 16px 16px`. `priority` loading. Alt: `Four professionals collaborating around laptops`.
- Floating tagline card overlapping the image's bottom-left (−32px), navy, radius 14, `shadow-float`, desktop only: the brand tagline alone in serif 22px, "Your Business in the Spotlight." white and "Our Team Behind It." italic `gold` (from `src/content/shared/brand.ts`, shared with the footer; wording changed on founder request on 2026-12-12, card max width 380px so the first line fits). Changed on request on 2026-12-11; it replaces the earlier `EOR FROM US$190 / employee / month` price card, which `reference/Main.dc.html` still shows.
- Mobile (<768px): follow `Mobile.dc.html` hero: image first (`home-hero-mobile.jpg`, 300px tall, radius `4px 80px 4px 4px`), then eyebrow, H1, lead, full-width primary button, then two secondary buttons side by side (`Explore EOR`, `Talent solutions`). The floating price card and the 3-column quick-link box are hidden on mobile (they are not in the mobile design). Use art direction (`<picture>` / `getImageProps`) so mobile downloads only the portrait image.

> **Mobile rule for every slice:** where `Mobile.dc.html` shows a section, match it. Where it does not (trust bar, at a glance, why, pricing teaser, insights, FAQ), stack the desktop layout into one column in the same order, with 20px side padding, 64–72px section padding, H2 at 32px, and grids collapsing to one column (two columns for the trust bar and expertise from 480px).

## Slice H2 — Trust bar

`paper` band with 1px `line-soft` top/bottom borders, 34px padding. 4 items (grid auto-fit min 250px). Each: 44px white circle with `gold-line` border + navy icon 20px, title 15/700 navy, text 14 muted.

| Icon | Title | Text |
| --- | --- | --- |
| ReceiptText | Published pricing | Every cost line shown before you sign. |
| FileText | Responsibilities in writing | Who does what, agreed up front. |
| MapPin | Philippine-based team | Local knowledge of employment and talent. |
| Lock | Confidentiality built in | Data handling covered in every agreement. |

`aria-label="Our commitments"` on the section.

## Slice H3 — At a glance

White, padding 112/96. SectionHeader: eyebrow `BEHINDDESK AT A GLANCE`, H2 `One partner for people, employment and systems.`, intro `An international EOR, outsourcing and technology partner with its team and delivery in the Philippines.`

Grid (3 columns ≥1024px, min 320px):
- **Navy card** first, spans 2 rows: eyebrow `WHAT WE DO` (gold), then three link rows separated by `navy-line`, each: serif 34px/500 title + 14px `on-navy-muted` subtitle + gold `→`:
  - `Employ` / `Philippine Employer of Record` → `/employer-of-record`
  - `Empower` / `Outsourcing & specialist talent` → `/talent-solutions`
  - `Automate` / `AI, automation & business systems` → `/ai-automation`
- Four white cards (radius 14, 1px `line`, padding 30): 44px `gold-tint` tile + navy icon, eyebrow label (`gold-text`), 17px text:
  - Building2 · `WHO WE ARE` · `A Philippines-based partner that employs, sources and supports Filipino professionals, and builds the systems they work in.`
  - Users · `WHO WE SERVE` · `Businesses that want to employ a Filipino professional, add specialist capacity, or fix slow manual processes.`
  - Briefcase · `HOW YOU CAN ENGAGE` · `EOR employment, project-based work, part-time or full-time dedicated professionals, teams, and automation projects.`
  - MapPin · `WHERE WE SUPPORT CLIENTS` · `Businesses in Australia, the United States, Canada and the United Kingdom, with our team in the Philippines.` (country names from `siteConfig.servedCountries`)
- Full-width `paper` strip (radius 14): eyebrow `WHAT HAPPENS NEXT` + `Discover → Define → Recommend → Agree → Select or plan → Set up → Launch → Ongoing support` (arrows gold) + right link `See the roadmap ↓` → `#how`.

## Slice H4 — Services (three capabilities)

`paper` section. SectionHeader: eyebrow `WHAT WE DO`, H2 `Three capabilities. Three distinct service models.`, intro `Each has its own agreement, responsibilities and pricing, so you always know which arrangement you are in.`

3 cards (min 340px), radius 16, image 250px on top, body padding 30, card lift on hover. Body: icon + eyebrow, H3 (serif 30), text 16, a key-fact row above a top divider, full-width button at the bottom (`margin-top:auto` so buttons align).

| Card | Image / position | Eyebrow | H3 | Text | Fact row (label · value) | Button |
| --- | --- | --- | --- | --- | --- | --- |
| White | `service-employ.jpg` 50% 18% | Building2 `01 · EMPLOY` | Employer of Record | We employ your Filipino professional and handle contracts, payroll, statutory contributions and records. You direct the work. | `Management fee` · `US$190 /mo` (from config) | secondary `Explore Employer of Record →` |
| White | `service-empower.jpg` 50% 25% | Users `02 · EMPOWER` | Outsourcing & specialist talent | Screened professionals across eight business functions, on a project, part-time, full-time or team basis. | `Engagement` · `Project · 10–30 hrs · Full-time` | secondary `Explore talent solutions →` |
| **Navy** (`id="automate"`) | `service-automate.jpg` 50% 35% | Zap (gold) `03 · AUTOMATE` | AI, automation & business systems | CRM setup, workflow automation, AI assistants, integrations and reporting, built around how you actually work. | `Tools` · `GoHighLevel · n8n · Make · Zapier` | white button, navy text `Explore AI & automation →` → `/ai-automation` |

## Slice H5 — Expertise

White. Header row: eyebrow `OUR EXPERTISE`, H2 `Specialists across eight business functions.`, right-aligned secondary button `Browse all roles →` → `/talent-solutions`.

Grid of 8 link cards (min 270px → 4 columns desktop), each → `/talent-solutions`: 48px navy tile with gold icon, title 17/700 navy, roles 14 muted, card lift.

| Icon | Title | Roles |
| --- | --- | --- |
| Code | Software Engineering & IT | Full-stack, front-end and mobile developers, QA, UI/UX, DevOps, IT support |
| Zap | AI, Automation & Technology | Automation specialists, CRM admins, GoHighLevel, n8n, chatbots, integrations |
| HeartPulse | Healthcare Administration | Medical VAs, billing support, reception, scheduling, insurance verification |
| ChartLine | Financial Planning & Accounting | Planning assistants, paraplanning support, XPLAN admin, bookkeeping |
| PenLine | Digital & Creative | Graphic design, video editing, social media, content, SEO, email marketing |
| Target | Sales & Business Development | SDRs and BDRs, lead generation, appointment setting, sales operations |
| GraduationCap | Education & ESL | Online English tutors, ESL teachers, classroom assistants, curriculum support |
| Briefcase | Business Operations & Admin | Executive assistants, project coordinators, customer experience, HR support |

Note below (14px muted): `Healthcare and financial roles are non-clinical and administrative; they do not provide regulated advice.`

## Slice H6 — Why BehindDesk

`paper`. Two columns: image `why.jpg` (fills column height, min 560px, radius 16) | content. Eyebrow `WHY BEHINDDESK`, H2 `Small enough to know you. Structured enough to trust.` Then 5 rows separated by `line-warm`: 44px white circle (gold-line border, navy icon) + title 17/700 + text 15.

| Icon | Title | Text |
| --- | --- | --- |
| MapPin | A Philippine focus | We know the Philippine employment landscape because it is the one we work in. |
| Search | Carefully selected talent | Skills testing, interviews and reference checks before anyone reaches your shortlist. |
| ReceiptText | Transparent arrangements | Published fees, every cost line shown, and responsibilities written down. |
| ClipboardList | Process discipline | Documented onboarding, clear communication and regular check-ins. |
| Zap | People and technology together | Dedicated professionals and automation from one accountable partner. |

## Slice H7 — Roadmap (signature component, reusable)

Reference: `Roadmap.dc.html` (copy ALL step data verbatim from its script: 8 EOR steps, 7 Talent steps, 8 Automation steps, each with title, phase, description, "you" list, "we" list, outcome). Put data in `src/content/roadmap.ts`, typed.

> **Changed on founder request (2026-12-12):** every pathway now has **5 steps**. EOR uses the founder's titles and descriptions verbatim (`Confirm your requirements`, `Finalize your agreement`, `Prepare employment documents`, `Set up employment`, `Welcome your new team member`); Talent and Automation are condensed from their existing steps. The stepper now shows each step's description under its title, done steps show a check, the active step has a soft gold halo and a sliding gold marker, and the track draws in on scroll (progress line animates `scaleX`). Mobile replaces the generic 8-step stepper with the pathway's own steps as a vertical timeline that opens the who-does-what card in place; the tabs are one responsive tablist. The EOR page uses eyebrow `THE EOR ONBOARDING JOURNEY`, H2 `From hiring decision to day one.` and intro `Bring your chosen Filipino professional onboard through a clear, coordinated employment process.` The detail panel and its content are unchanged.

Component `<Roadmap path="eor" | "talent" | "auto" showTabs heading intro />`. Homepage: `path="eor"`, tabs shown, wrapper `id="how"`. Defaults: heading `From first call to ongoing support.`, intro `Choose a service to see exactly what happens at each step, who does what, and what you get.`

Layout (navy-deep section, padding 104):
1. Header row: eyebrow `HOW IT WORKS` (gold), H2 (white, serif 48), intro (`on-navy-muted`). Right: segmented control (bg `navy-panel`, 1px `navy-border`, radius 12, padding 5): tabs `Employer of Record` (Building2), `Outsourcing & talent` (Users), `AI & automation` (Zap). Active tab: gold bg, navy-deep text, navy icon. Inactive: transparent, `#D8DEE8` text, gold icon.
2. Phase row: grid with one column per step; three phase labels span their steps (`GETTING STARTED`, `AGREEMENT & SET-UP`, `WORKING TOGETHER`), 2px top border; active phase gold, others `navy-line` / `on-navy-dim`.
3. Stepper: a button per step (52px circle with serif number + title 14/600 below, max 130px). Track line (2px `navy-line`) from first to last circle centre, gold fill up to the active step. States: active = gold fill, navy-deep number, 6px gold halo (18% opacity); done = navy fill, gold number, gold ring; upcoming = navy-deep fill, `on-navy-muted` number, `navy-border-strong` ring.
4. Detail panel (white, radius 14, padding 40), three columns: (a) `STEP n OF N · PHASE` (gold-text eyebrow), H3 title (serif 34), description 17, buttons `← Back` (outline, disabled at first) and `Next step →` (primary, disabled at last); (b) `WHAT YOU DO` (Users icon) checklist; (c) `WHAT WE DO` (ShieldCheck icon) checklist + `OUTCOME` box (`paper`, radius 10).
5. Footer line: white link `Start with step 1: book a discovery call →` (Calendly). The earlier note `Timelines depend on the role and scope; …` was removed on founder request on 2026-12-12.

Behaviour & a11y:
- Client component; everything else on the page stays a Server Component.
- Switching tab resets to step 1. Tabs: `role="tablist"`/`tab`, arrow-key navigation (use the scaffold's Radix Tabs if it fits the visual; otherwise implement the ARIA pattern).
- Step buttons: `aria-current="step"` on the active one, `aria-label="Step n: title"`. The detail panel is `aria-live="polite"`.
- Works without animation; transitions ≤200ms and off under reduced motion.
- **Mobile (<768px)**: vertical stepper (numbered circles with a connecting vertical line, title + one-line description each) followed by the pathway switcher and detail panel stacked. See `Mobile.dc.html` "HOW IT WORKS".
- Unit test the data (`src/content/roadmap.ts`): phases are contiguous, step counts 8/7/8.

## Slice H8 — Pricing & responsibilities teaser

White. Eyebrow `PRICING & RESPONSIBILITIES`, H2 `No surprises: what it costs, and who does what.`

Two cards side by side (wrap on mobile):
- **Left (white, 1px `line`, radius 16, padding 36)**: ReceiptText + eyebrow `EMPLOYER OF RECORD PRICING`; `US$190` (serif 60/600, from config) + `per employee, per month`; 2-col check list: Employment contract · Payroll coordination · Statutory contributions · 13th-month administration; note `Salary, contributions, benefits and equipment are billed at cost. Optional recruitment: US$300 one-off.` (US$300 from config); full-width primary button `Estimate your full monthly cost →` → `/employer-of-record#calculator`.
- **Right (navy, radius 16, padding 36)**: FileText (gold) + eyebrow `WHO DOES WHAT UNDER EOR`; two columns with headed lists — `BehindDesk`: Employment contract, Onboarding admin, Payroll & contributions, 13th-month pay, Records & agreed HR admin. `Your business`: Daily direction, Priorities, Systems & tools, Supervision, Performance. Link `See the full responsibilities table →` → `/employer-of-record#responsibilities`.

## Slice H9 — Insights preview

`paper`. Eyebrow `THE BEHINDDESK JOURNAL`, H2 `Useful reading before you hire.`, right link `All insights →` → `/insights`.

3 cards (min 320px): image 200px, tag eyebrow, serif 24 title, excerpt, `Read article →`. Data comes from `content/insights/*.mdx` (latest 3). Note below: `Approved client stories will be added here once published with client permission.`

The three articles in the design are **not written yet**. Add an optional `draft: boolean` to the frontmatter schema. Drafts render in development only and are excluded from production pages, `generateStaticParams` and the sitemap. Create three draft stubs (body = `TODO: article to be written by the BehindDesk team.`):

| Slug | Tag | Title | Excerpt | Image |
| --- | --- | --- | --- | --- |
| `eor-outsourcing-or-contractor` | EOR EDUCATION | EOR, outsourcing or contractor? Choosing the right model | How the three arrangements differ, and the questions to ask before you choose. | `/images/interim/insight-eor-models.jpg` |
| `pascua-v-doessel-offshore-contractors` | CASE LAW | What Pascua v Doessel Group means for offshore contractors | A Philippine-based contractor was found to be an employee. What the decision covers, in plain terms. | `/images/interim/insight-case-law.jpg` |
| `five-workflows-to-automate-first` | AUTOMATION | Five workflows a small team can automate first | Practical places to start: enquiries, bookings, follow-ups, onboarding and reporting. | `/images/interim/service-automate.jpg` |

In production with zero published articles, the whole section is hidden (no empty state).

## Slice H10 — FAQ

White. Left column (max 400px): eyebrow `FAQ`, H2 `Questions we hear first.`, text `Each service page answers more. Or email hello@behinddeskglobal.com.` (email from config, as a link). Right: accordion (single, collapsible, first item open), 1px navy top border, `line-warm` dividers; question 18/600 navy; 34px circle toggle (`+` / `−`, gold-text).

1. **What is the difference between EOR and outsourcing?** With EOR, we employ a professional you choose and you direct their work. With outsourcing, we provide and coordinate a dedicated professional or project team under a service agreement. They are separate models with different responsibilities.
2. **What does the US$190 monthly fee cover?** Employment administration: contracts, onboarding administration, payroll coordination, statutory contributions, 13th-month administration and records. Salary and other employment costs are billed separately at cost.
3. **Can I bring a professional I have already found?** Yes. If you already have someone in mind, we confirm the role and handle their employment. If not, optional recruitment is US$300 per placement.
4. **Can I combine dedicated staff with automation?** Yes. Many processes work best with a dedicated professional supported by automated workflows. Each part is scoped and priced separately.

(Fee amounts in questions/answers come from config.) Add `FAQPage` JSON-LD for these four.

## Slice H11 — Final CTA

Navy section `id="contact"`. Two columns: content (padding 96 vertical) | image `cta-team.jpg` (min 460px, radius `16px 160px 16px 16px`, 56px vertical inset).
- Eyebrow `LET'S TALK` (gold), H2 `Tell us what you're building.` (serif 54), text `A 30-minute call to understand your goals and recommend the right model. No obligation.`
- Buttons: gold `Book a discovery call` (Calendly) + white text link email.
- Label `OR SEND AN ENQUIRY ABOUT` then 3 route tiles (1px `navy-border-strong`, radius 10, gold icon): `EOR` → `/contact?topic=eor`, `Talent` → `/contact?topic=talent`, `Automation` → `/contact?topic=automation`.

---

## Page-level

- Metadata: title `BehindDesk Global | Employer of Record and talent in the Philippines` (already the default), description from `siteConfig.description`, OG image existing.
- Only one `<h1>`. Heading order H1 → H2 per section → H3 in cards.
- Images: `next/image` with explicit `sizes`; only the hero is `priority`.
- Target: Lighthouse mobile ≥ 90 performance, 100 accessibility, 100 best practices, 100 SEO on the preview deployment. axe: zero violations.

---

## Phases (one per session / PR into `develop`)

| Phase | Scope | Branch |
| --- | --- | --- |
| 0 | Read docs, `PROGRESS.md`, image prep, tokens, shared UI primitives, logo variants | `feature/home-p0-foundation` |
| 1 | G1 Header + utility bar, G2 Footer | `feature/home-p1-chrome` |
| 2 | H1 Hero, H2 Trust bar | `feature/home-p2-hero` |
| 3 | H3 At a glance, H4 Services | `feature/home-p3-services` |
| 4 | H5 Expertise, H6 Why | `feature/home-p4-expertise` |
| 5 | H7 Roadmap (component + data + tests + mobile) | `feature/home-p5-roadmap` |
| 6 | H8 Pricing teaser, H9 Insights (+ draft support) | `feature/home-p6-pricing-insights` |
| 7 | H10 FAQ (+ JSON-LD), H11 Final CTA | `feature/home-p7-faq-cta` |
| 8 | Mobile pass vs `Mobile.dc.html`, a11y, Lighthouse, e2e, cleanup | `feature/home-p8-qa` |

**Definition of done for every phase**

- Matches the reference at 1440px, 1024px, 768px and 390px widths (compare side by side; describe any differences in `PROGRESS.md`).
- `pnpm lint && pnpm typecheck && pnpm test && pnpm build` pass with zero warnings.
- Keyboard: every interactive element reachable, visible focus ring.
- No hard-coded prices, email or Calendly URL in components.
- `PROGRESS.md` updated (done / decisions / questions / placeholders), PR opened into `develop` with screenshots at 1440px and 390px.
- Then **stop** and wait for approval.
