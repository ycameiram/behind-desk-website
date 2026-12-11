import { type NextRequest, NextResponse } from "next/server";

import { isTopicSlug } from "@/lib/insights/queries";
import {
  INSIGHT_NOT_FOUND_PATH,
  isInsightRequestAllowed,
  parsePublishedSlugs,
} from "@/lib/insights/visibility";

/** Inlined at build time by next.config.ts (`env`). */
const published = parsePublishedSlugs(process.env.INSIGHTS_PUBLISHED_SLUGS);

/**
 * Real 404s for insight URLs that don't exist: drafts and unknown slugs in
 * production, unknown topics everywhere. The page's own notFound() would
 * stream after the shell with a 200 (Cache Components), so the check runs
 * here, before rendering, and rewrites to src/app/insights/missing (a
 * prerendered 404 that renders app/not-found.tsx).
 */
export function proxy(request: NextRequest) {
  const allowed = isInsightRequestAllowed(request.nextUrl.pathname, {
    production: process.env.NODE_ENV === "production",
    published,
    isTopic: isTopicSlug,
  });
  if (allowed) return NextResponse.next();
  return NextResponse.rewrite(new URL(INSIGHT_NOT_FOUND_PATH, request.url));
}

export const config = {
  matcher: ["/insights/:slug", "/insights/topic/:topic"],
};
