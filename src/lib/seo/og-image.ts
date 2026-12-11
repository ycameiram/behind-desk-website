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
