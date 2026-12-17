import { describe, expect, it } from "vitest";

import { dayPosition, workingBlocks, zoneOffset } from "./working-hours";

const december = Date.UTC(2026, 11, 17, 4, 0); // noon in Manila
const july = Date.UTC(2026, 6, 17, 4, 0);

describe("zoneOffset", () => {
  it("follows daylight saving", () => {
    expect(zoneOffset("Asia/Manila", december)).toBe(8);
    expect(zoneOffset("Australia/Sydney", december)).toBe(11);
    expect(zoneOffset("Australia/Sydney", july)).toBe(10);
    expect(zoneOffset("America/New_York", december)).toBe(-5);
    expect(zoneOffset("America/New_York", july)).toBe(-4);
  });
});

describe("workingBlocks", () => {
  it("is one block from 9 to 5 for Manila itself", () => {
    expect(workingBlocks("Asia/Manila", december)).toEqual([{ start: 9 / 24, width: 8 / 24 }]);
  });

  it("splits a day that runs past midnight in Manila", () => {
    // New York 9 am to 5 pm is 10 pm to 6 am in Manila.
    expect(workingBlocks("America/New_York", december)).toEqual([
      { start: 22 / 24, width: 2 / 24 },
      { start: 0, width: 6 / 24 },
    ]);
  });

  it("always adds up to eight hours", () => {
    for (const zone of ["Europe/London", "America/Toronto", "Australia/Sydney", "Asia/Kolkata"]) {
      const total = workingBlocks(zone, december).reduce((sum, block) => sum + block.width, 0);
      expect(total * 24).toBeCloseTo(8);
    }
  });
});

describe("dayPosition", () => {
  it("is halfway at noon in Manila", () => {
    expect(dayPosition(december)).toBe(0.5);
  });
});
