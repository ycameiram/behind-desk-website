/**
 * Which page an enquiry came from, for anonymous counts only (SEO plan, page
 * audit). It is kept in memory while the tab is open: nothing is stored on the
 * visitor's device, and it is never sent with their name or message.
 */

/** Steps on the way to an enquiry: the page before them is the one that counts. */
const STEPS = ["/contact", "/privacy", "/terms", "/security"];

let lastPage: string | null = null;

/** Call on every page view. */
export function notePage(path: string): void {
  if (!STEPS.includes(path)) lastPage = path;
}

type Visit = { path: string; lastPage: string | null; referrer: string; origin: string };

/**
 * The page itself, or for a step, the page before it. The referrer covers a
 * contact page opened in a new tab; another site's address is never used.
 */
export function resolveEnquiryPage({ path, lastPage, referrer, origin }: Visit): string {
  if (!STEPS.includes(path)) return path;
  if (lastPage) return lastPage;
  if (URL.canParse(referrer)) {
    const from = new URL(referrer);
    if (from.origin === origin && !STEPS.includes(from.pathname)) return from.pathname;
  }
  return path;
}

/** Browser only: call it from an event, not while rendering. */
export function enquiryPage(): string {
  const { origin, pathname: path } = window.location;
  return resolveEnquiryPage({ path, lastPage, referrer: document.referrer, origin });
}

export type ContactLinks = { callUrl: string; email: string };

/** What a link does, if it starts an enquiry: books a call or emails us. */
export function contactWay(href: string, { callUrl, email }: ContactLinks): "call" | "email" | null {
  if (href.startsWith(callUrl)) return "call";
  if (href.startsWith(`mailto:${email}`)) return "email";
  return null;
}
