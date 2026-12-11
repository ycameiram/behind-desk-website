import { type NextRequest, NextResponse } from "next/server";

import { isTopicSlug } from "@/lib/insights/queries";
import { isInsightRequestAllowed, parsePublishedSlugs } from "@/lib/insights/visibility";

/** Inlined at build time by next.config.ts (`env`). */
const published = parsePublishedSlugs(process.env.INSIGHTS_PUBLISHED_SLUGS);

/**
 * Real 404s for insight URLs that don't exist: drafts and unknown slugs in
 * production, unknown topics everywhere. The page's own notFound() would
 * stream after the shell with a 200 (Cache Components), so the check runs
 * here, before rendering. Rewrites to a path no route matches, which
 * renders app/not-found.tsx with a 404 status.
 */
export function proxy(request: NextRequest) {
  const allowed = isInsightRequestAllowed(request.nextUrl.pathname, {
    production: process.env.NODE_ENV === "production",
    published,
    isTopic: isTopicSlug,
  });
  if (allowed) return NextResponse.next();
  return NextResponse.rewrite(new URL("/_insight-not-found", request.url));
}

export const config = {
  matcher: ["/insights/:slug", "/insights/topic/:topic"],
};
