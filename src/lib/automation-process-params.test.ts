import { describe, expect, it } from "vitest";

import { parseStageParam, stageKeyTarget } from "./automation-process-params";

const parse = (qs: string) => parseStageParam(new URLSearchParams(qs), 7);

describe("parseStageParam", () => {
  it("reads a 1-based stage", () => {
    expect(parse("stage=1")).toBe(1);
    expect(parse("stage=7")).toBe(7);
  });

  it("ignores a missing param", () => {
    expect(parse("")).toBeNull();
  });

  it.each(["stage=0", "stage=8", "stage=2.5", "stage=abc", "stage=", "stage=-1"])(
    "ignores %s",
    (qs) => {
      expect(parse(qs)).toBeNull();
    },
  );
});

describe("stageKeyTarget", () => {
  it("moves one stage with the arrows, clamped at the ends", () => {
    expect(stageKeyTarget("ArrowDown", 2, 7)).toBe(3);
    expect(stageKeyTarget("ArrowUp", 2, 7)).toBe(1);
    expect(stageKeyTarget("ArrowDown", 6, 7)).toBe(6);
    expect(stageKeyTarget("ArrowUp", 0, 7)).toBe(0);
  });

  it("jumps with Home and End and ignores other keys", () => {
    expect(stageKeyTarget("Home", 4, 7)).toBe(0);
    expect(stageKeyTarget("End", 1, 7)).toBe(6);
    expect(stageKeyTarget("Enter", 1, 7)).toBeNull();
  });
});
