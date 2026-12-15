import type { Metadata } from "next";

/**
 * Every site icon. The browser tab icons follow light and dark mode; each is
 * a complete tile, so it stays readable if a browser shows the "wrong" one
 * (custom themes, incognito windows, browsers that ignore `media`).
 *
 * Declare icons here, not as files in src/app: Next.js ignores icon files
 * there once `metadata.icons` is set, so they would silently do nothing.
 * public/favicon.ico is the fallback for anything requesting /favicon.ico.
 */
export const siteIcons = {
  icon: [
    {
      url: "/brand/icon-light.png",
      type: "image/png",
      sizes: "192x192",
      media: "(prefers-color-scheme: light)",
    },
    {
      url: "/brand/icon-dark.png",
      type: "image/png",
      sizes: "192x192",
      media: "(prefers-color-scheme: dark)",
    },
  ],
  /** iOS home screen; iOS has no light/dark switch for these. */
  apple: [{ url: "/brand/apple-icon.png", type: "image/png", sizes: "180x180" }],
} satisfies Metadata["icons"];
