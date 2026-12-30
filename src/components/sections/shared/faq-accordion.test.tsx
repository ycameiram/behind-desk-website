import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { FaqAccordion } from "./faq-accordion";

const items = [
  { question: "First question?", answer: "First answer." },
  { question: "Second question?", answer: "Second answer." },
  { question: "Third question?", answer: "Third answer." },
];

describe("FaqAccordion", () => {
  const html = renderToStaticMarkup(<FaqAccordion items={items} />);

  it("sends every answer in the HTML, for crawlers that don't run JavaScript", () => {
    expect(items.filter((item) => !html.includes(item.answer))).toEqual([]);
  });

  it("opens only the first answer", () => {
    expect(html.match(/aria-expanded="true"/g)).toHaveLength(1);
    expect(html.match(/aria-expanded="false"/g)).toHaveLength(2);
  });
});
