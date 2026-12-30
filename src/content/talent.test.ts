import { describe, expect, it } from "vitest";

import { eorFaq } from "./eor";
import { homeFaq } from "./home";
import { talentFaq, talentMeta, talentModels } from "./talent";

const answerTo = (items: readonly { question: string; answer: string }[], question: string) =>
  items.find((item) => item.question === question)?.answer;

describe("talent questions", () => {
  it("answers what buyers ask first: what's included, cost and time", () => {
    expect(talentFaq.items.slice(0, 3).map((item) => item.question)).toEqual([
      "What does Talent Solutions include?",
      "What affects the cost?",
      "How long does it take to find someone?",
    ]);
  });

  it("gives no price and no number of days: neither is confirmed", () => {
    const text = talentFaq.items.map((item) => item.answer).join(" ");
    expect(text).not.toMatch(/[$₱£€]|\bUSD\b|\d+\s*(?:business\s+|working\s+)?(?:days?|weeks?)\b/i);
    expect(text).not.toContain("[");
  });

  it("quotes the same hours as the table of ways to work", () => {
    const answer = answerTo(talentFaq.items, "What affects the cost?") ?? "";
    const hours = talentModels.rows.map(([, value]) => value.toLowerCase());
    expect(hours).toContain("10 to 30 hours a week");
    expect(answer).toContain("10 to 30 hours a week");
    expect(hours).toContain("typically 40 hours a week");
    expect(answer).toContain("typically 40 hours a week");
  });

  it("makes the same promises as Home and Employer of Record", () => {
    const promise =
      "Tell us what you need and we will send a written proposal before you commit to anything.";
    expect(answerTo(homeFaq.items, "How much does it cost?")).toContain(promise);
    expect(answerTo(talentFaq.items, "What affects the cost?")).toContain(promise);
    expect(answerTo(talentFaq.items, "How is this different from Employer of Record?")).toBe(
      answerTo(eorFaq.items, "How is this different from Talent Solutions?"),
    );
  });
});

describe("talent meta", () => {
  it("keeps the description within 160 characters", () => {
    expect(talentMeta.description.length).toBeLessThanOrEqual(160);
  });
});
