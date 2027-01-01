# Keywords

Which search phrases each page is meant to be found for, so pages don't compete with
each other.

## Terms used here

- **Primary keyword**: the main phrase a page should rank for. Each phrase belongs to
  one page only. When two pages chase the same phrase, search engines have to pick one
  and both tend to do worse (this is called *cannibalisation*).
- **Secondary keywords**: related phrases the page naturally covers.
- **Search intent**: what the person searching wants. *Commercial* means comparing
  providers; *informational* means learning about something; *navigational* means
  looking for us by name.
- **Title / description**: the blue link and the grey text in search results. Titles
  should be 30–60 characters and descriptions 120–160 characters, or search engines
  cut them off.

## How this list was made

The phrases come from what each page actually says and the services it describes,
phrased the way people search for them. **No keyword tool or search-volume data was
used.** Once the site is live, Google Search Console (Performance → Queries) shows the
phrases people really use to find each page; revisit this list after about three months
of data.

Rule followed everywhere: no keyword stuffing. Keywords appear in the title,
description and headings only where the visible copy already uses them. Visible copy
was not changed for SEO.

## Keyword map

| Page | Primary keyword | Secondary keywords | Intent | H1 |
| --- | --- | --- | --- | --- |
| `/` | BehindDesk Global | Philippine EOR, Filipino talent, business automation, offshore team Philippines | Navigational, commercial | The people and systems behind growing businesses. |
| `/employer-of-record` | employer of record Philippines | EOR Philippines, employ Filipino professionals, hire in the Philippines without an entity, EOR cost Philippines | Commercial | Employer of Record services |
| `/talent-solutions` | Filipino talent outsourcing | outsourcing Philippines, dedicated remote team, specialist talent Philippines | Commercial | Outsourced talent for your business |
| `/ai-automation` | AI automation services | business automation, CRM automation, workflow automation for small business | Commercial | AI and automation for small business |
| `/talent-solutions/virtual-assistants` | Filipino virtual assistants | virtual assistant Philippines, virtual assistant cost, hire a virtual assistant | Commercial | Virtual assistants from the Philippines |
| `/talent-solutions/paraplanning` | outsourced paraplanning | offshore paraplanner, paraplanning support Australia, XPLAN support | Commercial | Paraplanning support for Australian advice firms |
| `/ai-automation/ai-receptionist` | AI receptionist for small business | missed-call text back, AI phone answering | Commercial | AI receptionist setup for small businesses |
| `/ai-automation/ai-receptionist/salons` | AI receptionist for salons | AI receptionist for spas, salon missed calls, Fresha or Square AI receptionist | Commercial | AI receptionist for salons and spas |
| `/ai-automation/ai-receptionist/restaurants` | AI receptionist for restaurants | AI reservations assistant, restaurant missed calls, OpenTable AI phone assistant | Commercial | AI receptionist for restaurants and cafés |
| `/ai-automation/gohighlevel` | GoHighLevel setup | GoHighLevel support, GoHighLevel virtual assistant, GoHighLevel specialist | Commercial | GoHighLevel setup and support |
| `/about` | about BehindDesk Global | Philippines-based EOR and talent partner, company values | Navigational | About BehindDesk Global |
| `/insights` | EOR and offshore team guides | employing in the Philippines, offshore team advice, automation guides | Informational | Insights for hiring, employing and automating in the Philippines. |
| `/insights/topic/eor-and-employment` | EOR and employment guides | payroll, statutory contributions, Philippine employment basics | Informational | (topic page) |
| `/insights/topic/company-news` | BehindDesk Global news | company updates | Navigational | (topic page) |
| `/insights/pascua-v-doessel-offshore-contractors` | Pascua v Doessel | offshore contractor employee status, sham contracting offshore, Fair Work Commission offshore worker | Informational | When an offshore “contractor” relationship is tested. |
| `/insights/introducing-behinddesk-global` | introducing BehindDesk Global | who we are, Philippines-based partner | Navigational | Introducing BehindDesk Global |
| `/insights/job-board-or-managed-hiring` | OnlineJobs.ph alternatives | job board vs managed hiring, OnlineJobs.ph vs agency, how to hire in the Philippines | Informational, commercial | Job board or managed hiring? OnlineJobs.ph compared |
| `/insights/zapier-make-or-n8n` | Zapier vs Make vs n8n | which automation tool for a small business, n8n self-hosting | Informational | Zapier, Make or n8n: which suits a small business? |
| `/contact` | contact BehindDesk Global | book a discovery call, EOR enquiry | Navigational | Let's talk about what you need. |
| `/privacy`, `/terms`, `/security` | (none: legal pages) | | Navigational | Page names |

### Who owns what

- "Employer of record Philippines" belongs to `/employer-of-record` only. The home page
  title says "Filipino Talent, AI & Automation, EOR" instead of repeating
  "Employer of Record in the Philippines", so the two pages don't compete.
- The v2 rebuild dropped "Philippines" and "Filipino" from the main titles. They came
  back on 2027-01-01, and `src/content/search-listings.test.ts` keeps them there.
- "Outsourcing" and "Filipino talent" belong to `/talent-solutions`. "Filipino virtual assistant"
  moved to its own page below it on 2027-01-01.
- "AI receptionist" on its own belongs to `/ai-automation/ai-receptionist`. The salon and
  restaurant pages own only the phrases that name their business, and share no answers
  with it (a unit test checks this).
- Articles target questions (informational searches) and link to the service page that
  answers the commercial need, never the other way round.

## Titles and descriptions

All proposals are listed in `REPORT.md` under "Titles and descriptions (for founder
approval)", with the before and after text and character counts.

## Ideas for future articles (not written, not promised)

Phrases the service pages can't answer in depth, which would suit Insights articles
once the founders decide to write them:

- EOR vs contractor vs own entity in the Philippines (an article slug for this is
  already referenced as related by the case study).
- Philippine 13th month pay and statutory contributions explained for overseas
  employers.
- Working well with a Filipino professional (also already referenced as related).
- Choosing your first automation.
