import { describe, expect, it } from "vitest";

import { automationMeta } from "./automation";
import { eorMeta } from "./eor";
import { homeMeta } from "./home";
import { aiReceptionistPage } from "./services/ai-receptionist";
import { talentMeta } from "./talent";

/**
 * What search results show for the main pages. The v2 rebuild once dropped
 * "Philippines" and "Filipino" from them, so the words each page should be
 * found for are kept here (docs/seo-performance/KEYWORDS.md).
 */
const listings = [
  ["Home", homeMeta.title, homeMeta.description, /BehindDesk Global/, /Filipino/],
  [
    "Employer of Record",
    `${eorMeta.title} | BehindDesk Global`,
    eorMeta.description,
    /^Employer of Record in the Philippines/,
    /Philippines/,
  ],
  [
    "Talent Solutions",
    `${talentMeta.title} | BehindDesk Global`,
    talentMeta.description,
    /^Outsourced Talent from the Philippines/,
    /Filipino/,
  ],
  [
    "AI & Automation",
    `${automationMeta.title} | BehindDesk Global`,
    automationMeta.description,
    /AI & Automation for Small Business/,
    /automation/,
  ],
  [
    "AI receptionist",
    `${aiReceptionistPage.meta.title} | BehindDesk Global`,
    aiReceptionistPage.meta.description,
    /^AI Receptionist Setup for Small Business/,
    /small business/,
  ],
] as const;

describe.each(listings)("%s in search results", (_page, title, description, inTitle, inText) => {
  it("says what it offers in the words people search for", () => {
    expect(title).toMatch(inTitle);
    expect(description).toMatch(inText);
  });

  it("fits without being cut off", () => {
    expect(title.length).toBeLessThanOrEqual(60);
    expect(description.length).toBeGreaterThanOrEqual(120);
    expect(description.length).toBeLessThanOrEqual(160);
  });
});

it("promises Employer of Record only where the page does", () => {
  expect(eorMeta.description).toContain("country by country");
});
