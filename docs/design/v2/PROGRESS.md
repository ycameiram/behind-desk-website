# v2 progress

## Front end: built 2026-12-18, waiting for founder review

Branch `feature/v2-motion`. All seven v2 pages, header, footer, page transitions
and in-page motion.

### Checks (production build)

- Lint, types, 252 unit tests and build pass.
- 13 page types at 320, 390, 768, 1024, 1120, 1240, 1440 and 1920px: no sideways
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
- **Talent Solutions hero cutout (2026-12-18, user request):** one
  professional in a navy polo (shoot frame 6172), background removed the same
  way as Home and Careers.
- **Second round of user requests (2026-12-18):**
  - Hero headings and leads are back at the v1 sizes: 42 → 66px headings,
    17 → 19px leads (tokens in `globals.css`; About and Contact no longer
    override them).
  - The brand tagline "Your Business in the Spotlight. Our Team Behind It."
    sits under "BehindDesk Global" in the header, on two lines. The full menu
    now starts at 1240px instead of 1120px, so the links never run into it;
    below that the Menu button shows.
  - "Tools we can work with" is a wall of tiles. Make, Zapier, n8n, Meta,
    Calendly, Shopify and WordPress show their single-colour mark from Simple
    Icons (CC0); GoHighLevel, OpenAI, Google Workspace, Microsoft 365, Power BI
    and Looker Studio show their name only (no free mark, and Microsoft only
    licenses its logos). The line "Product names belong to their owners…" was
    removed on request.
  - New, sharper laptop photos: the Home talent-network band (shoot frame
    7068) and the team photo on About and Home (7198). The old photos looked
    soft because the page asked for images narrower than they are drawn when
    cropped; `sizes` now matches the drawn width.
- **Third round of user requests (2026-12-18):**
  - The "Look behind the desk" demo (Home and AI & Automation) plays by
    itself while it is on screen: a step about every 3 seconds, a longer hold
    on the last step, then the next example. The next step's gold line fills
    as a countdown. A Pause/Play button replaces "Show the next step"
    (WCAG 2.2.2); with reduced motion it starts paused, and screen readers
    are not interrupted while it plays.
  - Headings are quieter: hero headings 36 → 56px, section headings
    30 → 42px; "Our Team Behind It." on Home now uses the section size. The
    large About statements, closing bands, legal and article titles were
    brought down to match.
  - Home hero: briefly four professionals with laptops (frame 6805), then
    replaced (below).
  - About hero: the team laughing over a laptop (frame 7232) beside the
    heading. AI & Automation hero: a professional typing on a laptop (frame
    6342, cutout, cropped at the waist so he sits behind the desk line).
