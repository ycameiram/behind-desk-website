# Contact form → GoHighLevel

The website does not set up GoHighLevel (GHL). This is what GHL needs so the
contact form's messages arrive, get tagged and reach the team.

## 1. The webhook

1. In GHL, create a workflow with the trigger **Inbound Webhook**. Copy its
   URL.
2. Set it as `GHL_WEBHOOK_URL` in the hosting environment (Vercel → Project
   → Settings → Environment Variables, Production and Preview).
   - It is a secret. **Never** add a `NEXT_PUBLIC_` prefix and never commit
     it.
   - Only `src/lib/contact/deliver.ts` reads it, and that file imports
     `server-only`.
3. Until it is set:
   - Production: the form shows the error banner with the email address.
     It never shows a fake success.
   - Development: the payload is logged with a `[contact:dev]` prefix and
     the success screen shows.

The site sends one JSON `POST` per message. A reply that is not 2xx, or no
reply within 8 seconds, counts as failed, and the visitor sees the error
banner.

## 2. The fields

The payload is flat, so each key maps straight to a GHL contact field:

| Key | Example | Notes |
| --- | --- | --- |
| `source` | `website-contact` | Always this value. |
| `topic` | `eor` | One of `eor`, `talent`, `automation`, `careers`, `other`. |
| `topicLabel` | `Employ someone` | The label the visitor chose. |
| `name` | `Alex van der Berg` | As typed, trimmed. |
| `firstName` | `Alex` | Text before the first space. |
| `lastName` | `van der Berg` | Text after the first space (empty if none). |
| `email` | `alex@example.com` | Lower-cased. |
| `company` | `Acme Pty Ltd` | Optional; empty for careers. |
| `country` | `Australia` | Optional free text. For careers: where the person lives. |
| `field` | `Digital & Creative` | Talent and careers only; optional. |
| `businessType` | `Salon or spa` | Automation only (required there). |
| `tools` | `A booking app` | Automation only; optional. |
| `goal` | `Fewer missed calls` | Automation only; optional. |
| `professionalCountry` | `Philippines` | Employer of Record only; optional. |
| `profileUrl` | `https://www.linkedin.com/in/alex` | Careers only (required there); empty otherwise. |
| `message` | … | 10–2000 characters. |
| `pageUrl` | `https://www.behinddeskglobal.com/contact?topic=eor` | The page the form was sent from, without `#…`. |
| `submittedAt` | `2026-12-11T08:00:00.000Z` | ISO 8601, UTC. |
| `utm_source` | `google` | From the page URL; empty if absent. |
| `utm_medium` | `cpc` | As above. |
| `utm_campaign` | `launch` | As above. |

## 3. Suggested tags per topic

Add an **If/Else** on `topic` in the workflow:

| `topic` | Suggested tags | Suggested pipeline |
| --- | --- | --- |
| `eor` | `website-contact`, `interest-eor` | Sales |
| `talent` | `website-contact`, `interest-talent` | Sales |
| `automation` | `website-contact`, `interest-automation` | Sales |
| `careers` | `website-contact`, `candidate` | Recruitment (not Sales) |
| `other` | `website-contact`, `general-enquiry` | Triage |

## 4. Internal notification

Add a **Send Internal Notification** (email) step to the team inbox, e.g.
`hello@behinddeskglobal.com`.
- Subject: `New website message: {{topicLabel}} from {{name}}`.
- Body: every field above.
- The page promises "A person reads your message", so this must reach a
  person.

## 5. Optional: auto-reply to the sender

If the founders want visitors to receive a copy, add a **Send Email** step to
`{{email}}` with their message. The success screen does not promise a copy; add
that sentence only once the email exists.

## 6. What the website already handles

- **Validation**, done twice:
  - in the browser
  - again on the server (`src/lib/contact/schema.ts`)
- **Spam**:
  - a hidden honeypot field
  - a 3-second minimum fill time
  - Spam gets a silent success with nothing sent.
- **Rate limit**: 5 messages per IP per 10 minutes.
  - It is in-memory, so it is per server instance only.
- **Privacy**:
  - Form data goes only to this webhook.
  - Production logs carry no personal data: status codes only.
