import { describe, expect, it } from "vitest";

import { isActivePath } from "./active-path";

describe("isActivePath", () => {
  it("marks Home only on the home page", () => {
    expect(isActivePath("/", "/")).toBe(true);
    expect(isActivePath("/about", "/")).toBe(false);
  });

  it("marks a page and the pages below it, not look-alikes", () => {
    expect(isActivePath("/careers", "/careers")).toBe(true);
    expect(isActivePath("/insights/some-article", "/insights")).toBe(true);
    expect(isActivePath("/careers-old", "/careers")).toBe(false);
  });
});
