# Careers applications → Google Sheet and email

The "Be a Part of Our Talent Network" form on `/careers` sends each
application to two places:

1. a new row in a Google Sheet called **Applications**, and
2. an email to hello@behinddeskglobal.com, sent with Resend. Replying to the
   email replies to the applicant.

Either one is enough to accept an application. If the sheet fails, the email
says so ("could NOT be added to the Applications sheet"), so you can add it by
hand. If both fail, the applicant sees the error banner with the email address
and keeps everything they typed. The form never shows a fake success.

Applicants paste links for their résumé/CV, portfolio and video or voice
introduction. Nothing is uploaded to the website.

Code: `src/lib/careers/` (schema, record, email, deliver) and
`src/app/careers/actions.ts`. Only `src/lib/careers/deliver.ts` reads the four
settings below, and it imports `server-only`.

## 1. Settings

Set these in Vercel → Project → Settings → Environment Variables, for
Production and Preview. They are secrets: **never** add a `NEXT_PUBLIC_`
prefix and never commit them.

| Variable                    | What it is                                                                                                                            |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `RESEND_API_KEY`            | A Resend API key with **Sending access** only, limited to the behinddeskglobal.com domain.                                            |
| `CAREERS_EMAIL_FROM`        | The sender, on the domain verified in Resend, e.g. `BehindDesk Careers <careers@behinddeskglobal.com>`. The address needs no mailbox. |
| `CAREERS_SHEET_WEBHOOK_URL` | The Apps Script web app URL from step 3 (ends in `/exec`).                                                                            |
| `CAREERS_SHEET_SECRET`      | A long random string, the same one saved in the script (step 3).                                                                      |

You can set up the email first and the sheet later, or the other way round:
the site uses whichever is complete.

Until at least one is complete:

- Production: applications fail with the error banner.
- Development: the application is logged with a `[careers:dev]` prefix and
  the success screen shows.

## 2. Resend

1. In Resend → Domains, check behinddeskglobal.com shows **Verified**.
2. Resend → API Keys → Create API Key: permission **Sending access**, domain
   **behinddeskglobal.com**. Copy it into `RESEND_API_KEY`.
3. Choose the sender for `CAREERS_EMAIL_FROM`.

## 3. The Google Sheet

1. Create a Google Sheet in the company Google account, for example
   "BehindDesk Careers Applications". Share it only with the recruitment team.
2. Extensions → Apps Script. Replace the code with the script below. Save.
3. Project Settings (gear icon) → Script Properties → Add script property:
   name `SECRET`, value a long random string (for example 40 random letters
   and digits). Put the same value in `CAREERS_SHEET_SECRET`.
4. Deploy → New deployment → type **Web app**:
   - Execute as: **Me**
   - Who has access: **Anyone**

   Deploy, allow the permissions it asks for, and copy the Web app URL into
   `CAREERS_SHEET_WEBHOOK_URL`.

"Anyone" is needed so the website's server can reach the script. The script
adds a row only when the secret matches, and it never returns sheet data.

If you change the script later, use Deploy → Manage deployments → edit →
Version: **New version**, so the URL stays the same.

```js
/**
 * BehindDesk careers applications: adds one row per application to the
 * "Applications" tab. Called only by the website's server, with a secret.
 */
const SHEET_NAME = "Applications";

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const body = JSON.parse(e.postData.contents);
    const secret = PropertiesService.getScriptProperties().getProperty("SECRET");
    const row = body && body.row;
    if (!secret || body.secret !== secret || typeof row !== "object" || row === null) {
      return reply({ ok: false });
    }

    lock.waitLock(10000);
    const book = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = book.getSheetByName(SHEET_NAME) || book.insertSheet(SHEET_NAME);

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(Object.keys(row));
      sheet.setFrozenRows(1);
      sheet.getRange(1, 1, 1, Object.keys(row).length).setFontWeight("bold");
    }

    // Columns follow the header row; new keys become new columns at the end.
    const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
    Object.keys(row).forEach(function (key) {
      if (headers.indexOf(key) === -1) {
        headers.push(key);
        sheet.getRange(1, headers.length).setValue(key);
      }
    });

    sheet.appendRow(
      headers.map(function (header) {
        return header in row ? String(row[header]) : "";
      }),
    );
    return reply({ ok: true });
  } catch (error) {
    return reply({ ok: false });
  } finally {
    lock.releaseLock();
  }
}

function reply(result) {
  return ContentService.createTextOutput(JSON.stringify(result)).setMimeType(
    ContentService.MimeType.JSON,
  );
}
```

## 4. The columns

The first row is created on the first application:

Submitted at, Full name, Email, Phone, Position, Field, Skills and experience,
Résumé/CV, Portfolio, Expected rate, Earliest start, Hours and time zone,
Availability, Introduction, Page.

"Submitted at" is in UTC (ISO 8601). Values that start with `=`, `+`, `-` or
`@` are stored as plain text, so nothing an applicant types runs as a
formula. Phone numbers starting with `+` therefore keep their `+`. Phone
numbers are checked for the chosen country and stored in international
format. "Field" is the talent field of the chosen role; it is empty when the
applicant chose Other and typed their own position.

## 5. Test it

1. Send an application on the preview deployment with your own details.
2. Check the new row, then the email in hello@behinddeskglobal.com, and that
   Reply goes to the address you entered.
3. Delete the test row.

## Privacy

Applications now reach Google (the sheet) and Resend (the email) as well as
the mailbox. The privacy notice for applicants needs to name them and say how
long applications are kept. See question 10 in
`docs/design/v2/PROGRESS.md`.
