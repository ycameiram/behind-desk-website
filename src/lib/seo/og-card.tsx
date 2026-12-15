import { readFile } from "node:fs/promises";
import path from "node:path";

import { ImageResponse } from "next/og";

import { siteConfig } from "@/config/site";

/** Open Graph image size: what LinkedIn, Facebook, X and Slack expect. */
export const OG_SIZE = { width: 1200, height: 630 } as const;
export const OG_CONTENT_TYPE = "image/png";

/**
 * Brand colours for the share cards. Satori (ImageResponse) cannot read
 * CSS variables, so these mirror the tokens in src/app/globals.css:
 * --color-navy, --color-gold and white text on navy.
 */
const colors = {
  navy: "#0B1F3A",
  gold: "#C6A15B",
  white: "#FFFFFF",
  body: "rgba(255,255,255,0.8)",
  dim: "rgba(255,255,255,0.6)",
  line: "rgba(255,255,255,0.14)",
} as const;

export type OgCardInput = {
  /** Small gold label above the title, e.g. "Employer of Record". */
  eyebrow: string;
  title: string;
  /** One or two sentences under the title (usually the meta description). */
  description?: string;
};

/** The light logo as a data URI (cached: file reads would block prerendering). */
async function logoDataUri(): Promise<string> {
  "use cache";
  const svg = await readFile(path.join(process.cwd(), "public", siteConfig.logoLight));
  return `data:image/svg+xml;base64,${svg.toString("base64")}`;
}

/** Bare host for the card footer, e.g. "behinddeskglobal.com". */
export function ogHost(url: string = siteConfig.url): string {
  return url.replace(/^https?:\/\//, "").replace(/^www\./, "");
}

/** Title size steps down for long titles so they stay within three lines. */
export function ogTitleSize(title: string): number {
  if (title.length > 70) return 52;
  if (title.length > 45) return 60;
  return 68;
}

/**
 * The one share-card design used by every page: navy, gold rule, gold
 * eyebrow, title, optional description, and the light logo with the
 * domain along the bottom. Each route's opengraph-image.tsx calls this
 * with its own copy (src/content/shared/og.ts).
 */
export async function ogCard({ eyebrow, title, description }: OgCardInput) {
  const logoSrc = await logoDataUri();
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 80px 56px",
        background: colors.navy,
        color: colors.white,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ width: 96, height: 6, background: colors.gold, marginBottom: 36 }} />
        <div
          style={{
            fontSize: 24,
            fontWeight: 600,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: colors.gold,
          }}
        >
          {eyebrow}
        </div>
        <div
          style={{
            fontSize: ogTitleSize(title),
            fontWeight: 600,
            lineHeight: 1.08,
            marginTop: 22,
            maxWidth: 1020,
          }}
        >
          {title}
        </div>
        {description ? (
          <div
            style={{
              fontSize: 28,
              lineHeight: 1.4,
              marginTop: 26,
              maxWidth: 980,
              color: colors.body,
            }}
          >
            {description}
          </div>
        ) : null}
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderTop: `1px solid ${colors.line}`,
          paddingTop: 28,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- Satori renders plain <img> only */}
        <img src={logoSrc} alt="" width={109} height={70} />
        <div style={{ fontSize: 24, color: colors.dim, letterSpacing: 1 }}>{ogHost()}</div>
      </div>
    </div>,
    OG_SIZE,
  );
}
