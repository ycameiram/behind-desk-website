import type { Metadata } from "next";

import { siteConfig } from "@/config/site";

/**
 * The site-wide Open Graph image (src/app/opengraph-image.tsx). A page that
 * sets its own `openGraph` replaces the root one wholesale, which drops the
 * file-based image, so such pages pass this back in explicitly.
 */
export const defaultOgImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: siteConfig.name,
} as const;

type PageSocialInput = {
  title: string;
  description: string;
  /** Route path, resolved against metadataBase (e.g. "/about"). */
  path: string;
};

/**
 * Page-level `openGraph`: the root layout's defaults (type, siteName,
 * locale) plus the site image, since Next replaces nested metadata fields
 * rather than merging them.
 */
export function pageOpenGraph({
  title,
  description,
  path,
}: PageSocialInput): NonNullable<Metadata["openGraph"]> {
  return {
    type: "website",
    siteName: siteConfig.name,
    locale: "en",
    title,
    description,
    url: path,
    images: [defaultOgImage],
  };
}

/** Page-level `twitter` card with the site image. */
export function pageTwitter({
  title,
  description,
}: Omit<PageSocialInput, "path">): NonNullable<Metadata["twitter"]> {
  return {
    card: "summary_large_image",
    title,
    description,
    images: [defaultOgImage],
  };
}
