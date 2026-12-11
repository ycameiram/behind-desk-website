"use server";

import { headers } from "next/headers";

import { deliverContact, isLikelySpam } from "@/lib/contact/deliver";
import { contactSchema, type ContactField } from "@/lib/contact/schema";

export type ContactFieldErrors = Partial<Record<ContactField, string>>;

export type ContactActionResult =
  | { status: "success" }
  | { status: "invalid"; fieldErrors: ContactFieldErrors }
  | { status: "error" };

/** Only an http(s) page URL, without its #fragment, at most 2048 characters. */
function cleanPageUrl(value: unknown): string | null {
  if (typeof value !== "string" || value.length > 2048) return null;
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    url.hash = "";
    return url.toString();
  } catch {
    return null;
  }
}

function clientIp(list: Headers): string | null {
  const forwarded = list.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || list.get("x-real-ip") || null;
}

/**
 * Contact form submit. Re-validates everything the client sent (the client
 * check is only for convenience) and reports success ONLY when the webhook
 * confirmed delivery, or for spam, which is silently dropped.
 */
export async function submitContact(
  values: unknown,
  context: { pageUrl?: unknown } = {},
): Promise<ContactActionResult> {
  const now = Date.now();
  const raw = typeof values === "object" && values !== null ? values : {};
  if (isLikelySpam(raw, now)) return { status: "success" };

  const parsed = contactSchema.safeParse(values);
  if (!parsed.success) {
    const fieldErrors: ContactFieldErrors = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0];
      if (typeof field === "string") fieldErrors[field as ContactField] ??= issue.message;
    }
    return { status: "invalid", fieldErrors };
  }

  const result = await deliverContact(parsed.data, {
    ip: clientIp(await headers()),
    pageUrl: cleanPageUrl(context.pageUrl),
    now,
  });
  return result.ok ? { status: "success" } : { status: "error" };
}
