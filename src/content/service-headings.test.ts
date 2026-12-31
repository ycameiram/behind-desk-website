import { describe, expect, it } from "vitest";

import { automationHero } from "./automation";
import { eorHero } from "./eor";
import { talentHero } from "./talent";

/** SEO plan task 17: the main heading says what the page sells; the slogan follows it. */
describe("service page headings", () => {
  it.each([
    ["Employer of Record", eorHero.heading, /employer of record/i],
    ["Talent Solutions", talentHero.heading, /outsourced (talent|professionals)/i],
    ["AI & Automation", automationHero.heading, /\bAI\b.*automation/i],
  ])("%s names its service", (_page, heading, service) => {
    expect(heading).toMatch(service);
  });
});
