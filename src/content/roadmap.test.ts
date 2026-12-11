import { describe, expect, it } from "vitest";

import { roadmapPaths, roadmapPhases } from "@/content/roadmap";

describe("roadmap data", () => {
  it("has the designed step counts (8 EOR, 7 Talent, 7 Automation)", () => {
    expect(roadmapPaths.eor).toHaveLength(8);
    expect(roadmapPaths.talent).toHaveLength(7);
    expect(roadmapPaths.auto).toHaveLength(7);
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

describe("roadmap auto pathway", () => {
  it("derives from the automation process with the Roadmap.dc.html wording", () => {
    expect(roadmapPaths.auto.map((s) => s.title)).toEqual([
      "Discovery call",
      "Process review",
      "Blueprint & proposal",
      "Build in a sandbox",
      "Test & approve",
      "Launch & handover",
      "Monitor & optimise",
    ]);
    expect(roadmapPaths.auto.map((s) => s.phase)).toEqual([0, 0, 0, 1, 1, 2, 2]);
    // Shorter roadmap descriptions win where the artboard differs.
    expect(roadmapPaths.auto[3].description).toBe(
      "We build and connect everything in a safe test environment first.",
    );
    expect(roadmapPaths.auto[0].outcome).toBe("A shortlist of processes to automate");
  });
});
