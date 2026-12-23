import { describe, expect, it } from "vitest";

import { flagSrc, formatPhone, isPhoneCountry, phoneCountries } from "@/lib/phone";

describe("phoneCountries", () => {
  it("lists every country once, sorted by name, with its calling code", () => {
    const list = phoneCountries();
    expect(list.length).toBeGreaterThan(200);
    expect(new Set(list.map((c) => c.code)).size).toBe(list.length);
    expect(list.find((c) => c.code === "PH")).toEqual({
      code: "PH",
      name: "Philippines",
      callingCode: "63",
    });
    const names = list.map((c) => c.name);
    expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b, "en")));
  });
});

describe("formatPhone", () => {
  it("formats a valid number for the chosen country", () => {
    expect(formatPhone("PH", "0917 123 4567")).toBe("+63 917 123 4567");
    expect(formatPhone("PH", "9171234567")).toBe("+63 917 123 4567");
    expect(formatPhone("AU", "0412 345 678")).toBe("+61 412 345 678");
  });

  it("reads a number typed with its own country code", () => {
    expect(formatPhone("PH", "+1 415 555 2671")).toBe("+1 415 555 2671");
  });

  it("rejects numbers that are not valid there, and unknown countries", () => {
    expect(formatPhone("PH", "12345")).toBeNull();
    expect(formatPhone("PH", "")).toBeNull();
    expect(formatPhone("PH", "call me")).toBeNull();
    expect(formatPhone("ZZ", "9171234567")).toBeNull();
  });
});

describe("helpers", () => {
  it("checks country codes and builds flag paths", () => {
    expect(isPhoneCountry("PH")).toBe(true);
    expect(isPhoneCountry("ph")).toBe(false);
    expect(isPhoneCountry(undefined)).toBe(false);
    expect(flagSrc("PH")).toBe("/flags/PH.svg");
  });
});
