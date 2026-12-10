import { describe, expect, it } from "vitest";

import { roadmapPaths, roadmapPhases } from "@/content/roadmap";

describe("roadmap data", () => {
  it("has the designed step counts (8 EOR, 7 Talent, 8 Automation)", () => {
    expect(roadmapPaths.eor).toHaveLength(8);
    expect(roadmapPaths.talent).toHaveLength(7);
    expect(roadmapPaths.auto).toHaveLength(8);
  });

  it.each(Object.entries(roadmapPaths))("%s phases are contiguous and complete", (_id, steps) => {
    const phases = steps.map((s) => s.phase);
    // Starts at the first phase, never decreases, never skips.
    expect(phases[0]).toBe(0);
    for (let i = 1; i < phases.length; i++) {
      expect(phases[i] - phases[i - 1]).toBeGreaterThanOrEqual(0);
      expect(phases[i] - phases[i - 1]).toBeLessThanOrEqual(1);
    }
    // Every phase label is used.
    expect(new Set(phases).size).toBe(roadmapPhases.length);
  });

  it.each(Object.entries(roadmapPaths))("%s steps carry complete content", (_id, steps) => {
    for (const step of steps) {
      expect(step.title.length).toBeGreaterThan(0);
      expect(step.description.length).toBeGreaterThan(0);
      expect(step.you.length).toBeGreaterThan(0);
      expect(step.we.length).toBeGreaterThan(0);
      expect(step.outcome.length).toBeGreaterThan(0);
    }
  });
});
