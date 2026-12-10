import { describe, expect, it } from "vitest";

import type { SeasonalMessage } from "@/config/seasonal";

import { getActiveSeasonalMessage, isSeasonalActive, parseManilaDate } from "./seasonal";

const entry: SeasonalMessage = {
  id: "test",
  message: "Test",
  start: "2026-12-22",
  end: "2027-01-01",
  enabled: true,
};

describe("parseManilaDate", () => {
  it("treats date-only start as 00:00 Manila (16:00 UTC the day before)", () => {
    expect(parseManilaDate("2026-12-22").toISOString()).toBe("2026-12-21T16:00:00.000Z");
  });

  it("treats date-only end as the end of that day in Manila", () => {
    expect(parseManilaDate("2027-01-01", true).toISOString()).toBe("2027-01-01T15:59:59.999Z");
  });

  it("accepts a Manila time", () => {
    expect(parseManilaDate("2026-12-22T09:30").toISOString()).toBe("2026-12-22T01:30:00.000Z");
  });

  it("rejects other formats", () => {
    expect(() => parseManilaDate("22/12/2026")).toThrow();
  });
});

describe("isSeasonalActive", () => {
  it("is inactive one millisecond before Manila start", () => {
    expect(isSeasonalActive(entry, new Date("2026-12-21T15:59:59.999Z"))).toBe(false);
  });

  it("is active at Manila start", () => {
    expect(isSeasonalActive(entry, new Date("2026-12-21T16:00:00.000Z"))).toBe(true);
  });

  it("is active at the last moment of the end day and inactive after", () => {
    expect(isSeasonalActive(entry, new Date("2027-01-01T15:59:59.999Z"))).toBe(true);
    expect(isSeasonalActive(entry, new Date("2027-01-01T16:00:00.000Z"))).toBe(false);
  });

  it("is never active when disabled", () => {
    expect(isSeasonalActive({ ...entry, enabled: false }, new Date("2026-12-25T00:00:00Z"))).toBe(
      false,
    );
  });
});

describe("getActiveSeasonalMessage", () => {
  it("returns the first active entry or null", () => {
    const later = { ...entry, id: "later", start: "2027-02-01", end: "2027-02-14" };
    const now = new Date("2026-12-25T00:00:00Z");
    expect(getActiveSeasonalMessage(now, [later, entry])?.id).toBe("test");
    expect(getActiveSeasonalMessage(new Date("2026-06-01T00:00:00Z"), [later, entry])).toBeNull();
  });
});
