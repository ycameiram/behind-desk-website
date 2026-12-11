import { describe, expect, it } from "vitest";

import { aboutMeta, faithStatementFor } from "./about";

describe("faithStatementFor", () => {
  it("returns the statement while the config switch is on", () => {
    expect(faithStatementFor(true)).toMatch(/^Our Christian faith/);
  });

  it("returns null once the founders switch it off", () => {
    expect(faithStatementFor(false)).toBeNull();
  });
});

describe("aboutMeta", () => {
  it("keeps the description within 160 characters", () => {
    expect(aboutMeta.description.length).toBeLessThanOrEqual(160);
  });
});
