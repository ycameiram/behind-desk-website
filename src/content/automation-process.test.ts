import { describe, expect, it } from "vitest";

import {
  automationPhases,
  automationStages,
  phaseIndex,
  phaseRange,
} from "@/content/automation-process";

describe("automation process data", () => {
  it("has seven stages", () => {
    expect(automationStages).toHaveLength(7);
  });

  it("runs understand → build → run without gaps or reversals", () => {
    const indexes = automationStages.map((s) => phaseIndex(s.phase));
    expect(indexes[0]).toBe(0);
    for (let i = 1; i < indexes.length; i++) {
      expect(indexes[i] - indexes[i - 1]).toBeGreaterThanOrEqual(0);
      expect(indexes[i] - indexes[i - 1]).toBeLessThanOrEqual(1);
    }
    expect(new Set(indexes).size).toBe(automationPhases.length);
  });

  it("groups stages 1–3, 4–5 and 6–7 as designed", () => {
    expect(phaseRange("understand")).toBe("1–3");
    expect(phaseRange("build")).toBe("4–5");
    expect(phaseRange("run")).toBe("6–7");
  });

  it.each(automationStages.map((s) => [s.title, s] as const))(
    "%s has a deliverable, what happens, involvement and roadmap fields",
    (_title, stage) => {
      expect(stage.description.length).toBeGreaterThan(0);
      expect(stage.whatHappens.length).toBeGreaterThan(0);
      expect(stage.deliverable.title.length).toBeGreaterThan(0);
      expect(stage.deliverable.items.length).toBeGreaterThan(0);
      expect([1, 2, 3]).toContain(stage.involvement.level);
      expect(stage.involvement.label.length).toBeGreaterThan(0);
      expect(stage.roadmap.you.length).toBeGreaterThan(0);
      expect(stage.roadmap.we.length).toBeGreaterThan(0);
      expect(stage.roadmap.outcome.length).toBeGreaterThan(0);
    },
  );

  it("marks only the last stage optional", () => {
    expect(automationStages.map((s) => Boolean(s.optional))).toEqual([
      false,
      false,
      false,
      false,
      false,
      false,
      true,
    ]);
  });
});
