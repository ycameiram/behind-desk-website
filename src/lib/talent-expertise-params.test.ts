import { describe, expect, it } from "vitest";

import { expertiseFunctions } from "@/content/shared/expertise";
import {
  filterExpertise,
  parseExpertiseFilter,
  serializeExpertiseFilter,
} from "@/lib/talent-expertise-params";

describe("parseExpertiseFilter", () => {
  it("accepts the three groups", () => {
    expect(parseExpertiseFilter(new URLSearchParams("function=tech"))).toBe("tech");
    expect(parseExpertiseFilter(new URLSearchParams("function=admin"))).toBe("admin");
    expect(parseExpertiseFilter(new URLSearchParams("function=growth"))).toBe("growth");
  });

  it("falls back to all when missing or invalid", () => {
    expect(parseExpertiseFilter(new URLSearchParams(""))).toBe("all");
    expect(parseExpertiseFilter(new URLSearchParams("function=everything"))).toBe("all");
    expect(parseExpertiseFilter(new URLSearchParams("function=all"))).toBe("all");
  });
});

describe("serializeExpertiseFilter", () => {
  it("omits the default and round-trips the rest", () => {
    expect(serializeExpertiseFilter("all")).toBe("");
    for (const filter of ["tech", "admin", "growth"] as const) {
      const qs = serializeExpertiseFilter(filter);
      expect(qs).toBe(`function=${filter}`);
      expect(parseExpertiseFilter(new URLSearchParams(qs))).toBe(filter);
    }
  });
});

describe("filterExpertise over the shared content", () => {
  it("shows all eight functions by default", () => {
    expect(filterExpertise(expertiseFunctions, "all")).toHaveLength(8);
  });

  it("splits the groups as designed (2 tech / 3 admin / 3 growth)", () => {
    expect(filterExpertise(expertiseFunctions, "tech")).toHaveLength(2);
    expect(filterExpertise(expertiseFunctions, "admin")).toHaveLength(3);
    expect(filterExpertise(expertiseFunctions, "growth")).toHaveLength(3);
  });

  it("keeps content order", () => {
    const admin = filterExpertise(expertiseFunctions, "admin");
    expect(admin.map((fn) => fn.title)).toEqual([
      "Healthcare Administration & Support",
      "Financial Planning, Accounting & Insurance",
      "Business Operations & Administrative",
    ]);
  });
});
