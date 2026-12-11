import { describe, expect, it } from "vitest";

import { siteConfig } from "@/config/site";
import { contactFaqItems } from "@/lib/contact/faq-items";

describe("contactFaqItems", () => {
  it("keeps all four in development, with the reply time filled in", () => {
    const items = contactFaqItems(true);
    expect(items).toHaveLength(4);
    expect(items[1]?.answer).toContain(`Within ${siteConfig.contact.replyTime},`);
    expect(items.some((item) => item.answer.includes("{"))).toBe(false);
  });

  it("never shows a bracket in production", () => {
    const items = contactFaqItems(false);
    expect(items.every((item) => !item.answer.includes("["))).toBe(true);
    // While the reply time is a placeholder, its question is dropped whole.
    if (siteConfig.contact.replyTime.includes("[")) {
      expect(items.map((item) => item.question)).not.toContain("How quickly will you reply?");
      expect(items).toHaveLength(3);
    }
  });
});
