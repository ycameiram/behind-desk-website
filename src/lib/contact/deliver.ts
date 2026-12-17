/**
 * Contact form delivery: the ONLY place form data leaves the site, and only
 * to the GoHighLevel inbound webhook (docs/design/contact/GHL.md).
 * GHL_WEBHOOK_URL is a server-only secret: never NEXT_PUBLIC_, never sent to
 * the browser, never logged. Personal data is never logged in production.
 */
import "server-only";

import { contactTopics } from "@/content/contact";
import type { ContactSubmission } from "@/lib/contact/schema";

export type DeliveryResult = { ok: boolean };

export type DeliveryContext = {
  /** Client IP (first x-forwarded-for entry); null when unknown. */
  ip: string | null;
  /** The page the form was sent from, for UTMs and GHL attribution. */
  pageUrl: string | null;
  /** Epoch ms; injectable for tests. */
  now?: number;
};

/** Submissions faster than this are bots: people take longer to type. */
export const MIN_FILL_MS = 3000;
export const REQUEST_TIMEOUT_MS = 8000;

/* ----------------------------------------------------------------------------
 * Spam: the honeypot and the too-fast check. These are the only cases that
 * answer "ok" without delivering, so a bot learns nothing.
 * -------------------------------------------------------------------------- */

export function isLikelySpam(
  input: { website?: unknown; startedAt?: unknown },
  now: number,
): boolean {
  if (typeof input.website === "string" && input.website.length > 0) return true;
  if (typeof input.startedAt !== "number" || !Number.isFinite(input.startedAt)) return false;
  return now - input.startedAt < MIN_FILL_MS;
}

/* ----------------------------------------------------------------------------
 * Rate limit: 5 submissions per IP per 10 minutes.
 * In-memory, so it is PER INSTANCE ONLY: each serverless instance keeps its
 * own counts and they reset on cold start. Enough to stop a single noisy
 * client; use a shared store (e.g. Upstash) if abuse ever needs more.
 * -------------------------------------------------------------------------- */

export function createRateLimiter({ limit, windowMs }: { limit: number; windowMs: number }) {
  const hits = new Map<string, number[]>();
  return function allow(key: string, now: number): boolean {
    const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
    if (hits.size > 5000) {
      // Keep memory bounded: forget keys with no recent hits.
      for (const [k, times] of hits) if (times.every((t) => now - t >= windowMs)) hits.delete(k);
    }
    if (recent.length >= limit) {
      hits.set(key, recent);
      return false;
    }
    recent.push(now);
    hits.set(key, recent);
    return true;
  };
}

const allowSubmission = createRateLimiter({ limit: 5, windowMs: 10 * 60 * 1000 });

/* ----------------------------------------------------------------------------
 * Payload: flat, so GHL can map each key to a contact field.
 * -------------------------------------------------------------------------- */

export type GhlPayload = {
  source: "website-contact";
  topic: string;
  topicLabel: string;
  name: string;
  firstName: string;
  lastName: string;
  email: string;
  company: string;
  country: string;
  field: string;
  businessType: string;
  tools: string;
  goal: string;
  professionalCountry: string;
  profileUrl: string;
  message: string;
  pageUrl: string;
  submittedAt: string;
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
};

function splitName(name: string): { firstName: string; lastName: string } {
  const space = name.indexOf(" ");
  if (space === -1) return { firstName: name, lastName: "" };
  return { firstName: name.slice(0, space), lastName: name.slice(space + 1).trim() };
}

function readUtms(pageUrl: string | null) {
  let params = new URLSearchParams();
  try {
    if (pageUrl) params = new URL(pageUrl).searchParams;
  } catch {
    // Not a URL: no UTMs.
  }
  return {
    utm_source: params.get("utm_source") ?? "",
    utm_medium: params.get("utm_medium") ?? "",
    utm_campaign: params.get("utm_campaign") ?? "",
  };
}

export function buildPayload(
  submission: ContactSubmission,
  pageUrl: string | null,
  now: number,
): GhlPayload {
  return {
    source: "website-contact",
    topic: submission.topic,
    topicLabel: contactTopics[submission.topic].label,
    name: submission.name,
    ...splitName(submission.name),
    email: submission.email,
    company: submission.company ?? "",
    country: submission.country ?? "",
    field: submission.field ?? "",
    businessType: submission.business ?? "",
    tools: submission.tools ?? "",
    goal: submission.goal ?? "",
    professionalCountry: submission.residence ?? "",
    profileUrl: submission.profileUrl ?? "",
    message: submission.message,
    pageUrl: pageUrl ?? "",
    submittedAt: new Date(now).toISOString(),
    ...readUtms(pageUrl),
  };
}

/* ----------------------------------------------------------------------------
 * Delivery
 * -------------------------------------------------------------------------- */

export async function deliverContact(
  submission: ContactSubmission,
  { ip, pageUrl, now = Date.now() }: DeliveryContext,
): Promise<DeliveryResult> {
  if (isLikelySpam(submission, now)) return { ok: true };
  if (!allowSubmission(ip ?? "unknown", now)) return { ok: false };

  const payload = buildPayload(submission, pageUrl, now);
  const production = process.env.NODE_ENV === "production";
  const webhookUrl = process.env.GHL_WEBHOOK_URL;

  if (!webhookUrl) {
    if (production) {
      console.error("[contact] GHL_WEBHOOK_URL is not set; message not delivered.");
      return { ok: false };
    }
    // Development only: show what would be sent.
    console.info("[contact:dev] GHL_WEBHOOK_URL not set; would deliver:", payload);
    return { ok: true };
  }

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      cache: "no-store",
    });
    if (!response.ok) {
      // Status only: the upstream body may echo personal data.
      console.error(`[contact] webhook responded ${response.status}`);
      return { ok: false };
    }
    return { ok: true };
  } catch (error) {
    const reason = error instanceof Error && error.name === "TimeoutError" ? "timeout" : "network";
    console.error(`[contact] webhook ${reason} error`);
    return { ok: false };
  }
}
