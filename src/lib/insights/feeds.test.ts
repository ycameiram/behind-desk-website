import { describe, expect, it } from "vitest";

import { escapeXml, insightSitemapEntries, insightsRss } from "./feeds";
import { makeInsight } from "./test-fixtures";

const SITE = "https://example.com";

const live = makeInsight({ slug: "live-eor", category: "eor", date: new Date("2026-12-01") });
const updated = makeInsight({
  slug: "live-updated",
  category: "eor",
  date: new Date("2026-11-01"),
  updated: new Date("2026-12-08"),
});
const onlyNews = makeInsight({ slug: "only-news", category: "company" });
const draft = makeInsight({ slug: "draft-talent", category: "talent", draft: true });

const topics = [
  { slug: "eor-and-employment", category: "eor" as const },
  { slug: "outsourcing-and-talent", category: "talent" as const },
  { slug: "company-news", category: "company" as const },
];

describe("insightSitemapEntries", () => {
  const entries = insightSitemapEntries(SITE, [live, updated, onlyNews, draft], topics);
  const urls = entries.map((e) => e.url);

  it("includes published articles with updated || date", () => {
    expect(entries).toContainEqual({ url: `${SITE}/insights/live-eor`, lastModified: live.date });
    expect(entries).toContainEqual({
      url: `${SITE}/insights/live-updated`,
      lastModified: new Date("2026-12-08"),
    });
  });

  it("never includes drafts", () => {
    expect(urls).not.toContain(`${SITE}/insights/draft-talent`);
  });

  it("includes only topics with enough published articles, dated by their newest change", () => {
    expect(entries).toContainEqual({
      url: `${SITE}/insights/topic/eor-and-employment`,
      lastModified: new Date("2026-12-08"),
    });
    // talent has only a draft; company has one article, too few for its own page in search.
    expect(urls).toContain(`${SITE}/insights/only-news`);
    expect(urls).not.toContain(`${SITE}/insights/topic/outsourcing-and-talent`);
    expect(urls).not.toContain(`${SITE}/insights/topic/company-news`);
  });

  it("is empty when nothing is published", () => {
    expect(insightSitemapEntries(SITE, [draft], topics)).toEqual([]);
  });
});

describe("insightsRss", () => {
  const rss = (posts = [live, updated, draft]) =>
    insightsRss({
      title: "Insights & news",
      description: "Guides <for> teams",
      siteUrl: SITE,
      categoryLabel: (c) => (c === "eor" ? "EOR & employment" : c),
      posts,
    });

  it("is RSS 2.0 with an atom self link and escaped channel text", () => {
    const xml = rss();
    expect(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>')).toBe(true);
    expect(xml).toContain('<rss version="2.0"');
    expect(xml).toContain(`<atom:link href="${SITE}/insights/rss.xml" rel="self"`);
    expect(xml).toContain("<title>Insights &amp; news</title>");
    expect(xml).toContain("<description>Guides &lt;for&gt; teams</description>");
    expect(xml).toContain(`<link>${SITE}/insights</link>`);
  });

  it("lists published items newest first with absolute links and RFC 822 dates", () => {
    const xml = rss();
    expect(xml).not.toContain("draft-talent");
    expect(xml.indexOf("live-eor")).toBeLessThan(xml.indexOf("live-updated"));
    expect(xml).toContain(`<guid isPermaLink="true">${SITE}/insights/live-eor</guid>`);
    expect(xml).toContain(`<pubDate>${live.date.toUTCString()}</pubDate>`);
    expect(xml).toContain("<category>EOR &amp; employment</category>");
    expect(xml).toContain(`<lastBuildDate>${new Date("2026-12-08").toUTCString()}</lastBuildDate>`);
  });

  it("is a valid empty channel when nothing is published", () => {
    const xml = rss([draft]);
    expect(xml).not.toContain("<item>");
    expect(xml).not.toContain("lastBuildDate");
    expect(xml).toContain("</channel>");
  });
});

describe("escapeXml", () => {
  it("escapes the five XML special characters", () => {
    expect(escapeXml(`a & b < c > "d" 'e'`)).toBe(
      "a &amp; b &lt; c &gt; &quot;d&quot; &apos;e&apos;",
    );
  });
});
