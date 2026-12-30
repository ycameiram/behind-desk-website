import { readFileSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { changedUrls, INDEXNOW_KEY, parseSitemap } from "./indexnow.mjs";

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
<url>
<loc>https://example.com</loc>
<lastmod>2026-12-17</lastmod>
</url>
<url><loc>https://example.com/no-date</loc></url>
</urlset>`;

describe("IndexNow", () => {
  it("serves its key from public/, as the protocol needs", () => {
    expect(INDEXNOW_KEY).toMatch(/^[0-9a-f]{8,128}$/);
    const file = path.join(process.cwd(), "public", `${INDEXNOW_KEY}.txt`);
    expect(readFileSync(file, "utf8").trim()).toBe(INDEXNOW_KEY);
  });

  it("reads addresses and dates from a sitemap", () => {
    expect(parseSitemap(sitemap)).toEqual({
      "https://example.com": "2026-12-17",
      "https://example.com/no-date": "",
    });
  });

  it("lists new, changed and removed pages, and leaves the rest out", () => {
    const before = { same: "2026-12-01", edited: "2026-12-01", gone: "2026-12-01" };
    const after = { same: "2026-12-01", edited: "2026-12-30", added: "2026-12-30" };
    expect(changedUrls(before, after)).toEqual(["edited", "added", "gone"]);
  });

  it("sends everything the first time and nothing when nothing changed", () => {
    const current = parseSitemap(sitemap);
    expect(changedUrls({}, current)).toHaveLength(2);
    expect(changedUrls(current, current)).toEqual([]);
  });
});
