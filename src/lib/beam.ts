/** Geometry for components/motion/beam.tsx: a curve between two points. */

export type Point = { x: number; y: number };
export type BeamCurve = { start: Point; end: Point };

const SAMPLES = 12;

/** A gentle S curve from start to end, as an SVG path and sampled points. */
export function sampleCurve({ start, end }: BeamCurve): { d: string; points: Point[] } {
  const middle = (start.y + end.y) / 2;
  const a = { x: start.x, y: middle };
  const b = { x: end.x, y: middle };
  const points = Array.from({ length: SAMPLES + 1 }, (_, i) => {
    const t = i / SAMPLES;
    const u = 1 - t;
    const at = (axis: "x" | "y") =>
      u ** 3 * start[axis] +
      3 * u ** 2 * t * a[axis] +
      3 * u * t ** 2 * b[axis] +
      t ** 3 * end[axis];
    return { x: at("x"), y: at("y") };
  });
  return {
    d: `M ${start.x},${start.y} C ${a.x},${a.y} ${b.x},${b.y} ${end.x},${end.y}`,
    points,
  };
}

/** Transform and opacity keyframes that carry a light along the points. */
export function beamKeyframes(points: readonly Point[]) {
  return {
    x: points.map((p) => p.x),
    y: points.map((p) => p.y),
    opacity: points.map((_, i) => (i === 0 || i === points.length - 1 ? 0 : 1)),
  };
}
