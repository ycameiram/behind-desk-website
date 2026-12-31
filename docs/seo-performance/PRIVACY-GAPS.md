# Privacy gaps: what the policy says vs what the site does

For the founders and your lawyer. The legal pages show the text from the old site
**word for word** (last updated 13 August 2026); nothing in them was rewritten. This list
compares that text with what the new website actually does, so the lawyer can update the
policy once, with everything in front of them.

This is not legal advice. Each item says what the site does and what to decide.

## Terms used here

- **Processor / service provider**: a company that handles data on our behalf (for
  example, the CRM that receives contact-form enquiries).
- **Cookie banner**: the consent pop-up many sites show. It is only required when a site
  stores non-essential cookies or similar identifiers on the visitor's device.
- **Overseas processing**: data stored or handled in a country other than the visitor's.

## 1. Contact form data goes to GoHighLevel

- **What happens**: the `/contact` form sends the visitor's topic, name, email, optional
  company and country, message, and their consent tick to a GoHighLevel webhook (server
  side only; the address is never exposed to browsers). Nothing else receives it.
- **What the policy says**: section 2 lists the kinds of information collected, and
  section 4 mentions "CRM, communications, scheduling, automation" providers in general.
  GoHighLevel isn't named, and neither is where its servers are.
- **To decide**: whether to name GoHighLevel (and its hosting country, the United
  States) in sections 4 and 5, and how long enquiries are kept in the CRM. The policy
  doesn't state a retention period today.

## 2. Job seekers (Careers topic)

- **What happens**: choosing "Careers" on the contact form asks for a LinkedIn profile or
  CV link instead of a company.
- **What the policy says**: section 2 describes business enquiries and the discovery
  form only. Candidates aren't mentioned.
- **To decide**: add a sentence covering candidate information (what is collected, why,
  how long it is kept).

## 3. Vercel hosting, Analytics and Speed Insights

- **What happens**: the site is hosted on Vercel (United States). On the production site,
  Vercel Web Analytics counts page views and Speed Insights measures loading speed.
  Both are cookieless: they don't store anything on the visitor's device, and Vercel
  says they don't keep IP addresses. They record the page, referrer, browser, device type
  and country.
- **What the policy says**: section 2's second paragraph ("basic technical
  information… through our hosting, security, analytics or similar service providers")
  covers this in general terms.
- **To decide**: probably fine as written. Optionally name Vercel as host and analytics
  provider.

## 4. Analytics events

- **What happens**: anonymous events are counted: a contact-form submission
  (`contact_submit`, with the chosen topic and the page the visitor came from), a click on
  "book a call" or our email address (`contact_click`, with which one and the page), a completed careers application, the "Was this helpful?" answer on
  articles (article name and yes/no), and that someone got an answer from the missed-call
  calculator (`missed_calls_answer`, once per visit, without any of their numbers). No
  names, emails or message text are sent. The page is an address on this site, such as
  `/employer-of-record`. It is remembered only while the tab is open, nothing is stored on
  the device, and it isn't added to the enquiry in the CRM.
- **To decide**: nothing required; listed so the lawyer has the full picture.

## 5. No cookie banner

- **What happens**: the site sets no cookies and loads no advertising or tracking
  scripts. Only Vercel Analytics and Speed Insights run, and both are cookieless.
  Calendly is a link, not an embedded widget.
- **What the policy says**: section 8 says the site "may use cookies or similar
  technologies". That is true as a statement of what is possible, but the site doesn't
  set any today.
- **To decide**: no banner is needed as the site stands. If a tool that sets cookies is
  ever added (Google Analytics, a Meta or LinkedIn pixel, an embedded Calendly or chat
  widget), add a consent banner at the same time and update section 8.

## 6. Newsletter (switched off)

- **What happens**: the Insights newsletter form is built but hidden
  (`siteConfig.newsletter.enabled = false`) until a provider is chosen.
- **To decide**: before switching it on, the policy needs a sentence on email marketing:
  the provider, what is stored, and how to unsubscribe.

## 7. Section 10: a personal address and an old title

- **What the page shows** (verbatim from the old site): "Founder & Managing Director:
  mariecaballero@behinddeskglobal.com".
- **The issue**: it publishes a personal address on a public page, and the design note
  says both founders are now "Co-Founder & CEO".
- **To decide**: keep it, change the title, or replace it with the general
  hello@behinddeskglobal.com address only. It is one row in `src/content/legal.ts`
  (`privacyPolicy`, section `contact`); the verbatim test will need the same change
  (`legacy/privacy.html` is the reference, so update the test's expectation, not the
  legacy file).

## 8. "Should be reviewed by qualified legal counsel"

- **What the page shows**: each legal page's intro says the text should be reviewed by
  a lawyer before being relied on (Terms and Privacy), and this is shown to visitors.
- **To decide**: after the lawyer's review, replace the intro sentences, update the
  `updated` date in `src/content/legal.ts`, and update the dates in
  `src/config/routes.ts` (a unit test keeps them equal).

## 9. "At a glance" summaries (hidden)

- The plain-English summary cards from the design are built but hidden
  (`siteConfig.legal.showSummaries = false`). They paraphrase the legal text, so the
  lawyer should approve their wording before they go live. Their copy is in
  `src/content/legal.ts` (`glance`).

## 10. Laws that may apply

The site serves businesses in Australia, the United States, Canada and the United
Kingdom, and the company is in the Philippines. Laws the lawyer may want to check the
policy against: the Philippine Data Privacy Act 2012, the Australian Privacy Act 1988,
UK GDPR, Canada's PIPEDA, and US state laws such as California's CCPA. The current text
deliberately says "depending on the law that applies to you" rather than naming any.
