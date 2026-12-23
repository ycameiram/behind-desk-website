/** Where the desk demo is: which example, and which step of it. */
export type DeskPosition = { scenario: number; step: number };

/**
 * Time on each step (including the typing dots before a reply), and the
 * longer hold on an example's last step, while its result shows.
 */
export const DESK_STEP_MS = 3400;
export const DESK_HOLD_MS = 5500;

/**
 * The next position when the demo plays by itself: the next step, or after
 * an example's last step, the first step of the next example (then round).
 */
export function nextDeskPosition(
  position: DeskPosition,
  stepCounts: readonly number[],
): DeskPosition {
  const count = stepCounts[position.scenario] ?? 0;
  if (position.step < count - 1) return { scenario: position.scenario, step: position.step + 1 };
  return { scenario: (position.scenario + 1) % Math.max(stepCounts.length, 1), step: 0 };
}

/** How long to stay on a position before moving on. */
export function deskDelay(position: DeskPosition, stepCounts: readonly number[]): number {
  const count = stepCounts[position.scenario] ?? 0;
  return position.step >= count - 1 ? DESK_HOLD_MS : DESK_STEP_MS;
}