- **Home hero back to the v1 design (2026-12-18, user request):** the hero
  from `main` is restored as it was (two columns, the rounded photo with the
  navy tagline card, gold-rule eyebrow, "The people and systems behind
  growing businesses.", Employ / Empower / Automate quick links; portrait
  photo first on phones). Only the heading size follows the new, smaller
  scale (56px, not v1's 66px). The v2 "Our Team Behind It." navy band is
  gone with it. The rest of Home stays v2. Its Talent Solutions row now shows
  the team-discussion photo, because the v1 hero uses the team photo.
  - Follow-up (same day): phones show the same team photo as desktop
    (frame 7198, already on `main`) instead of the solo portrait; the unused
    `home-hero-mobile.jpg` is removed (restored 2026-12-30: an article
    still uses it). Talent Solutions and AI & Automation
    now come first: "Explore Employer of Record" became "Explore Talent
    Solutions", the phone buttons "Explore EOR" / "Talent solutions" became
    "Talent Solutions" / "AI & Automation", and the quick links, both
    eyebrows and both leads were reordered (talent, then AI, then EOR) with
    no new words.
- **About and Talent Solutions heroes (2026-12-18, user request):**
  - About now uses the Home v1 layout: label, "Built by Experience. Inspired
    by Purpose." and the brand tagline beside the team-discussion photo
    (frame 7232) with v1's big rounded corner, and the values on the floating
    navy card (as text on phones). The navy band under the old hero is gone;
    its two lines now live in the hero. v1's photo-and-card column is now a
    shared pattern (`patterns/hero-visual.tsx`) used by Home and About.
  - Talent Solutions shows four professionals, two in white coats and two in
    suits with laptops (frame 6811, cutout), with four of the eight field
    names popping in around them (Software Engineering & IT, Healthcare
    Administration & Support, Sales & Business Development, Digital &
    Creative). The folded-arms portrait (6172) is no longer used.
- **"What it looks like in your business." as a desk (2026-12-18, user
  request):** each industry now shows a customer message in front of the desk
  and who handles it behind the desk (AI, automation, the client's own system,
  or a person), drawn as three steps. "Ask about my business" jumps to the
  consult form with the business type already chosen. Each message is marked
  "Illustrative example". The section is now its own block after the services
  list.
- **Lighter selection section and richer Home links (2026-12-18, user
  request):**
  - "Exceptional Talent. Carefully Selected." (Home and Talent Solutions) now
    plays by itself: the crowd narrows stage by stage, a numbered line fills
    as a countdown, and one panel shows the current stage: its "What it means
    for you" line large, then the stage text and who leads it. Any number can
    be chosen; Pause stops it (it starts paused when reduced motion is on).
    On phones the crowd is one row of figures for the current stage.
  - The five benefits are now short chips under the funnel instead of a list.
  - The Home hero quick links (Empower, Automate, Employ) are now cards with
    an icon, the service name and a new one-line description, written for
    the cards (question 16).
  - The cards then moved out of the text column into their own full-width
    row under the text and photo, so they are no longer squeezed (desktop
    and tablet; phones keep the two buttons).
- About, Meet the Founders (2026-12-23):
  - Macy Marie's approved portrait fills the frame. The file was saved
    without its metadata to `public/images/team/macy-marie.jpg`.
  - "Outside of Work" is no longer a separate block with its own heading.
    Its text, unchanged, is now the last paragraph of her profile.
- About, About Us (2026-12-23): redesigned because its photo repeated the
  hero (same four people, same room, same side). The opening line is now a
  full-width statement, then a wide photo band, then the three paragraphs in
  three columns, each under a short gold rule (stacked on phones and
  tablets). The band uses the three-person studio photo (`cta-team.jpg`,
  already in the repository), cropped from the top so no face is cut;
  `v2-team-laptops.jpg` is no longer shown on About. Copy unchanged.
- Scroll motion, Home (2026-12-23): every section below the hero now rises
  in once as it scrolls into view, with the shared Reveal/Stagger presets
  (fade and a 16 px rise, lines 0.06 s apart; instant with reduced motion).
  Headings and text stagger, photos and demos fade up, and the selection
  benefit chips pop in. The section intro, FAQ, closing band and selection
  section are shared, so Careers, Talent Solutions and Employer of Record
  get the same motion there.
- Scroll motion, Talent Solutions (2026-12-23): the fields explorer fades
  up, the "after the match" steps rise in one by one under their drawing
  rules, the ways-to-work table rows rise in one by one, and the Careers
  strip's text and button follow. These parts are shared, so Careers (fields
  explorer), Contact and AI & Automation (steps) and Employer of Record
  (table) get the same motion.
- Scroll motion, every other page (2026-12-23):
  - About: story, outcomes, purpose (icons pop in), founders, approach and
    sign-off.
  - AI & Automation: desk demo, services, industries, packages (they rise
    left to right), rules (icons pop in), tools, consultation.
  - Employer of Record: the three parties (cards in turn, then their
    connectors), country check.
  - Careers: stages, interview tips, promises, application.
  - Contact: the "what happens next" heading.
  - Insights: the article author box and side card. The listing, topics and
    article header already moved.
  - Legal pages: the hero rises in (CSS only, like the other heroes), and
    the "at a glance" cards, contact card and "also read" links stagger in.
  - The long reading text of articles and legal pages does not animate: it
    is there to be read, and printed.
  - In print, everything shows as it does once it has arrived.
- Fixed: with reduced motion, the desk demo and the selection funnel
  caused a React hydration error ("Play" vs "Pause"). Both now read reduced
  motion only after hydration (`useHydrated`).
- "Look behind the desk" demo (2026-12-23), Home and AI & Automation: new
  conversations for all four examples (restaurant, salon, sales lead, new
  team member), written to show a client's pain point and payoff, and
  approved by the user. The gold line linking a message to its step is gone.
  Each reply now says who answered it (AI, automation, your team or your
  specialist); replies show typing dots first; each example ends on a
  result line; each tab has an icon. Steps are slightly longer (3.4 s, and
  5.5 s on the last) to leave time to read. The step cards are unchanged.
- Footer (2026-12-23), every page: redesigned on request. The brand now sits
  beside the three link columns on desktop (before, a class clash kept it on
  its own row, leaving the right side empty). Column titles are small gold
  capitals, links are muted until hovered, "Talk to us" has small icons, and
  the bottom bar is a thin line with the service area, the © line and smaller
  legal links. The logo links to Home. "Our Team Behind It." is gold italic,
  as in the About hero. Same copy and links; nothing added.
  2026-12-30: between 640 and 768px the email address ran past the edge and the
  page scrolled sideways. Its column now fits the address, as on desktop.
