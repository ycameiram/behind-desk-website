import { readFile } from "node:fs/promises";
import path from "node:path";

import { notFound } from "next/navigation";
import { ImageResponse } from "next/og";

import { siteConfig } from "@/config/site";
import { getInsight } from "@/lib/insights";

export const alt = siteConfig.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The light logo as a data URI (cached: file reads would block prerendering). */
async function logoDataUri(): Promise<string> {
  "use cache";
  const svg = await readFile(path.join(process.cwd(), "public", siteConfig.logoLight));
  return `data:image/svg+xml;base64,${svg.toString("base64")}`;
}

/**
 * Article Open Graph image: navy, gold rule, tag, title, light logo.
 * Fonts follow the root opengraph-image (ImageResponse's default font);
 * Satori needs no CSS variables, so colours are the brand values.
 */
export default async function ArticleOgImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getInsight(slug);
  if (!post) notFound();
  const logoSrc = await logoDataUri();
  const { title, tag } = post.meta;
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 80,
        background: "#0B1F3A",
        color: "#FFFFFF",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ width: 96, height: 6, background: "#C6A15B", marginBottom: 36 }} />
        <div
          style={{
            fontSize: 26,
            fontWeight: 600,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#C6A15B",
          }}
        >
          {tag}
        </div>
        <div
          style={{
            fontSize: title.length > 60 ? 60 : 68,
            fontWeight: 600,
            lineHeight: 1.08,
            marginTop: 24,
            maxWidth: 1000,
          }}
        >
          {title}
        </div>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element -- Satori renders plain <img> */}
      <img src={logoSrc} alt="" width={140} height={90} />
    </div>,
    size,
  );
}
