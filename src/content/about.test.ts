import { describe, expect, it } from "vitest";

import * as about from "./about";

const text = JSON.stringify(about);

describe("about content (Appendix A)", () => {
  it.each([
    "Built by Experience. Inspired by Purpose.",
    "Your Business in the Spotlight. Our Team Behind It.",
    "Human-centered. AI-powered. Purpose-driven.",
    "We focus on outcomes, not just output.",
    "Complementary Experience. Shared Direction.",
    "Empowering people. Transforming businesses. Creating opportunities worldwide.",
    "It's about growing with purpose, creating lasting opportunities, and making a meaningful difference.",
  ])("keeps the founder's line word for word: %s", (line) => {
    expect(text).toContain(line);
  });

  it("no longer carries the separate faith statement", () => {
    expect(text).not.toContain("Our Christian faith");
  });

  it("keeps the description within 160 characters", () => {
    expect(about.aboutMeta.description.length).toBeLessThanOrEqual(160);
  });
});