- Logo (2026-12-23): the latest logo file replaces the old one everywhere it
  appears: header, footer, article bylines, share images, search-engine logo,
  and the browser tab and home-screen icons. The supplied file was a flat
  image, so it was traced into vectors (see `docs/design/ASSETS.md`).
- Careers application (2026-12-23): "Be a Part of Our Talent Network" now
  asks for the nine items the user listed: full name and contact details
  (email, phone or WhatsApp), position, skills and work experience, résumé/CV
  and portfolio, expected rate (negotiable), earliest start date, preferred
  hours and time zone, full-time or part-time availability, and a 1–2 minute
  video or voice introduction. Files are pasted as links (the user's
  choice), so nothing is uploaded to the site. Each application is added to
  the Applications Google Sheet and emailed to hello@behinddeskglobal.com
  with Resend (the user's choice, as the domain is already set up); either
  one confirming counts as received. Setup: `docs/careers/APPLICATIONS.md`.
  The Contact page's careers topic was already hidden and is unchanged.
  Then, on request, the form became three steps ("About you", "Your
  experience", "Your availability"), each checked before Continue; Back keeps
  everything typed. The phone has a country-code picker with flags (all
  countries, Philippines first selected), and the number is checked for that
  country. "Position applying for" is a searchable list of every role in the
  eight fields, grouped by field, plus Other with a box for their own words;
  "Apply for this field" lists that field's roles first. The start date has a
  date picker (type it or choose it on a calendar; month first, as in the
  Philippines). Libraries: react-aria-components (pickers, date and
  accessibility), libphonenumber-js (numbers) and country-flag-icons (flags,
  served from `public/flags`). The date picker loads only from step 2.
- **Talent Solutions questions (2026-12-30, SEO plan task 16).** The v2 board
  has no questions section; the plan asks the page to say what's included, what
  affects cost and how long matching takes. It reuses the Employer of Record
  layout, after "Looking for work?". The heading and the answers on time,
  interviews and daily management are the approved v1 copy
  (`../reference/Talent.dc.html`), word for word. The Employer of Record
  comparison is that page's own answer. "What does it include?" and "What
  affects the cost?" are put together from this page and Home. v1's billing
  answer stays out: v2 shows no payment terms.
- **Every answer is in the page (2026-12-30).** Closed answers were added only
  when opened, so a crawler without JavaScript missed 10 of the 13 answers on
  Home, Employer of Record and the calculator. Every answer is now always in
  the HTML and hidden until opened. It looks and works as before.
  `pnpm seo:audit` fails if an answer goes missing again.
- **The site's main address has `www` (2026-12-31, SEO plan tasks 1 and 7).**
  The pages, sitemap and share data named the address without it, which
  redirects to `www`. Google has no preference, the redirect already points to
  `www`, and Vercel recommends it, so the pages changed and the domain settings
  did not. The address is now in `src/config/site.ts` only:
  `NEXT_PUBLIC_SITE_URL` is no longer read. Emails and the name printed on share
  images are unchanged. The unused "Host" line is gone from `robots.txt`.
- **Service page headings name the service (2026-12-31, SEO plan task 17).** The
  approved slogans didn't say what each page sells. The heading now does, and the
  slogan follows on its own line, word for word, in the desk card's text style.
  These headings were chosen for all three pages on 2026-12-31 (question 20).
- **Enquiries are counted with the page they came from (2026-12-31, SEO plan, page
  audit).** The form already sent its own address, which is `/contact` for most
  visitors. The anonymous count now names the page before it, and clicks on
  "book a call" and our email address are counted too. Nothing visible changed.
  The page is not added to the enquiry in GoHighLevel, because that would tie
  someone's visit to their name (question 21). Counts are in Vercel, under
  Analytics, Events: `contact_submit` and `contact_click`.
- **Home links to one guide per service (2026-12-31, SEO plan, page audit).** Home
  linked to the Insights page but to no guide. The approved Home design has no
  such section, so this reuses what exists: the guide cards from the service
  pages, on the paper band used by "Keep reading", under the Insights heading
  "Start with what you need to know." It sits between the questions and the
  closing band, and shows the first guide in each `serviceGuides` list.
- **Careers downloads a third less code up front (2026-12-31).** It was the
  heaviest page, and the only one over the JavaScript limit in `BUDGET.md`. The
  dropdowns, the phone rules and the form checks now download when a visitor
  comes within about a screen of the form. Nothing looks different. A dropdown
  pressed early opens as soon as it is ready. If the checks can't download,
  the applicant can still go on, and the server checks everything as before.
- **Employer of Record answers two more questions (2026-12-31, part of SEO plan
  task 15).** "What do employers pay on top of salary in the Philippines?" and
  "What is 13th-month pay?" repeat facts already live in the 13th-month pay
  guide. No contribution rates, fee or start time: those still wait for payroll
  and the founders (question 23).

- **SEO phase 11: what was left, in one branch (2027-01-01, at the user's
  request).** The user confirmed that the two Employer of Record answers and both
  draft guides are approved, and that we sell paraplanning support, AI
  receptionist setup, virtual assistants and GoHighLevel setup today.
  - **Four new pages**, below the service each belongs to. The approved design has
    no such page, so they reuse its sections: photo hero, feature list, table,
    ticks, steps, questions and closing band. New wording comes from the service
    pages where it exists. The plan's own rule was to wait for buyer interviews
    before writing the paraplanning and AI receptionist pages; the user chose not
    to wait.
  - **Links** to them from Talent Solutions and AI & Automation ("Two roles in more
    detail.", "Two setups in more detail.").
  - **Facts still missing** have a place in `src/config/company.ts` and
    `src/config/pricing.ts`. Nothing about them shows until they are filled in. The
    user chose to keep the Employer of Record fee hidden.
  - **Company profiles** to paste are in `docs/seo-performance/PROFILES.md`.

- **SEO phase 12: AI receptionist for salons and for restaurants (2027-01-01).** The
  second half of SEO plan task 23, and the only listed page that waits for no answer.
  - **Two pages** below `/ai-automation/ai-receptionist`, on the template from phase 11,
    with one more breadcrumb level. Linked from the general page.
  - **What each booking system allows** is quoted from Square, Fresha, Vagaro, SevenRooms
    and PolyAI (for OpenTable), and the allergy advice from the UK's Food Standards
    Agency, all read on 2027-01-01. Re-check once a year.
  - **Two new desk examples** ("A late change", "An allergy"). The customer's message is
    the approved one from AI & Automation; the replies and steps are new.
  - **Photos** are reused. We have none taken in a salon or a restaurant.

- **SEO phase 13: lighter pages (2027-01-01).** Chosen from measurements: Home and AI &
  Automation were at or over the blocking-time target, and eight new pages in one day
  is already above the plan's pace. The stylesheet is no longer repeated inside every
  page, and the Home clock chart starts only when a visitor gets near it. Nothing looks
  different: all 30 pages were compared pixel by pixel at two widths. Figures are in
  `docs/seo-performance/BUDGET.md`.

- **SEO phase 14: links between our own pages (2027-01-01).** No new pages. The newest
  service pages were linked from only one or two others, and the missed-call calculator
  never mentioned the page about answering missed calls.
  - **Calculator:** three links to the AI receptionist pages, using each page's own
    heading and tagline.
  - **AI & Automation:** the restaurant and salon examples link to their pages.
  - **Service pages:** virtual assistants, paraplanning and GoHighLevel link to each
    other where it helps the reader.
  - **Guides:** seven short linking notes in six guides. Existing sentences are unchanged.
    The "Updated" dates stay as they were, because no facts were rechecked.
  - **A test** fails if a service page isn't linked from at least one live guide.

- **SEO phase 15: search listings (2027-01-01).** The v2 rebuild had replaced the titles
  tuned for search, so Employer of Record and Talent Solutions no longer named the
  Philippines. Only what search results and share cards show has changed; nothing visible
  on a page has. A test keeps the wording.

  | Page | Title before | Title now |
  | --- | --- | --- |
  | Home | BehindDesk Global: Talent, AI & Automation, EOR | BehindDesk Global: Filipino Talent, AI & Automation, EOR |
  | Employer of Record | Employer of Record Services | Employer of Record in the Philippines |
  | Talent Solutions | Outsourced Talent, Carefully Selected | Outsourced Talent from the Philippines |
  | AI receptionist | AI Receptionist Setup | AI Receptionist Setup for Small Business |

  The first three descriptions name the Philippines or Filipino professionals too. Page
  dates stay as they were, because they record changes to visible copy.

- **Fix: the notice to Bing (2027-01-01).** It only spotted pages with a new date, so most
  changes in phases 14 and 15 were never sent. It now compares each page's date, title,
  description and main text. Dates keep their meaning for readers. The first release with
  this fix sends all 30 pages once, because the old record holds only dates.

## Questions for the founders

1. Photo permissions: confirmed on file on 2026-12-18 for the nine `v2-*.jpg`
   photos, which are now in the repository. They stay interim until the official
   photo shoot.
2. Approve wording written during the build: the Careers form and its warning,
   page titles and descriptions, the two article links, and form messages.
3. Done 2026-12-23: Macy Marie's portrait and the latest logo file.
4. Is there a second founder to add to "Meet the Founders"?
5. Should EOR prices return?
6. Confirm the list of tools on AI & Automation.
7. Name for stage 5, "Workplace wellbeing and behavioral assessment".
8. AI interview provider and TestGorilla account.
9. `GHL_WEBHOOK_URL`: forms cannot deliver in production until it is set.
   The careers application needs its own four settings (Resend and the
   Google Sheet, `docs/careers/APPLICATIONS.md`).
10. Philippine counsel: EOR wording. Recruitment privacy notice: wording, how long
    details are kept, and who processes them (now also Google Sheets and
    Resend for careers applications).
11. Approve the new AI & Automation industry wording: the six customer messages,
    the "who handles it" labels, "In front of the desk", "Behind the desk" and
    "Ask about my business". The step titles are the previous bullet points.
12. Photo permission for shoot frames 6811 (Talent Solutions hero), 7068 (Home
    talent-network band), 7232 (About hero and the Home Talent Solutions row)
    and 6342 (AI & Automation hero). Frame 7198 is v1's `home-hero.jpg`,
    already on `main`.
13. Tool logos: the brief asks not to imply partnerships, and the line saying
    listing a tool is not a partnership was removed on request. Confirm the
    logo wall is fine as it is, and that every listed tool is one we use.
14. Approve the demo wording: "Pause", "Play", and the Home lead now starting
    "Watch an everyday situation play out, or pick another." (it said "step
    through it", which no longer matches).
15. Approve the Home hero reordering that puts Talent Solutions and AI &
    Automation before EOR: buttons, quick links, the eyebrows ("SPECIALIST
    TALENT · AUTOMATION · PHILIPPINE EOR", "EMPOWER · AUTOMATE · EMPLOY") and
    the two leads.
16. Approve "Pause" and "Play" on the selection section, and the three
    one-line descriptions written for the Home hero cards: "Skilled
    professionals, selected through seven stages.", "Faster replies and less
    manual work, with people in control." and "Employment paperwork and
    payroll, handled for you."
17. Approve the careers application wording written during the build: the
    field hints and examples (the position hint, the rate and hours examples,
    where to host a résumé or introduction), the step names "About you",
    "Your experience" and "Your availability", "Step 1 of 3", "Continue",
    "Back", "Other", "Something else", "Which position?", the search and
    "no match" lines, the error messages, "Send my application", and the new
    line beside the form. The consent line still says "about this inquiry",
    shared with the Contact form.
18. Approve the Talent Solutions questions, above all "What does Talent
    Solutions include?" and "What affects the cost?", and confirm that the older
    answers are still true, including that we "handle the employment side".
19. How long does matching usually take, from an agreed brief to a shortlist? The
    page says it depends on the role. A real range would answer it better.
20. Done 2026-12-31: the service page headings stay as built, "Employer of Record
    services", "Outsourced talent for your business" and "AI and automation for
    small business".
21. Should each enquiry in GoHighLevel also show the page it came from? It would
    link pages to actual clients, but ties a visit to a name, so the privacy
    policy should say so first. Also confirm the Vercel plan: custom events need
    Pro or Enterprise.
22. Approve the row of three guides near the end of Home. It isn't in the
    approved design; removing it is one line in `src/app/page.tsx`.
23. Done 2027-01-01: the two Employer of Record answers are approved. The guide
    they come from still needs its own payroll or legal check.
24. Read the four new pages, above all: who does what in paraplanning, the advice
    that customers should be told they are talking to AI, and "Can you fix a setup
    someone else built?" (the page says yes).
25. Do we hold a security certificate, or have a written security policy we can
    share? Rival paraplanning providers show one. The page claims none.
26. Do we have a partner or affiliate deal with GoHighLevel, Zapier, Make or n8n?
    If so, the pages that discuss them must say it.
27. Read the salon and restaurant pages, and the two new desk examples. Above all: the
    assistant never answers allergy questions, and "we will tell you what it allows
    before you commit to anything".
28. Read the linking notes added to six guides, and the one-line descriptions on the
    virtual assistants, paraplanning and GoHighLevel pages. They only point to other pages.
29. Approve the four new search titles and three descriptions (phase 15). Is every
    Talent Solutions candidate Filipino? The listing now says "Filipino professionals".
    The Employer of Record title makes question 10, counsel's view of the Philippine
    model, more pressing.
