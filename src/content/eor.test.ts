import { readFileSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { eorFaq } from "./eor";

const answerTo = (question: string) =>
  eorFaq.items.find((item) => item.question === question)?.answer ?? "";
const guide = readFileSync(
  path.join(process.cwd(), "content", "insights", "13th-month-pay-philippines.mdx"),
  "utf8",
);

describe("Employer of Record questions", () => {
  it("names every Philippine cost on top of salary", () => {
    const answer = answerTo("What do employers pay on top of salary in the Philippines?");
    for (const cost of ["SSS", "PhilHealth", "Pag-IBIG", "13th-month pay"]) {
      expect(answer).toContain(cost);
    }
  });

  it.each(["one-twelfth of the basic salary", "on or before 24 December", "pro-rated amount"])(
    "agrees with the 13th-month pay guide: %s",
    (fact) => {
      expect(answerTo("What is 13th-month pay?").toLowerCase()).toContain(fact.toLowerCase());
      expect(guide).toContain(fact);
    },
  );

  it("quotes no price, rate or start time: none is confirmed", () => {
    const text = eorFaq.items.map((item) => item.answer).join(" ");
    expect(text).not.toMatch(
      /[$₱£€%]|\bUSD\b|\bPHP\b|\d+\s*(?:business\s+|working\s+)?(?:days?|weeks?)\b/i,
    );
  });
});
