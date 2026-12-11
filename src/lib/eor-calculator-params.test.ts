import { describe, expect, it } from "vitest";

import {
  defaultEorCalculatorState,
  parseEorCalculatorParams,
  serializeEorCalculatorParams,
  type EorCalculatorState,
} from "./eor-calculator-params";

const parse = (qs: string) => parseEorCalculatorParams(new URLSearchParams(qs));

describe("parseEorCalculatorParams", () => {
  it("returns defaults for an empty query string", () => {
    expect(parse("")).toEqual(defaultEorCalculatorState);
  });

  it("reads a fully specified estimate", () => {
    expect(parse("salary=70000&recruit=1&hmo=2500&allowances=1000&fx=55.5&period=annual")).toEqual({
      salaryPhp: 70_000,
      recruit: true,
      hmoPhp: 2_500,
      allowancesPhp: 1_000,
      phpPerUsd: 55.5,
      period: "annual",
    });
  });

  it("falls back per param, keeping the valid ones", () => {
    const state = parse("salary=abc&recruit=1&fx=0&period=weekly&hmo=4000");
    expect(state.salaryPhp).toBe(defaultEorCalculatorState.salaryPhp);
    expect(state.phpPerUsd).toBe(defaultEorCalculatorState.phpPerUsd);
    expect(state.period).toBe("monthly");
    expect(state.recruit).toBe(true);
    expect(state.hmoPhp).toBe(4_000);
  });

  it("rejects out-of-range amounts and rounds decimals", () => {
    expect(parse("salary=100").salaryPhp).toBe(defaultEorCalculatorState.salaryPhp);
    expect(parse("salary=999999999").salaryPhp).toBe(defaultEorCalculatorState.salaryPhp);
    expect(parse("salary=60000.6").salaryPhp).toBe(60_001);
    expect(parse("hmo=-5").hmoPhp).toBe(0);
  });
});

describe("serializeEorCalculatorParams", () => {
  it("omits defaults entirely", () => {
    expect(serializeEorCalculatorParams(defaultEorCalculatorState)).toBe("");
  });

  it("round-trips a custom estimate", () => {
    const state: EorCalculatorState = {
      salaryPhp: 85_000,
      recruit: true,
      hmoPhp: 3_000,
      allowancesPhp: 0,
      phpPerUsd: 57,
      period: "annual",
    };
    expect(parse(serializeEorCalculatorParams(state))).toEqual(state);
  });

  it("serializes only what differs from the defaults", () => {
    expect(serializeEorCalculatorParams({ ...defaultEorCalculatorState, recruit: true })).toBe(
      "recruit=1",
    );
  });
});
