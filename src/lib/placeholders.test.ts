import { describe, expect, it } from "vitest";

import { isPlaceholder, resolvePlaceholders } from "./placeholders";

describe("isPlaceholder", () => {
  it("detects bracketed values", () => {
    expect(isPlaceholder("[Year]")).toBe(true);
    expect(isPlaceholder("[Office address, Philippines]")).toBe(true);
    expect(isPlaceholder("Registered: [—]")).toBe(true);
  });

  it("passes real values", () => {
    expect(isPlaceholder("2024")).toBe(false);
    expect(isPlaceholder("hello@behinddeskglobal.com")).toBe(false);
  });
});

describe("resolvePlaceholders", () => {
  const rows = [
    { label: "Email", value: "hello@behinddeskglobal.com" },
    { label: "Registered name", value: "[Registered entity name]" },
  ] as const;

  it("drops placeholder rows in production", () => {
    const resolved = resolvePlaceholders(rows, (r) => r.value, false);
    expect(resolved).toHaveLength(1);
    expect(resolved[0]).toMatchObject({ label: "Email", placeholder: false });
  });

  it("keeps placeholder rows in development, flagged", () => {
    const resolved = resolvePlaceholders(rows, (r) => r.value, true);
    expect(resolved).toHaveLength(2);
    expect(resolved[1]).toMatchObject({ label: "Registered name", placeholder: true });
  });
});
