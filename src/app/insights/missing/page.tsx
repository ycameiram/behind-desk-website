import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const metadata: Metadata = { robots: { index: false } };

/**
 * Rewrite target for insight URLs that don't exist (src/proxy.ts). It
 * 404s while prerendering, so the status is a real 404, and it lives
 * under /insights so the header's active link matches the URL the
 * browser hydrates (a root-level target caused a hydration mismatch).
 * "missing" is a reserved article slug.
 */
export default function MissingInsight() {
  notFound();
}
