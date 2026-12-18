import { describe, expect, it } from "vitest";

import { DESK_HOLD_MS, DESK_STEP_MS, deskDelay, nextDeskPosition } from "@/lib/desk-autoplay";

const counts = [4, 3];

describe("nextDeskPosition", () => {
  it("moves to the next step within an example", () => {
    expect(nextDeskPosition({ scenario: 0, step: 1 }, counts)).toEqual({ scenario: 0, step: 2 });
  });

  it("moves to the next example after the last step", () => {
    expect(nextDeskPosition({ scenario: 0, step: 3 }, counts)).toEqual({ scenario: 1, step: 0 });
  });

  it("goes back to the first example after the last one", () => {
    expect(nextDeskPosition({ scenario: 1, step: 2 }, counts)).toEqual({ scenario: 0, step: 0 });
  });
});

describe("deskDelay", () => {
  it("holds longer on an example's last step", () => {
    expect(deskDelay({ scenario: 0, step: 2 }, counts)).toBe(DESK_STEP_MS);
    expect(deskDelay({ scenario: 0, step: 3 }, counts)).toBe(DESK_HOLD_MS);
  });
});
