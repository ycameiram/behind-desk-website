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
- **H1 size.** The H1 uses the site-wide `text-h1` scale (42 → 66px), like
  every other page, rather than the board's fixed 56px.
- **Error messages** are new plain-language copy (the board has none),
  following the brief's example "Enter your work email, like
  name@company.com".

## Questions for the founders

- Reply time, hours and city (placeholders, hidden in production).
- The GoHighLevel webhook URL and whether the auto-reply copy is on (see
  `GHL.md`).
