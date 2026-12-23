/**
 * Request details the form server actions pass on with a submission.
 * Shared by the contact form and the careers application.
 */

/** Only an http(s) page URL, without its #fragment, at most 2048 characters. */
export function cleanPageUrl(value: unknown): string | null {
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

/** The client IP (first x-forwarded-for entry), or null when unknown. */
export function clientIp(list: Headers): string | null {
  const forwarded = list.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || list.get("x-real-ip") || null;
}
