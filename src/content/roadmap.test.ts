import { describe, expect, it } from "vitest";

import { roadmapPaths, roadmapPhases } from "@/content/roadmap";

describe("roadmap data", () => {
  it("has five steps per pathway", () => {
    expect(roadmapPaths.eor).toHaveLength(5);
    expect(roadmapPaths.talent).toHaveLength(5);
    expect(roadmapPaths.auto).toHaveLength(5);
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

describe("roadmap EOR pathway", () => {
  it("uses the founder's five steps, verbatim", () => {
    expect(roadmapPaths.eor.map((s) => s.title)).toEqual([
      "Confirm your requirements",
      "Finalize your agreement",
      "Prepare employment documents",
      "Set up employment",
      "Welcome your new team member",
    ]);
    expect(roadmapPaths.eor.map((s) => s.phase)).toEqual([0, 1, 1, 1, 2]);
  });
});

describe("roadmap auto pathway", () => {
  it("derives from the automation process, merging the first and last pairs", () => {
    expect(roadmapPaths.auto.map((s) => s.title)).toEqual([
      "Discovery & process review",
      "Blueprint & proposal",
      "Build in a sandbox",
      "Test & approve",
      "Launch & optimise",
    ]);
    expect(roadmapPaths.auto.map((s) => s.phase)).toEqual([0, 0, 1, 1, 2]);
    // Shorter roadmap descriptions win where the artboard differs.
    expect(roadmapPaths.auto[2].description).toBe(
      "We build and connect everything in a safe test environment first.",
    );
    // A merged step carries both stages' lists.
    expect(roadmapPaths.auto[0].you).toEqual([
      "Tell us how your team works today",
      "Join a working session with the people who do the work",
    ]);
  });
});
