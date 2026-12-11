import type { Metadata, ResolvedMetadata, ResolvingMetadata } from "next";

import { siteConfig } from "@/config/site";

/**
 * Fallback for the site-wide Open Graph image (src/app/opengraph-image.tsx),
 * used only if the parent metadata carries no image.
 */
export const defaultOgImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: siteConfig.name,
} as const;

type OgImages = NonNullable<NonNullable<Metadata["openGraph"]>["images"]>;

/**
 * The site OG image as Next resolved it for the root segment, including the
 * content-hash query (`/opengraph-image?<hash>`) that busts social caches
 * when the image changes. Pass `generateMetadata`'s `parent` (awaited or not).
 */
export async function inheritedOgImages(
  parent: ResolvingMetadata | ResolvedMetadata,
): Promise<OgImages> {
  const images = (await parent).openGraph?.images;
  return images && images.length > 0 ? images : [defaultOgImage];
}

type PageSocialInput = {
  title: string;
  description: string;
};

/**
 * Page-level `openGraph`. Next replaces nested metadata fields rather than
 * merging them, so this restores the root layout's defaults (type,
 * siteName, locale) and the site image alongside the page's own fields.
 */
export function pageOpenGraph({
  title,
  description,
  path,
  images,
}: PageSocialInput & {
  /** Route path, resolved against metadataBase (e.g. "/about"). */
  path: string;
  /** From `inheritedOgImages(parent)`. */
  images: OgImages;
}): NonNullable<Metadata["openGraph"]> {
  return {
    type: "website",
    siteName: siteConfig.name,
    locale: "en",
    title,
    description,
    url: path,
    images,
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
