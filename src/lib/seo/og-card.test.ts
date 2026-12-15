import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { ogCards } from "@/content/shared/og";

import { ogHost, ogTitleSize } from "./og-card";

const APP_DIR = path.join(process.cwd(), "src", "app");

function pageFiles(dir = APP_DIR): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) return pageFiles(full);
    return name === "page.tsx" ? [full] : [];
  });
}

describe("ogCard helpers", () => {
  it("shows the bare host in the card footer", () => {
    expect(ogHost("https://behinddeskglobal.com")).toBe("behinddeskglobal.com");
    expect(ogHost("https://www.behinddeskglobal.com")).toBe("behinddeskglobal.com");
  });

  it("steps the title size down for long titles", () => {
    expect(ogTitleSize("Contact")).toBe(68);
    expect(ogTitleSize("x".repeat(50))).toBe(60);
    expect(ogTitleSize("x".repeat(80))).toBe(52);
  });
});

describe("share cards", () => {
  it("every page using pageMetadata has its own opengraph-image.tsx", () => {
    // pageMetadata leaves og:image to the route's file; without one the page
    // would have no share image at all.
    const missing = pageFiles()
      .filter((file) => readFileSync(file, "utf8").includes("pageMetadata("))
      .map((file) => path.dirname(file))
      .filter((dir) => !existsSync(path.join(dir, "opengraph-image.tsx")))
      .map((dir) => path.relative(APP_DIR, dir) || "/");
    expect(missing).toEqual([]);
  });

  it("every card has an eyebrow and a title", () => {
    for (const card of Object.values(ogCards)) {
      expect(card.eyebrow.length).toBeGreaterThan(0);
      expect(card.title.length).toBeGreaterThan(0);
    }
  });
});
