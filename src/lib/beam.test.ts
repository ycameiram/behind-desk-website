import { describe, expect, it } from "vitest";

import { beamKeyframes, sampleCurve } from "./beam";

describe("sampleCurve", () => {
  const curve = { start: { x: 10, y: 20 }, end: { x: 210, y: 120 } };

  it("starts and ends exactly on the two elements", () => {
    const { points } = sampleCurve(curve);
    expect(points[0]).toEqual(curve.start);
    expect(points.at(-1)).toEqual(curve.end);
  });

  it("always moves down towards the end, never back up", () => {
    const { points } = sampleCurve(curve);
    for (let i = 1; i < points.length; i++) {
      expect(points[i]!.y).toBeGreaterThan(points[i - 1]!.y);
    }
  });
});

describe("beamKeyframes", () => {
  it("fades the light in at the start and out at the end", () => {
    const frames = beamKeyframes([
      { x: 0, y: 0 },
      { x: 1, y: 1 },
      { x: 2, y: 2 },
    ]);
    expect(frames.opacity).toEqual([0, 1, 0]);
    expect(frames.x).toEqual([0, 1, 2]);
  });
});
