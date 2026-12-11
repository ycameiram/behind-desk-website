import { describe, expect, it } from "vitest";

import { formatInsightDate, isoDay } from "./format";

describe("insight dates", () => {
  it("formats en-AU as on the boards", () => {
    expect(formatInsightDate(new Date("2026-12-11"))).toBe("11 Dec 2026");
    expect(formatInsightDate(new Date("2026-01-02"))).toBe("2 Jan 2026");
  });

  it("gives the ISO day for <time dateTime>", () => {
    expect(isoDay(new Date("2026-12-11"))).toBe("2026-12-11");
  });
});
