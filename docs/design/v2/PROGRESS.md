# v2 progress

## Front end: built 2026-12-18, waiting for founder review

Branch `feature/v2-motion`. All seven v2 pages, header, footer, page transitions
and in-page motion.

### Checks (production build)

- Lint, types, 252 unit tests and build pass.
- 13 page types at 320, 390, 768, 1024, 1120, 1440 and 1920px: no sideways
  scrolling. axe finds nothing at 390 and 1440.
- Every menu link changes page with a transition, starts at the top and is
  instant with reduced motion.
- Desk demo, stages, fields, country check, menu, FAQ and forms used at 1440 and
  390, including errors and a successful send to a local test receiver.
- SEO audit passes for 22 pages. Lighthouse (phone) after warm-up: 92 to 99
  performance; 100 accessibility, best practices and SEO.

### Not built

- **Job applications**: CV upload, secure storage, candidate records and
  acknowledgement emails. Until then Careers uses the contact pipeline: name,
  email, a link to a CV or LinkedIn profile, and a message. It asks people not to
  send ID, bank or health details.
- **AI interview and TestGorilla links**: need the provider accounts. "Take Your
  Initial AI Interview" goes to the application form.

## Decisions

- **No prices on the site.** v2 removes the EOR calculator. `config/pricing.ts`
  and `lib/calculator.ts` stay, unused, until the founders decide. Two articles
  that linked to the calculator now link to the contact form.
- **Insights is in the footer only**, as on the approved navigation.
- **Contact is one step**, not two, and its fields follow the chosen topic.
  Country is free text. `topicLabel` values changed and five keys were added: see
  `../contact/GHL.md`.
- **Old links**: `/contact?topic=careers` redirects to `/careers#apply`.
- **Desk demo**: on wide screens it keeps room for messages still to come; on
  narrow ones the chat grows and the desk slides down.
- **Gold line under the contact hero**: not on the Contact board. Added so the
  line has somewhere to travel to on every page.
- **Phone photos** are a little shorter than on the boards, so the next section
  shows sooner.
- **Article photos** now sit higher in their frames; heads were cut off.
- **Hero cutouts (2026-12-18, user request):** Home shows the team of four
  (shoot frame 6841) and Careers one professional (6767), both with the
  background removed on this computer. Careers moved from navy to white so
  the navy blazer stays visible, matching Home.
- **Careers cutout** cleaned of one leftover speck (2026-12-18).
- **"What it looks like in your business." as a desk (2026-12-18, user
  request):** each industry now shows a customer message in front of the desk
  and who handles it behind the desk (AI, automation, the client's own system,
  or a person), drawn as three steps. "Ask about my business" jumps to the
  consult form with the business type already chosen. Each message is marked
  "Illustrative example". The section is now its own block after the services
  list.

## Questions for the founders

1. Photo permissions: confirmed on file on 2026-12-18 for the nine `v2-*.jpg`
   photos, which are now in the repository. They stay interim until the official
   photo shoot.
2. Approve wording written during the build: the Careers form and its warning,
   page titles and descriptions, the two article links, and form messages.
3. Latest logo file, and the approved portrait of Macy Marie (About shows a
   labelled empty frame).
4. Is there a second founder to add to "Meet the Founders"?
5. Should EOR prices return?
6. Confirm the list of tools on AI & Automation.
7. Name for stage 5, "Workplace wellbeing and behavioral assessment".
8. AI interview provider and TestGorilla account.
9. `GHL_WEBHOOK_URL`: forms cannot deliver in production until it is set.
10. Philippine counsel: EOR wording. Recruitment privacy notice: wording, how long
    details are kept, and who processes them.
11. Approve the new AI & Automation industry wording: the six customer messages,
    the "who handles it" labels, "In front of the desk", "Behind the desk" and
    "Ask about my business". The step titles are the previous bullet points.
