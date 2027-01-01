import { readFileSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { changedUrls, fingerprint, INDEXNOW_KEY, parseSitemap } from "./indexnow.mjs";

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

describe("page fingerprint", () => {
  const page = ({ title = "Employer of Record", description = "We handle payroll.", main = "" }) =>
    `<html><head><title>${title}</title><meta name="description" content="${description}"/></head>
<body><header>Menu</header><main id="content"><h1>Hello<!-- --> there</h1>${main}</main></body></html>`;
  const date = "2027-01-01";
  const original = fingerprint(page({}), date);

  it.each([
    ["title", page({ title: "Employer of Record in the Philippines" }), date],
    ["description", page({ description: "We handle payroll and records." }), date],
    ["text", page({ main: '<p>See our <a href="/b">page</a>.</p>' }), date],
    ["date", page({}), "2027-01-02"],
  ])("changes with the %s", (_what, html, day) => {
    expect(fingerprint(html, day)).not.toBe(original);
  });

  it.each([
    ["scripts and styles", page({ main: "<script>build=2</script><style>p{}</style>" })],
    ["class names", page({}).replace("<h1>", '<h1 class="x-9f2">')],
    ["line breaks", page({}).replace("<h1>", "\n\n  <h1>")],
    ["the menu", page({}).replace("Menu", "New menu")],
  ])("ignores %s, so a rebuild alone sends nothing", (_what, html) => {
    expect(fingerprint(html, date)).toBe(original);
  });

  it("refuses a page it can't read, instead of recording it as sent", () => {
    expect(() => fingerprint("<html><body>Error</body></html>", date)).toThrow(/main/);
  });

  it("sends every page once when the saved record still holds only dates", () => {
    expect(changedUrls({ "/a": date }, { "/a": original })).toEqual(["/a"]);
  });
});
