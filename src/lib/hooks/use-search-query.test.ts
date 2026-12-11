import { describe, expect, it } from "vitest";

import { searchHref } from "./use-search-query";

describe("searchHref", () => {
  it("adds an encoded ?q= for a query", () => {
    expect(searchHref("/insights", "13th-month pay")).toBe("/insights?q=13th-month+pay");
  });

  it("drops the param for an empty or blank query", () => {
    expect(searchHref("/insights/topic/company-news", "")).toBe("/insights/topic/company-news");
    expect(searchHref("/insights", "   ")).toBe("/insights");
  });
});
