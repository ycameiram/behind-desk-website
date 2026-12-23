/**
 * Careers application delivery: the ONLY place application data leaves the
 * site. Two destinations (docs/careers/APPLICATIONS.md):
 *   1. a row in the Applications Google Sheet, through its Apps Script web app;
 *   2. an email to siteConfig.email, sent with Resend.
 * All four settings are server-only secrets: never NEXT_PUBLIC_, never sent to
 * the browser, never logged. Personal data is never logged in production.
 */
import "server-only";

import { siteConfig } from "@/config/site";
import { buildEmail } from "@/lib/careers/email";
import { buildRecord, toSheetRow, type ApplicationRecord } from "@/lib/careers/record";
import type { ApplicationSubmission } from "@/lib/careers/schema";
import {
  createRateLimiter,
  isLikelySpam,
  REQUEST_TIMEOUT_MS,
  type DeliveryContext,
  type DeliveryResult,
} from "@/lib/contact/deliver";

export const RESEND_ENDPOINT = "https://api.resend.com/emails";

const allowSubmission = createRateLimiter({ limit: 5, windowMs: 10 * 60 * 1000 });

type Settings = {
  sheetUrl?: string;
  sheetSecret?: string;
  resendKey?: string;
  emailFrom?: string;
};

function readSettings(): Settings {
  return {
    sheetUrl: process.env.CAREERS_SHEET_WEBHOOK_URL,
    sheetSecret: process.env.CAREERS_SHEET_SECRET,
    resendKey: process.env.RESEND_API_KEY,
    emailFrom: process.env.CAREERS_EMAIL_FROM,
  };
}

function failureReason(error: unknown): string {
  return error instanceof Error && error.name === "TimeoutError" ? "timeout" : "network";
}

/** True only when the Apps Script answered {"ok": true}. */
async function addSheetRow(url: string, secret: string, record: ApplicationRecord) {
  try {
    const response = await fetch(url, {
      method: "POST",
      // text/plain keeps Apps Script from needing a CORS preflight; it parses the body itself.
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ secret, row: toSheetRow(record) }),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      cache: "no-store",
    });
    if (!response.ok) {
      console.error(`[careers] sheet responded ${response.status}`);
      return false;
    }
    const body: unknown = await response.json().catch(() => null);
    const ok = typeof body === "object" && body !== null && "ok" in body && body.ok === true;
    if (!ok) console.error("[careers] sheet did not confirm the row");
    return ok;
  } catch (error) {
    console.error(`[careers] sheet ${failureReason(error)} error`);
    return false;
  }
}

async function sendEmail(
  key: string,
  from: string,
  record: ApplicationRecord,
  savedToSheet: boolean,
) {
  const email = buildEmail(record, savedToSheet);
  try {
    const response = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [siteConfig.email],
        reply_to: record.Email,
        subject: email.subject,
        text: email.text,
        html: email.html,
      }),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      cache: "no-store",
    });
    // Status only: the upstream body may echo personal data.
    if (!response.ok) console.error(`[careers] email responded ${response.status}`);
    return response.ok;
  } catch (error) {
    console.error(`[careers] email ${failureReason(error)} error`);
    return false;
  }
}

/**
 * Saves the row, then sends the email (which says whether the row was saved).
 * Success means at least one destination confirmed it has the application,
 * so the applicant never sees success for an application nobody received.
 */
export async function deliverApplication(
  submission: ApplicationSubmission,
  { ip, pageUrl, now = Date.now() }: DeliveryContext,
): Promise<DeliveryResult> {
  if (isLikelySpam(submission, now)) return { ok: true };
  if (!allowSubmission(ip ?? "unknown", now)) return { ok: false };

  const record = buildRecord(submission, pageUrl, now);
  const { sheetUrl, sheetSecret, resendKey, emailFrom } = readSettings();
  if (!(sheetUrl && sheetSecret) && !(resendKey && emailFrom)) {
    if (process.env.NODE_ENV === "production") {
      console.error("[careers] no sheet or email settings; application not delivered.");
      return { ok: false };
    }
    // Development only: show what would be sent.
    console.info("[careers:dev] settings not set; would deliver:", record);
    return { ok: true };
  }

  const savedToSheet =
    sheetUrl && sheetSecret ? await addSheetRow(sheetUrl, sheetSecret, record) : false;
  const emailed =
    resendKey && emailFrom ? await sendEmail(resendKey, emailFrom, record, savedToSheet) : false;
  return { ok: savedToSheet || emailed };
}
