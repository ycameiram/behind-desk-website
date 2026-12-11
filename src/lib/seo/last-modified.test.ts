import { describe, expect, it } from "vitest";

import { listingLastModified } from "./last-modified";

describe("listingLastModified", () => {
  it("keeps the page's own date when there are no items", () => {
    expect(listingLastModified("2026-12-10")).toBe("2026-12-10");
  });

  it("keeps the page's own date when the newest item is not later", () => {
    expect(listingLastModified("2026-12-10", new Date("2026-12-10"))).toBe("2026-12-10");
    expect(listingLastModified("2026-12-10", new Date("2026-11-02"))).toBe("2026-12-10");
  });

  it("uses the newest item's date when it is later", () => {
    const newer = new Date("2027-01-15");
    expect(listingLastModified("2026-12-10", newer)).toBe(newer);
  });
});
