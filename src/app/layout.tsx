import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata, Viewport } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { HeaderScrollProvider } from "@/components/layout/header-scroll";
import { MotionProvider } from "@/components/motion/motion-provider";
import { siteConfig } from "@/config/site";

import "./globals.css";

/**
 * Source Serif 4 as a variable font so the optical-size (opsz) axis is
 * available. next/font only allows `axes` with variable weight; the file
 * covers the 400/500/600 weights we use.
 */
const serif = Source_Serif_4({
  subsets: ["latin"],
  weight: "variable",
  axes: ["opsz"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-serif",
});

/** Inter variable (covers 400–700 in a single file). */
const sans = Inter({
  subsets: ["latin"],
  weight: "variable",
  display: "swap",
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    // Fallback only: every page sets its own title (home: src/content/home.ts).
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    url: "/",
    locale: "en",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#0B1F3A",
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.name,
  url: siteConfig.url,
  logo: `${siteConfig.url}${siteConfig.logo}`,
  email: siteConfig.email,
  description: siteConfig.description,
  areaServed: siteConfig.servedCountries.map((c) => ({ "@type": "Country", name: c.name })),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <script
          type="application/ld+json"
          // JSON-LD from static config; `<` is escaped to prevent breaking out of the tag.
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <MotionProvider>
          <HeaderScrollProvider>
            <Header />
            <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
              {children}
            </main>
            <Footer />
          </HeaderScrollProvider>
        </MotionProvider>
        {/* These scripts only exist on Vercel; skip them elsewhere so the
            console stays clean on other hosts and local production runs. */}
        {process.env.VERCEL ? (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        ) : null}
      </body>
    </html>
  );
}
