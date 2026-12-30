import { describe, expect, it } from "vitest";

import { insightTopics } from "@/content/insights";

import {
  featuredInsight,
  insightsBySlugs,
  insightsByTopic,
  isTopicSearchable,
  relatedInsights,
  searchInsights,
  topicCounts,
  topicForCategory,
  topicForSlug,
  visibleInsights,
} from "./queries";
import { makeInsight } from "./test-fixtures";

const list = [
  makeInsight({ slug: "old-eor", category: "eor", date: new Date("2026-11-01") }),
  makeInsight({ slug: "new-eor", category: "eor", date: new Date("2026-12-05") }),
  makeInsight({ slug: "auto", category: "automation", date: new Date("2026-12-09") }),
  makeInsight({
    slug: "draft-talent",
    category: "talent",
    date: new Date("2026-12-10"),
    draft: true,
  }),
];

describe("insightsBySlugs", () => {
  it("keeps the given order and skips slugs that are not in the list", () => {
    expect(insightsBySlugs(list, ["auto", "missing", "old-eor"]).map((p) => p.slug)).toEqual([
      "auto",
      "old-eor",
    ]);
  });
});

describe("visibility", () => {
  it("hides drafts in production mode and sorts newest first", () => {
    expect(visibleInsights(list, false).map((p) => p.slug)).toEqual(["auto", "new-eor", "old-eor"]);
  });

  it("includes drafts in development mode", () => {
    expect(visibleInsights(list, true)[0].slug).toBe("draft-talent");
  });

  it("counts per topic, zero included", () => {
    expect(topicCounts(visibleInsights(list, false))).toEqual({
      eor: 2,
      talent: 0,
      automation: 1,
      company: 0,
    });
  });

  it("shows a topic to search engines from its second article", () => {
    expect([0, 1, 2, 3].map(isTopicSearchable)).toEqual([false, false, true, true]);
  });

  it("filters by topic, newest first", () => {
    expect(insightsByTopic(list, "eor").map((p) => p.slug)).toEqual(["new-eor", "old-eor"]);
  });
});

describe("featured", () => {
  it("picks the newest featured article", () => {
    const withFeatured = [
      ...list,
      makeInsight({ slug: "feat-old", featured: true, date: new Date("2026-10-01") }),
      makeInsight({ slug: "feat-new", featured: true, date: new Date("2026-10-02") }),
    ];
    expect(featuredInsight(withFeatured)?.slug).toBe("feat-new");
  });

  it("falls back to the newest article", () => {
    expect(featuredInsight(visibleInsights(list, false))?.slug).toBe("auto");
  });
});

describe("related", () => {
  const pool = [
    makeInsight({ slug: "a", category: "eor", related: ["z"], date: new Date("2026-12-01") }),
    makeInsight({ slug: "b", category: "eor", date: new Date("2026-12-02") }),
    makeInsight({ slug: "c", category: "eor", date: new Date("2026-12-03") }),
    makeInsight({ slug: "z", category: "company", date: new Date("2026-11-01") }),
    makeInsight({ slug: "y", category: "talent", date: new Date("2026-12-20") }),
  ];

  it("lists related slugs first, then the same category (newest first)", () => {
    expect(relatedInsights(pool, "a", 3).map((p) => p.slug)).toEqual(["z", "c", "b"]);
  });

  it("falls back to any category, and skips listed slugs that are not visible", () => {
    const visible = pool.filter((p) => p.slug !== "z");
    expect(relatedInsights(visible, "a", 3).map((p) => p.slug)).toEqual(["c", "b", "y"]);
  });

  it("never returns the article itself and defaults to two", () => {
    const result = relatedInsights(pool, "b");
    expect(result).toHaveLength(2);
    expect(result.map((p) => p.slug)).not.toContain("b");
  });

  it("returns nothing for an unknown slug", () => {
    expect(relatedInsights(pool, "missing")).toEqual([]);
  });
});

describe("search", () => {
  const items = [
    makeInsight({ slug: "pay", title: "13th-month pay explained", tag: "Pay & benefits" }),
    makeInsight({ slug: "crm", title: "Five workflows", excerpt: "Start with your CRM." }),
    makeInsight({ slug: "case", title: "A case", tag: "Case law" }),
  ];

  it("matches title, excerpt and tag case-insensitively", () => {
    expect(searchInsights(items, "13TH-MONTH").map((p) => p.slug)).toEqual(["pay"]);
    expect(searchInsights(items, "crm").map((p) => p.slug)).toEqual(["crm"]);
    expect(searchInsights(items, "case LAW").map((p) => p.slug)).toEqual(["case"]);
  });

  it("keeps everything for an empty or blank query, nothing for a miss", () => {
    expect(searchInsights(items, "  ")).toHaveLength(3);
    expect(searchInsights(items, "zzz")).toEqual([]);
  });
});

describe("topics", () => {
  it.each(insightTopics.map((t) => [t.category, t.slug] as const))(
    "%s round-trips through its slug %s",
    (category, slug) => {
      expect(topicForCategory(category).slug).toBe(slug);
      expect(topicForSlug(slug)?.category).toBe(category);
    },
  );

  it("rejects an unknown slug", () => {
    expect(topicForSlug("eor")).toBeUndefined();
  });
});
