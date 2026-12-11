import { describe, expect, it } from "vitest";

import { faqJsonLd, hasPlaceholder } from "@/lib/seo/faq-jsonld";

describe("hasPlaceholder", () => {
  it("flags bracketed placeholder text", () => {
    expect(hasPlaceholder("[To confirm: replacement terms.]")).toBe(true);
    expect(hasPlaceholder("Partly known, [entity name] pending.")).toBe(true);
  });

  it("passes plain answers", () => {
    expect(hasPlaceholder("Always. You meet the shortlist.")).toBe(false);
  });
});

describe("faqJsonLd", () => {
  const items = [
    { question: "Q1", answer: "A plain answer." },
    { question: "Q2", answer: "[To confirm: terms.]" },
    { question: "Q3", answer: "Another plain answer." },
  ];

  it("excludes placeholder answers and keeps order", () => {
    const schema = faqJsonLd(items);
    const mainEntity = schema.mainEntity as { name: string }[];
    expect(mainEntity.map((q) => q.name)).toEqual(["Q1", "Q3"]);
  });

  it("produces the FAQPage shape", () => {
    const schema = faqJsonLd(items);
    expect(schema["@type"]).toBe("FAQPage");
    const first = (schema.mainEntity as Record<string, unknown>[])[0];
    expect(first["@type"]).toBe("Question");
    expect(first.acceptedAnswer).toEqual({ "@type": "Answer", text: "A plain answer." });
  });
});
