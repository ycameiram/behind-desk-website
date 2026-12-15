import type { Metadata } from "next";

import { siteConfig } from "@/config/site";

type PageSocialInput = {
  title: string;
  description: string;
};

/**
 * Page-level `openGraph`. Next replaces nested metadata fields rather than
 * merging them, so this restores the root layout's defaults (type,
 * siteName, locale) alongside the page's own fields. No `images`: each
 * route's opengraph-image.tsx supplies og:image (src/lib/seo/og-card.tsx),
 * and explicit images would override that file.
 */
export function pageOpenGraph({
  title,
  description,
  path,
}: PageSocialInput & {
  /** Route path, resolved against metadataBase (e.g. "/about"). */
  path: string;
}): NonNullable<Metadata["openGraph"]> {
  return {
    type: "website",
    siteName: siteConfig.name,
    locale: "en",
    title,
    description,
    url: path,
  };
}

/**
 * Page-level `twitter` card. No `images` on purpose: Next then fills them
 * from `openGraph.images`, hash query included.
 */
export function pageTwitter({
  title,
  description,
}: PageSocialInput): NonNullable<Metadata["twitter"]> {
  return { card: "summary_large_image", title, description };
}
