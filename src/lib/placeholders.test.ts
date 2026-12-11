import { describe, expect, it } from "vitest";

import {
  fillPlaceholders,
  isPlaceholder,
  resolvePlaceholders,
  stripPlaceholders,
} from "./placeholders";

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

describe("stripPlaceholders", () => {
  const answer =
    "After a process review, you receive a fixed-scope proposal. [Pricing ranges to confirm.]";

  it("removes bracketed notes in production", () => {
    expect(stripPlaceholders(answer, false)).toBe(
      "After a process review, you receive a fixed-scope proposal.",
    );
    expect(stripPlaceholders("A [x] B", false)).toBe("A B");
  });

  it("keeps them in development", () => {
    expect(stripPlaceholders(answer, true)).toBe(answer);
  });

  it("leaves clean text untouched", () => {
    expect(stripPlaceholders("No brackets here.", false)).toBe("No brackets here.");
  });
});

describe("fillPlaceholders", () => {
  const template = "A person from our team replies within {replyTime}.";

  it("fills real values in both modes", () => {
    const values = { replyTime: "one business day" };
    expect(fillPlaceholders(template, values, false)).toBe(
      "A person from our team replies within one business day.",
    );
    expect(fillPlaceholders(template, values, true)).toBe(
      "A person from our team replies within one business day.",
    );
  });

  it("keeps placeholders visible in development", () => {
    expect(fillPlaceholders(template, { replyTime: "[one business day]" }, true)).toBe(
      "A person from our team replies within [one business day].",
    );
  });

  it("returns null in production when any value used is a placeholder", () => {
    expect(fillPlaceholders(template, { replyTime: "[one business day]" }, false)).toBeNull();
    expect(fillPlaceholders("{a} and {b}", { a: "real", b: "[pending]" }, false)).toBeNull();
  });

  it("ignores unused placeholder values and unknown tokens", () => {
    expect(fillPlaceholders("Hi {name}", { other: "[x]" }, false)).toBe("Hi {name}");
    expect(fillPlaceholders("No tokens.", { replyTime: "[x]" }, false)).toBe("No tokens.");
  });
});
