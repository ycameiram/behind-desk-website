# Missed-call calculator: progress

Built 2026-12-30 from `PROPOSAL.md` (own page, `/missed-call-calculator`).

## Built

- The sum, number reading and money formatting: `src/lib/missed-calls.ts`, unit-tested.
- The page: `src/components/sections/missed-calls/`, copy in `src/content/missed-calls.ts`.
- `src/components/ui/range-field.tsx`: a labelled slider, for any page.
- Title, description, share image, sitemap entry, breadcrumb and question data for search
  engines, and a place in the Lighthouse checks.
- Links from AI & Automation (under the services heading) and both automation guides. The
  guides now show an "updated" date of 30 December.
- One anonymous event, `missed_calls_answer`: someone changed an entry and got an answer.
  Sent once per page visit, without the numbers. Added to `PRIVACY-GAPS.md`.

## Decisions

- **Desk line.** Every page opens with the gold line, so the result panel hangs from it on
  wide screens. The mock-up's own gold bar on the panel is gone: one gold line per page.
- **Panel doesn't follow the scroll.** The inputs and the answer are about the same height.
- **Typed numbers.** "1,200" and "$60" are accepted. "27,50" gets an error message, because
  reading it as 2,750 would be a wrong answer that looks right.
- **Small results.** A loss under one dollar shows "Less than $1", never "$0".
- **Wording changed from the mock-up:** "These are example numbers" became "We've started
  with example numbers", which stays true after someone changes them. "Check the numbers
  marked in red" became "Check the numbers with an error message", which doesn't rely on
  colour.

## Questions for the founders

1. Is the new wording approved? It is all in `src/content/missed-calls.ts`, plus one
   sentence in each automation guide. The three services and the button were already on
   the site.
2. May the page say that we set up replies to missed calls? None of the eight listed
   services mentions them, so the page doesn't claim it.

## After release

Review three months after release: count `missed_calls_answer` events and the automation
inquiries that follow.
