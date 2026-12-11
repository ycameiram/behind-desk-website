import { describe, expect, it } from "vitest";

import { parseTopicParam } from "@/lib/contact-params";

describe("parseTopicParam", () => {
  it("accepts the five topic ids used by the deep links", () => {
    for (const id of ["eor", "talent", "automation", "careers", "other"] as const) {
      expect(parseTopicParam(id)).toBe(id);
    }
  });

  it("maps the legacy alias auto to automation", () => {
    expect(parseTopicParam("auto")).toBe("automation");
  });

  it("tolerates case and surrounding spaces", () => {
    expect(parseTopicParam(" EOR ")).toBe("eor");
    expect(parseTopicParam("Auto")).toBe("automation");
  });

  it("returns null for missing, empty or unknown values", () => {
    expect(parseTopicParam(null)).toBeNull();
    expect(parseTopicParam(undefined)).toBeNull();
    expect(parseTopicParam("")).toBeNull();
    expect(parseTopicParam("pricing")).toBeNull();
    expect(parseTopicParam("automations")).toBeNull();
    expect(parseTopicParam("__proto__")).toBeNull();
  });
});
