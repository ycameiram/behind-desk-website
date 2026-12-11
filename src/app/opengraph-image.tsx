import { ImageResponse } from "next/og";

import { siteConfig } from "@/config/site";

export const alt = siteConfig.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Default Open Graph image. TODO: replace with the designed OG artwork. */
export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 80,
        background: "#0B1F3A",
        color: "#FFFFFF",
      }}
    >
      <div style={{ width: 96, height: 6, background: "#C6A15B", marginBottom: 40 }} />
      <div style={{ fontSize: 76, fontWeight: 600, lineHeight: 1.05 }}>{siteConfig.name}</div>
      <div style={{ fontSize: 32, marginTop: 24, color: "rgba(255,255,255,0.8)", maxWidth: 900 }}>
        Employer of Record and talent solutions in the Philippines
      </div>
    </div>,
    size,
  );
}
