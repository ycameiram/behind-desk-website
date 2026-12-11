import { describe, expect, it } from "vitest";

import { cycleLength, deriveWorkflow, INITIAL_TICK, nextTick } from "./live-workflow";

const STEPS = 6;
const HUMAN = 3;

describe("live workflow cycle", () => {
  it("runs six steps then holds completed for three ticks", () => {
    expect(cycleLength(STEPS)).toBe(9);
    const ticks = [INITIAL_TICK];
    for (let i = 0; i < 9; i++) ticks.push(nextTick(ticks[ticks.length - 1]!, STEPS));
    expect(ticks).toEqual([3, 4, 5, 6, 7, 8, 0, 1, 2, 3]);
  });

  it("starts on the human step, waiting for approval", () => {
    const view = deriveWorkflow(INITIAL_TICK, STEPS, HUMAN);
    expect(view.steps).toEqual(["done", "done", "done", "waiting", "queued", "queued"]);
    expect(view.status).toBe("approval");
  });

  it("marks the running step on automatic steps", () => {
    const view = deriveWorkflow(1, STEPS, HUMAN);
    expect(view.steps).toEqual(["done", "running", "queued", "queued", "queued", "queued"]);
    expect(view.status).toBe("running");
  });

  it("shows everything done during the hold", () => {
    for (const tick of [6, 7, 8]) {
      const view = deriveWorkflow(tick, STEPS, HUMAN);
      expect(view.steps.every((s) => s === "done")).toBe(true);
      expect(view.status).toBe("done");
    }
  });

  it("logs the latest three finished steps, newest first", () => {
    expect(deriveWorkflow(0, STEPS, HUMAN).log).toEqual([]);
    expect(deriveWorkflow(2, STEPS, HUMAN).log).toEqual([1, 0]);
    expect(deriveWorkflow(6, STEPS, HUMAN).log).toEqual([5, 4, 3]);
  });
});
