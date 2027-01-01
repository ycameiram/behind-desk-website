import { describe, expect, it } from "vitest";

import { eorCostAnswer, eorStartFaq, matchingAnswer } from "./fact-answers";

describe("answers that wait for a confirmed fact", () => {
  it("keeps the EOR fee off the site until it is verified", () => {
    expect(eorCostAnswer({ amount: 190, verified: false })).not.toMatch(/\$|190/);
    expect(eorCostAnswer({ amount: 190, verified: true })).toContain("US$190");
  });

  it("asks how soon someone can start only when there is an answer", () => {
    expect(eorStartFaq({ eorStartTime: null })).toEqual([]);
    expect(eorStartFaq({ eorStartTime: "two weeks" })[0].answer).toContain("two weeks");
  });

  it("leads with a matching time once there is one", () => {
    expect(matchingAnswer({ matchingTime: null })).toMatch(/^It depends/);
    expect(matchingAnswer({ matchingTime: "one week" })).toMatch(/^Usually one week/);
  });
});
