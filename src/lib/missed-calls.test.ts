import { describe, expect, it } from "vitest";

import {
  aboutMoney,
  exactMoney,
  formatCount,
  missedCallSum,
  outOfHundred,
  parseAmount,
} from "./missed-calls";

const example = { missed: 8, later: 5, book: 4, value: 60, weeks: 48 };

describe("missedCallSum", () => {
  it("works through the example on the page", () => {
    const sum = missedCallSum(example);
    expect(sum.calls).toBe(384);
    expect(sum.neverReached).toBe(192);
    expect(sum.bookings).toBeCloseTo(76.8);
    expect(sum.year).toBeCloseTo(4608);
  });

  it("costs nothing when everyone is reached later, nobody books, or no calls are missed", () => {
    expect(missedCallSum({ ...example, later: 10 }).year).toBe(0);
    expect(missedCallSum({ ...example, book: 0 }).year).toBe(0);
    expect(missedCallSum({ ...example, missed: 0 }).year).toBe(0);
  });

  it("counts every booking when nobody is reached later", () => {
    expect(missedCallSum({ ...example, later: 0 }).year).toBeCloseTo(9216);
  });
});

describe("outOfHundred", () => {
  it("splits 100 missed calls into three groups", () => {
    expect(outOfHundred({ later: 5, book: 4 })).toEqual({ booked: 20, notBooked: 30, reached: 50 });
  });

  it("always adds up to 100, never below zero", () => {
    for (let later = 0; later <= 10; later++) {
      for (let book = 0; book <= 10; book++) {
        const { booked, notBooked, reached } = outOfHundred({ later, book });
        expect(booked + notBooked + reached).toBe(100);
        expect(Math.min(booked, notBooked, reached)).toBeGreaterThanOrEqual(0);
      }
    }
  });
});

describe("parseAmount", () => {
  const range = { min: 0, max: 1_000_000 };

  it.each([
    ["60", 60],
    [" 60 ", 60],
    ["27.5", 27.5],
    [".5", 0.5],
    ["60.", 60],
    ["1,200", 1200],
    ["1,000,000", 1_000_000],
    ["$60", 60],
    ["£1,200.50", 1200.5],
    ["₱ 900", 900],
    ["0", 0],
  ])("reads %j as %d", (text, amount) => {
    expect(parseAmount(text, range)).toBe(amount);
  });

  it.each(["", " ", "$", ".", "abc", "-5", "1e5", "27,50", "1,2000", "12 34", "1,000,001"])(
    "refuses %j rather than guessing",
    (text) => {
      expect(parseAmount(text, range)).toBeNull();
    },
  );

  it("includes both ends of the range", () => {
    expect(parseAmount("1", { min: 1, max: 52 })).toBe(1);
    expect(parseAmount("52", { min: 1, max: 52 })).toBe(52);
    expect(parseAmount("0", { min: 1, max: 52 })).toBeNull();
    expect(parseAmount("53", { min: 1, max: 52 })).toBeNull();
  });
});

describe("money", () => {
  it("rounds a result to two significant figures and says About", () => {
    expect(aboutMoney(4608, "AUD")).toBe("About $4,600");
    expect(aboutMoney(384, "AUD")).toBe("About $380");
    expect(aboutMoney(52_000_000_000, "PHP")).toBe("About ₱52,000,000,000");
    expect(aboutMoney(42.4, "GBP")).toBe("About £42");
  });

  it("never shows a small loss as nothing", () => {
    expect(aboutMoney(0.3, "USD")).toBe("Less than $1");
    expect(aboutMoney(0, "USD")).toBe("$0");
  });

  it("shows the visitor's own price as typed, with cents only when there are some", () => {
    expect(exactMoney(60, "CAD")).toBe("$60");
    expect(exactMoney(27.5, "GBP")).toBe("£27.50");
    expect(exactMoney(1200, "PHP")).toBe("₱1,200");
  });
});

describe("formatCount", () => {
  it("uses whole numbers, one decimal below 10, and never rounds a small count to nothing", () => {
    expect(formatCount(76.8)).toBe("77");
    expect(formatCount(1234)).toBe("1,234");
    expect(formatCount(4.75)).toBe("4.8");
    expect(formatCount(0.02)).toBe("0.02");
    expect(formatCount(0)).toBe("0");
  });
});
