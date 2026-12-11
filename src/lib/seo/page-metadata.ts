import type { Metadata, ResolvingMetadata } from "next";

import { inheritedOgImages, pageOpenGraph, pageTwitter } from "@/lib/seo/og-image";

type PageMetadataInput = {
  title: string;
  /** Use the title as-is instead of the root "%s | BehindDesk Global" template. */
  absoluteTitle?: boolean;
  description: string;
  /** Route path: canonical and og:url (e.g. "/contact"). */
  path: string;
  robots?: Metadata["robots"];
  /** Extra `<link rel="alternate">` by MIME type, e.g. an RSS feed. */
  alternateTypes?: Record<string, { url: string; title: string }[]>;
};

/**
 * A page's `generateMetadata`: title, description, canonical, plus Open
 * Graph / Twitter with the page's own url, the tab title (root template
 * applied, read from the parent so it is defined once) and the site OG
 * image as Next resolved it, content-hash query included. Awaiting the
 * parent reads no runtime data, so pages still prerender.
 *
 * Usage: `export const generateMetadata = pageMetadata({ ... });`
 */
export function pageMetadata({
  title,
  absoluteTitle = false,
  description,
  path,
  robots,
  alternateTypes,
}: PageMetadataInput) {
  return async function generateMetadata(
    _props: unknown,
    parent: ResolvingMetadata,
  ): Promise<Metadata> {
    const resolvedParent = await parent;
    const template = resolvedParent.title?.template;
    const tabTitle = !absoluteTitle && template ? template.replace("%s", title) : title;
    return {
      title: absoluteTitle ? { absolute: title } : title,
      description,
      alternates: { canonical: path, ...(alternateTypes ? { types: alternateTypes } : {}) },
      ...(robots ? { robots } : {}),
      openGraph: pageOpenGraph({
        title: tabTitle,
        description,
        path,
        images: await inheritedOgImages(resolvedParent),
      }),
      twitter: pageTwitter({ title: tabTitle, description }),
    };
  };
}
