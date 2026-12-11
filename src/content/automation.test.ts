import { describe, expect, it } from "vitest";

import { faqJsonLd } from "@/lib/seo/faq-jsonld";
import { stripPlaceholders } from "@/lib/placeholders";

import { automationFaq, automationMeta, shortlistCountLabel } from "./automation";

describe("automation FAQ", () => {
  it("leaves the two placeholder answers out of the FAQPage JSON-LD", () => {
    const schema = faqJsonLd(automationFaq.items);
    const names = (schema.mainEntity as { name: string }[]).map((q) => q.name);
    expect(automationFaq.items).toHaveLength(6);
    expect(names).toHaveLength(4);
    expect(names).not.toContain("How do you keep our data safe?");
    expect(names).not.toContain("How is pricing set?");
    expect(JSON.stringify(schema)).not.toContain("to confirm");
  });

  it("renders no bracketed notes in production", () => {
    for (const item of automationFaq.items) {
      expect(stripPlaceholders(item.answer, false)).not.toMatch(/[[\]]/);
    }
    expect(stripPlaceholders(automationFaq.items[3].answer, false)).toBe(
      "We connect systems with only the permissions a workflow needs, build in test environments first, and agree data handling in writing before any build.",
    );
  });
});

describe("automation meta", () => {
  it("keeps the description within 160 characters", () => {
    expect(automationMeta.description.length).toBeLessThanOrEqual(160);
  });
});

describe("shortlistCountLabel", () => {
  it("matches the artboard wording", () => {
    expect(shortlistCountLabel(0)).toBe("Nothing selected yet");
    expect(shortlistCountLabel(1)).toBe("1 automation");
    expect(shortlistCountLabel(3)).toBe("3 automations");
  });
});
