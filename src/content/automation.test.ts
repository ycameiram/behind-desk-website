import { describe, expect, it } from "vitest";

import { faqJsonLd } from "@/lib/seo/faq-jsonld";

import { automationFaq, automationMeta, shortlistCountLabel } from "./automation";

describe("automation FAQ", () => {
  it("puts all six answers in the FAQPage JSON-LD, none with a placeholder", () => {
    const schema = faqJsonLd(automationFaq.items);
    const names = (schema.mainEntity as { name: string }[]).map((q) => q.name);
    expect(automationFaq.items).toHaveLength(6);
    expect(names).toHaveLength(6);
    for (const item of automationFaq.items) expect(item.answer).not.toMatch(/[[\]]/);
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
