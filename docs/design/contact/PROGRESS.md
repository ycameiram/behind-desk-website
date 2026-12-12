# Contact page: build progress

Branch `feature/contact` → PR into `develop`.

Sources of truth: the canvas board `Contact.dc.html` ("Contact — v2
(simplified)"), plus Nav and Footer. `ContactV1.dc.html` is superseded and
ignored. Where the build brief and the board differ, the brief wins (see
Decisions).

## What was built

### C1: content, config and validation

- `siteConfig.contact` (`src/config/site.ts`): `replyTime`, `hours`,
  `timezoneLabel`, `city`, `sendsCopyToSender` (false). Public values only.
- `src/lib/placeholders.ts`: new `fillPlaceholders(template, values, dev)`.
  - It fills `{replyTime}`-style tokens.
  - In production it returns `null` when a value used is still `[bracketed]`,
    so the caller drops the whole sentence, step, row or FAQ item.
  - `stripPlaceholders` would leave broken text here ("replies within.").
- `src/content/contact.ts`: all board copy, verbatim.
  - Hero, the two path cards, the email line.
  - "What happens next" and "Good to know".
  - Form headings, labels and step texts; error messages; success copy;
    the four FAQs.
  - One typed topic list (`eor`, `talent`, `automation`, `careers`, `other`)
    with label, Phosphor icon, hint, message label, placeholder and tip.
  - Country options: the served countries, then Philippines and Other.
- `src/lib/contact-params.ts`: `parseTopicParam` returns a topic id or null.
  It accepts the legacy board id `auto` as `automation`, and ignores case and
  spaces.
- `src/lib/contact/schema.ts`: one zod schema for the client and the server.
  - Rules:
    - name: trimmed, 2–100 characters
    - email: at most 254 characters, valid, lower-cased
    - company: optional, at most 120 characters
    - country: optional; AU, US, CA, UK, PH or OTHER
    - message: trimmed, 10–2000 characters
    - consent: `true`
    - website: honeypot, must be empty
    - startedAt: a number
  - Careers needs an `https://` link with a real domain. The check runs even
    while other fields are invalid, so every error shows at once.
  - For careers the output drops company and country. For other topics it
    drops the profile link. Values left over from an earlier topic are never
    delivered.
- Tests:
  - `contact-params.test.ts`
  - `contact/schema.test.ts`, covering every rule
  - `content/contact.test.ts`
  - the new `fillPlaceholders` cases

### C2: delivery (server)

- `src/lib/contact/deliver.ts` (`import "server-only"`):
  - Spam: a filled honeypot, or under 3 seconds since `startedAt`, returns
    `{ ok: true }` without delivering. This is the only success without
    delivery.
  - Rate limit: 5 per IP (first `x-forwarded-for` entry) per 10 minutes.
    It is in-memory, so it is per instance only; the code comments say so.
  - The flat payload is documented in `GHL.md`. The name is split on the
    first space; UTMs come from the page URL.
  - POST to `GHL_WEBHOOK_URL` with `AbortSignal.timeout(8000)`. A non-2xx,
    a timeout or a network error returns `{ ok: false }`. Logs carry the
    status or error kind only, never the upstream body or personal data.
  - Missing env:
    - development logs `[contact:dev] …` and returns ok
    - production returns `{ ok: false }`
- `src/app/contact/actions.ts` (`"use server"`): `submitContact(values,
  { pageUrl })`.
  - It checks for spam first, then re-validates with the shared schema, then
    delivers.
  - It returns `{status:"success"}`, `{status:"invalid", fieldErrors}` or
    `{status:"error"}`.
  - The page URL must be http(s); the `#fragment` is dropped.
- Tests:
  - `deliver.test.ts`: payload mapping, 2xx, non-2xx (body not logged),
    timeout, network error, missing env in dev vs prod, honeypot, too fast,
    rate limit
  - `actions.test.ts`: re-validation, field errors, honeypot, failed delivery
    → error, page URL cleaning
- `GHL.md`: webhook set-up, field table, tags per topic, the internal
  notification and the optional auto-reply.

### C3: page shell, hero and path cards

- `src/app/contact/page.tsx` replaces the placeholder. It holds only
  metadata, JSON-LD and the sections.
- `sections/contact/hero.tsx` (server): paper hero with breadcrumb Home /
  Contact, the CONTACT eyebrow with the gold rule, the H1, the lead, the path
  cards and the email line, revealed on load with `Stagger`/`RevealItem`.
- `sections/contact/path-cards.tsx` (server): two cards, each a single link
  with `card-lift` and an arrow nudge. Two columns from `md`; the call card
  comes first in the DOM, so it leads on mobile.
  - Call card: navy, gold "RECOMMENDED" badge, three pills, "Choose a time →".
    It goes to `siteConfig.calendlyUrl` in a new tab
    (`rel="noopener noreferrer"`, sr-only "(opens in a new tab)").
    `call-link.tsx` is a tiny client island that sends
    `track("contact_call_click")`. It is a link, not an embed.
  - Message card: white, two pills, "Write a message ↓".
    `scroll-to-message-link.tsx` (client) scrolls to `#message` and focuses
    the form heading. Smoothness comes from the global `scroll-behavior`,
    which is already instant under reduced motion. Without JS it is a plain
    `#message` link.
- New tokens: `--shadow-form`, `--shadow-option-selected`. New utility:
  `arrow-nudge-down-target` (the "↓" twin of `arrow-nudge-target`). New
  `IconBadge` variants: `tile-raised-lg`, `tile-tint-xl` (the 52px tiles).

### C4: two-step form

- `sections/contact/message-section.tsx` (server): `section#message`, named
  by the form heading. From `lg` the aside sits on the left (max 380px);
  below `lg` the form comes first. The DOM keeps the form first at every
  width.
- `sections/contact/next-steps.tsx` (server aside):
  - "What happens next": numbered navy circles on a connecting line,
    staggered on scroll. Step 2 is dropped in production while the reply
    time is a placeholder.
  - "Good to know": hours with the timezone, city plus served countries,
    and the privacy line linking `/privacy`.
- `sections/contact/form/*`, the only hydrated island besides the two links:
  - `contact-form-from-params.tsx` reads `?topic=` with `useSearchParams`
    inside `<Suspense>`. The prerendered fallback is the step 1 form; a valid
    topic (including `auto`) starts on step 2, preselected.
  - `use-contact-form.ts`: react-hook-form with `zodResolver(contactSchema)`
    and `mode: "onTouched"`; `startedAt` is set on mount.
    - Steps and direction; status `idle`/`sending`/`error`/`success`.
    - Repeat submits are blocked by a ref.
    - Server `fieldErrors` merge into the form like client errors. A topic
      error returns to step 1.
    - `track("contact_submit", { topic })` only on a confirmed success,
      with no personal data.
  - `contact-form.tsx`: card with `AnimatePresence mode="wait"`.
    - Steps slide 16px with `tween(0.35)`; Back reverses the direction.
    - Success cross-fades in.
    - All instant under reduced motion.
  - `form-header.tsx`: H2, "Step N of 2", and an `aria-hidden` progress bar
    (navy fill, `spring` scaleX 0.5 → 1).
  - `topic-step.tsx`: a real `fieldset`/`legend` (the legend holds an H3)
    with native radios visually hidden inside label cards.
    - Cards are at least 64px tall and wholly clickable, with a focus ring
      on the card.
    - Selected: navy border, paper, soft ring, a navy icon tile with a gold
      icon, and the dot springs in.
    - "Continue" is always focusable. With nothing chosen it shows the
      inline error (`role="alert"`) and focuses the group.
  - `details-step.tsx`, `contact-fields.tsx`, `message-field.tsx`,
    `consent-field.tsx`, `submit-row.tsx`, `error-summary.tsx`, `field.tsx`
    build step 2:
    - "About: …" with "Change", which keeps the choice.
    - Fields in two columns from `sm`, with autocomplete hints. Company and
      country are hidden for careers, and the profile link is shown
      (full width).
    - The message label, placeholder and tip follow the topic; the tip is
      linked by `aria-describedby`.
    - The counter is visual; screen readers hear it politely only in the
      last 200 characters.
    - The textarea grows from 5 rows (`field-sizing: content`).
    - Consent links `/privacy`. The honeypot is off-screen, `tabIndex=-1`,
      `aria-hidden`.
    - Inline errors have an icon, `aria-invalid` and `aria-describedby`.
      A failed submit shows the error summary (`role="alert"`, linked
      errors) and focuses the first invalid field in on-screen order.
    - Sending: spinner and "Sending…" in the same grid cell, so the width is
      kept; `aria-busy` and `aria-disabled`, so focus is not lost.
    - Error banner (`role="alert"`) with the email link. Everything typed is
      kept.
  - `form-success.tsx`: `role="status"`, the check badge pops in
    (`popVariants`), focus moves to the heading.
    - "We've sent a copy…" only when `sendsCopyToSender`.
    - "Book a discovery call" (Calendly, new tab).
    - "Send another message" resets to step 1.
- `ids.ts`: shared DOM ids in a plain module. A constant exported from a
  `"use client"` file would reach server components as a client reference.

### C5: FAQ

- `sections/contact/faq.tsx` uses the shared `FaqSection` pattern on paper:
  eyebrow "QUESTIONS", H2 "Before you get in touch.", and the shared Radix
  accordion (animated height, first item open).
- `patterns/faq-section.tsx`: `emailLead` is now optional. Contact has no
  email line under the FAQ heading; EOR, Talent and Automation are unchanged.
- `lib/contact/faq-items.ts` (+ test): fills `{replyTime}`. In production it
  drops "How quickly will you reply?" while the reply time is a
  placeholder. The FAQPage JSON-LD uses the same list.
- The footer is the existing site footer (Footer.dc.html), unchanged.

### C6: SEO

- `lib/seo/contact-seo.ts` (+ tests):
  - `contactDescription(dev)`, at most 160 characters. The reply clause is
    added only when the reply time is real and still fits; production drops
    it while it is a placeholder.
  - `contactPageJsonLd`: ContactPage → mainEntity Organization (the shared
    `organizationEntity`, placeholders omitted) with a ContactPoint:
    `contactType: "customer service"`, email, `areaServed` = the served
    countries, `availableLanguage: ["English"]`. No `hoursAvailable`.
  - `contactJsonLd`: ContactPage + BreadcrumbList (Home / Contact) + FAQPage
    (`faqJsonLd`, which already drops placeholder answers).
- `app/contact/page.tsx`: `pageMetadata` with title "Contact", canonical
  `/contact` (every `?topic=` link canonicalises to it), OG and Twitter
  through the helpers; `<JsonLd>`; then the three sections.
- Headings: one H1 (hero); H2 "Send us a message" (or the success heading)
  and "Before you get in touch."; step titles are H3s inside the legends.
- Sitemap: `/contact` lastModified `2026-12-11`. Bump it to the merge date if
  the PR merges later.
- Tests: description length and no placeholder in production; the JSON-LD
  types, contact point, breadcrumb and no placeholder in any string value;
  metadata title, canonical, OG and Twitter.

### C7: QA

- Gate: `pnpm lint && pnpm typecheck && pnpm test && pnpm build` all pass
  (34 test files, 276 tests). `/contact` is partially prerendered (◐) like
  every other page.
- Playwright + axe (`e2e/contact.spec.ts`, git-ignored), 24 tests at 390
  and 1440, green against both:
  - a production build (`CONTACT_EXPECT=error`): without `GHL_WEBHOOK_URL`
    the message path ends on the error banner, never a fake success
  - the dev server (`CONTACT_EXPECT=success`): it logs `[contact:dev]` and
    shows success
  - Covered:
    - one H1 and the H2s; no navbar CTA; the call link opens a new tab with
      `noopener noreferrer`; the call card leads on mobile
    - "Write a message" focuses the form heading
    - Continue with nothing selected
    - deep links `?topic=eor`, `careers` and `auto` open step 2 preselected,
      with the canonical `/contact`; an unknown topic starts on step 1
    - validation: error summary, inline errors, focus on the first invalid
      field, and the careers https link
    - Change and Back keep the topic and what was typed
    - server error banner (action request aborted) keeps the values
    - sending: `aria-busy`, the same width, and a second click sends nothing
    - success: heading focused, no "copy sent" line, "Send another message"
      resets
    - reduced motion: steps swap instantly with no transform
    - 44px controls
  - axe (WCAG 2.0–2.2 A/AA) is clean on the page, step 1 with its error,
    step 2 with errors, the error banner and success.
- Responsive check at 360/390/768/1024/1280/1440, on `/contact` and
  `?topic=careers` (production): no horizontal scroll, no `[` in the page,
  3 FAQs, 2 H2s.
- Lighthouse on the local production build, two runs each:

  | Preset | Performance | Accessibility | Best practices | SEO |
  | --- | --- | --- | --- | --- |
  | Mobile | 95, 96 | 100 | 100 | 100 |
  | Desktop | 100 | 100 | 100 | 100 |

  CLS is 0. Mobile LCP is about 1.27s, TBT 220–260ms (hydrating the form
  island).
- Motion uses the shared presets only: `tween`, `spring` and `popVariants`.
  Transform and opacity animate; the progress bar uses scaleX. The topic
  cards' border and background change is a 200ms colour transition, as on
  `card-lift` elsewhere.
- No third-party scripts. Calendly is a plain link; Vercel Analytics was
  already site-wide.
- Screenshots in `.artifacts/contact/` (git-ignored), at 390 and 1440:
  `path-cards`, `step1`, `step2-errors`, `sending`, `success`,
  `error-banner`. Success comes from the dev run; the rest come from
  production.

## Decisions

- **Topic id `automation`, not the board's `auto`.** The existing deep links
  use `automation`; `auto` still works as an alias.
- **Country list adds the Philippines.** The brief asks for the served
  countries plus Philippines and Other; the board shows only the served four
  and Other.
- **Placeholders in production.** A sentence that would show a bracket is
  dropped whole, never half-shown:
  - the hero's second lead sentence
  - "What happens next" step 2
  - the hours row, and the "[City], " part of the location row
  - the success reply sentence
  - the FAQ "How quickly will you reply?"
  - Development shows the brackets as drawn.
- **Icons.** The board's icon images aren't readable, so icons were picked by
  meaning (all Phosphor duotone):
  - call card: VideoCamera
  - message card: ChatCircle (the same image as "Something else")
  - Good to know: Clock, MapPin, ShieldCheck
  - message tip: Sparkle (the same image as "Automate a process")
- **Step 2 title.** The board gives step 2 no visible title. A visually hidden
  legend, "Your details and message" (from the step 1 hint "Next: your
  details and message."), gives focus a target and screen readers a name.
- **Form DOM order.** The form comes before the aside in the DOM at every
  width (form first below `lg`, as asked). From `lg` the aside is placed on
  the left with `flex-row-reverse`. The only focusable thing in the aside is
  the privacy link.
- **Sending keeps focus.** Send uses `aria-disabled` plus a guard rather than
  `disabled`, which would drop keyboard focus mid-submit.
- **Deep links show step 1 first, briefly.** The prerendered shell holds the
  step 1 form; a `?topic=` link switches to step 2 on hydration. The form is
  below the fold, so this causes no visible layout shift.
- **FAQ toggle.** The shared accordion's plus turns into × (as on EOR and
  Talent) rather than the board's separate +/− glyphs, so all FAQs on the
  site behave the same.
- **Meta description wording.** The brief's example is 163 characters with
  the reply clause. "send BehindDesk Global a message about" became "message
  BehindDesk Global about" (154 with "one business day").
- **No `hoursAvailable`.** Even once hours are filled, free-text hours
  can't be turned into OpeningHoursSpecification safely; add it by hand then.
- **H1 size.** The H1 uses the site-wide `text-h1` scale (42 → 66px), like
  every other page, rather than the board's fixed 56px.
- **Error messages** are new plain-language copy (the board has none),
  modelled on the brief's example. The email message reads "Enter your
  email, like name@company.com" rather than "work email", because the
  careers form labels the field "Email".
- **Error colour.** The board has no error state. New tokens: `error`
  (#B42318, 6.5:1 on white) and `error-tint` (banner background).
- **Placeholders removed (2026-12-12, founder request):** reply time, hours and city are gone along with the sentences that held them (hero lead clause, "We reply within" step, hours row, success sentence, "How quickly will you reply?" FAQ, meta description clause). The page now matches what production already showed. `lib/contact/faq-items.ts` was deleted.

## Questions for the founders

- Reply time, hours and city (placeholders, hidden in production).
- The GoHighLevel webhook URL and whether the auto-reply copy is on (see
  `GHL.md`).
