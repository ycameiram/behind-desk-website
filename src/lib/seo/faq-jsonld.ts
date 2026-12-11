import type { JsonLdObject } from "@/lib/seo/json-ld";

export type FaqItem = {
  question: string;
  answer: string;
};

/**
 * Bracketed text marks an unconfirmed placeholder (docs/design/PLACEHOLDERS.md).
 * Those answers stay visible on the page but must never reach search engines
 * as confirmed facts.
 */
export function hasPlaceholder(text: string): boolean {
  return text.includes("[");
}

/** FAQPage schema. Answers that still contain [placeholders] are excluded. */
export function faqJsonLd(items: readonly FaqItem[]): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items
      .filter((item) => !hasPlaceholder(item.answer))
      .map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
  };
}
