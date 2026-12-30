# Missed-call calculator: proposal

Status: **waiting for approval** (written 2026-12-30). Nothing is built. SEO plan task 25.

## Why

A small business can see from its own numbers whether missed calls are worth fixing.
The page gives people a reason to find us before they are ready to enquire, and links
to AI & Automation.

It differs from others in two ways:

- **It asks who you speak to later.** Of the three calculators we read (JustCall,
  Onvert, LocaliQ), none takes off callers who ring back in the sums they show. With the
  example numbers below, that doubles the result.
- **It uses no averages.** The visitor supplies every number. Figures repeated online
  are weak: "62% of calls go unanswered" comes from a 2016 sample of 85 businesses.

## The sum

| Input | Limits | Example |
| --- | --- | --- |
| Missed calls in a normal week | 0 to 1,000 | 8 |
| Out of 10 missed callers, how many do you speak to later? | 0 to 10 | 5 |
| Out of 10 callers you speak to, how many book or buy? | 0 to 10 | 4 |
| What is a typical booking or sale worth? | 0 to 1,000,000 | 60 |
| Weeks you open in a year | 1 to 52 | 48 |

`missed × weeks × (10 − later) / 10 × book / 10 × value`

Example: 8 × 48 = 384 calls; 192 never reached; 76.8 bookings; $4,608, shown as
"About $4,600".

- The year and month are rounded to two significant figures, and "About" is always shown.
- Currency (AUD, USD, CAD, GBP, PHP) changes the symbol only. Nothing is converted.
- An empty or out-of-range box shows its own message and no result.
- A result of zero says that missed calls aren't costing sales.
- The page states the limits: sales, not profit; no repeat visits; callers never reached
  are assumed to book as often as the others.

## The page

1. Heading, "What do missed calls cost you?", and one sentence.
2. Inputs beside the result on navy: the yearly figure, 100 dots showing what happens to
   every 100 missed calls, and the sum line by line. Stacked on phones.
3. Three existing services, word for word, and "Request an Automation Consultation",
   which opens `/contact?topic=automation`. A note says a small number is good news.
4. Three questions about the sum.

## Approaches

| Approach | For | Against |
| --- | --- | --- |
| **Own page, `/missed-call-calculator` (recommended)** | Can be found in search and shared | More to build: metadata, share image, sitemap entry |
| Section on AI & Automation | Quicker | Long page; less likely to be found as a calculator |
| Inside a guide | Suits readers | Harder to find |

## Privacy

The sum runs in the browser. Numbers are never sent, stored or put in the address. One
anonymous event counts that someone changed a number and got a result, without the
numbers. `PRIVACY-GAPS.md` needs that event added to its list.

## Left out on purpose

An email gate, averages by industry, saved or shared results, and any promise of money
recovered.

## How we will know

Count completed sums and the automation inquiries that follow. Review after three months.
Search interest is unproven: there are no volumes yet.

## Decisions needed

1. Which approach: own page, section, or guide.
2. The new wording: everything except the three services and the button.
3. Whether the page may say that we set up replies to missed calls. Until confirmed, it
   uses only the service descriptions already on the site.
4. Example numbers, clearly marked (recommended), or empty boxes.

## Left to the builder

- `src/lib/missed-calls.ts` holds the sum, with unit tests; one small client component
  holds the inputs and result; copy sits in `src/content/missed-calls.ts`.
- Links to the page: AI & Automation and the two automation guides. Not in the header.
- Usual rules apply: tokens, one H1, 44px targets, reduced motion, axe clean.
