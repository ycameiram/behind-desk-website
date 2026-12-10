import { describe, expect, it } from "vitest";

import {
  calculateEorCost,
  formatUsd,
  monthlyBreakdown,
  pagIbigEmployerPhp,
  philHealthEmployerPhp,
  roundCents,
  sanitizeAmount,
  sssEmployerPhp,
  sssMonthlySalaryCredit,
} from "./calculator";

describe("sssMonthlySalaryCredit", () => {
  it.each([
    [0, 5_000],
    [4_000, 5_000],
    [5_249.99, 5_000],
    [5_250, 5_500],
    [14_749.99, 14_500],
    [14_750, 15_000],
    [35_000, 35_000],
    [58_000, 35_000],
  ])("maps PHP %d to MSC %d", (comp, msc) => {
    expect(sssMonthlySalaryCredit(comp)).toBe(msc);
  });
});

describe("statutory employer contributions (PHP)", () => {
  it("SSS adds PHP 10 EC below MSC 15,000 and PHP 30 at or above", () => {
    expect(sssEmployerPhp(10_000)).toBe(1_010);
    expect(sssEmployerPhp(15_000)).toBe(1_530);
  });

  it("SSS caps at PHP 3,530 including EC", () => {
    expect(sssEmployerPhp(1_000_000)).toBe(3_530);
  });

  it("PhilHealth is 2.5% employer share within the PHP 10k–100k band", () => {
    expect(philHealthEmployerPhp(5_000)).toBe(250);
    expect(philHealthEmployerPhp(58_000)).toBe(1_450);
    expect(philHealthEmployerPhp(500_000)).toBe(2_500);
  });

  it("Pag-IBIG is 2% capped at a PHP 10,000 base (max PHP 200)", () => {
    expect(pagIbigEmployerPhp(5_000)).toBe(100);
    expect(pagIbigEmployerPhp(58_000)).toBe(200);
  });
});

describe("calculateEorCost", () => {
  it("computes a monthly estimate at the default FX of 58", () => {
    const r = calculateEorCost({ salaryUsd: 1_000 });
    expect(r.phpPerUsd).toBe(58);
    expect(r.breakdown).toEqual({
      baseSalary: 1_000,
      thirteenthMonth: 83.33,
      sss: 60.86,
      philHealth: 25,
      pagIbig: 3.45,
      hmo: 0,
      bonus: 0,
      eorFee: 190,
    });
    expect(r.recurringTotal).toBe(1_362.64);
    expect(r.oneOffRecruitment).toBe(0);
  });

  it("uses a custom FX rate and includes HMO and bonus", () => {
    const r = calculateEorCost({ salaryUsd: 200, phpPerUsd: 50, hmoUsd: 40, bonusUsd: 10 });
    expect(r.breakdown.sss).toBe(20.2);
    expect(r.breakdown.philHealth).toBe(5);
    expect(r.breakdown.pagIbig).toBe(4);
    expect(r.recurringTotal).toBe(485.87);
  });

  it("multiplies recurring costs by 12 for annual but keeps recruitment one-off", () => {
    const monthly = calculateEorCost({ salaryUsd: 1_000, includeRecruitment: true });
    const annual = calculateEorCost({ salaryUsd: 1_000, includeRecruitment: true }, "annual");
    expect(annual.breakdown.eorFee).toBe(190 * 12);
    expect(annual.recurringTotal).toBe(roundCents(1_362.643678 * 12));
    expect(monthly.oneOffRecruitment).toBe(300);
    expect(annual.oneOffRecruitment).toBe(300);
  });

  it("converts the recurring total to PHP", () => {
    const r = calculateEorCost({ salaryUsd: 1_000 });
    expect(r.recurringTotalPhp).toBeCloseTo(1_362.6437 * 58, 1);
  });

  it("treats invalid or negative inputs as zero and falls back to default FX", () => {
    const b = monthlyBreakdown({ salaryUsd: -5, hmoUsd: Number.NaN, phpPerUsd: 0 });
    expect(b.baseSalary).toBe(0);
    expect(b.hmo).toBe(0);
    expect(b.phpPerUsd).toBe(58);
  });

  it("accepts overrides for fees", () => {
    const r = calculateEorCost({ salaryUsd: 0, includeRecruitment: true }, "monthly", {
      eorFeeUsd: 100,
      recruitmentFeeUsd: 0,
    });
    expect(r.breakdown.eorFee).toBe(100);
    expect(r.oneOffRecruitment).toBe(0);
  });
});

describe("helpers", () => {
  it("sanitizeAmount", () => {
    expect(sanitizeAmount("12.5")).toBe(12.5);
    expect(sanitizeAmount("abc")).toBe(0);
    expect(sanitizeAmount(Infinity)).toBe(0);
  });

  it("formatUsd", () => {
    expect(formatUsd(1362.64)).toBe("$1,362.64");
  });
});
