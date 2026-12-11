/**
 * EOR cost calculator: pure functions only (no DOM, no React).
 *
 * All rates come from src/config/pricing.ts and are PENDING PAYROLL
 * VERIFICATION. Results are estimates, not quotes.
 */
import { calculatorAssumptions, pricing, type CalculatorAssumptions } from "@/config/pricing";

export type Period = "monthly" | "annual";

export type CalculatorInput = {
  /** Monthly base salary in USD. */
  salaryUsd: number;
  /** Monthly HMO / health cover in USD. */
  hmoUsd?: number;
  /** Monthly allowances or bonus in USD. */
  bonusUsd?: number;
  /** PHP per 1 USD. Defaults to pricing.fx.phpPerUsd. */
  phpPerUsd?: number;
  /** Include the one-off recruitment fee. */
  includeRecruitment?: boolean;
};

export type CalculatorOptions = {
  assumptions?: CalculatorAssumptions;
  eorFeeUsd?: number;
  recruitmentFeeUsd?: number;
};

export type MonthlyBreakdown = {
  baseSalary: number;
  thirteenthMonth: number;
  sss: number;
  philHealth: number;
  pagIbig: number;
  hmo: number;
  bonus: number;
  eorFee: number;
};

export type CalculatorResult = {
  period: Period;
  phpPerUsd: number;
  /** Recurring costs for the selected period, in USD. */
  breakdown: MonthlyBreakdown;
  /** Recurring total for the selected period, in USD. */
  recurringTotal: number;
  /** One-off recruitment fee in USD (0 if not included). Not multiplied by period. */
  oneOffRecruitment: number;
  /** Recurring total converted to PHP. */
  recurringTotalPhp: number;
};

const clamp = (n: number, min: number, max: number) => Math.min(Math.max(n, min), max);

/** Coerce a possibly invalid number input to a finite, non-negative number. */
export function sanitizeAmount(value: unknown): number {
  const n = typeof value === "number" ? value : Number(value);
  return Number.isFinite(n) && n > 0 ? n : 0;
}

/** Round to cents, avoiding binary floating-point drift. */
export function roundCents(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

/** SSS Monthly Salary Credit (PHP) for a monthly compensation in PHP. */
export function sssMonthlySalaryCredit(
  compensationPhp: number,
  a: CalculatorAssumptions["sss"] = calculatorAssumptions.sss,
): number {
  // Brackets are centred on each MSC, e.g. 4,750–5,249.99 maps to 5,000.
  const bracketed = Math.floor((compensationPhp + a.mscStepPhp / 2) / a.mscStepPhp) * a.mscStepPhp;
  return clamp(bracketed, a.mscMinPhp, a.mscMaxPhp);
}

/** Employer SSS contribution including EC, in PHP per month. */
export function sssEmployerPhp(
  compensationPhp: number,
  a: CalculatorAssumptions["sss"] = calculatorAssumptions.sss,
): number {
  const msc = sssMonthlySalaryCredit(compensationPhp, a);
  const ec = msc >= a.ecThresholdPhp ? a.ecHighPhp : a.ecLowPhp;
  return msc * a.employerRate + ec;
}

/** Employer PhilHealth share, in PHP per month. */
export function philHealthEmployerPhp(
  compensationPhp: number,
  a: CalculatorAssumptions["philHealth"] = calculatorAssumptions.philHealth,
): number {
  return clamp(compensationPhp, a.floorPhp, a.ceilingPhp) * a.premiumRate * a.employerShare;
}

/** Employer Pag-IBIG contribution, in PHP per month. */
export function pagIbigEmployerPhp(
  compensationPhp: number,
  a: CalculatorAssumptions["pagIbig"] = calculatorAssumptions.pagIbig,
): number {
  return Math.min(compensationPhp, a.salaryCapPhp) * a.employerRate;
}

/** Monthly employer cost breakdown in USD (unrounded). */
export function monthlyBreakdown(
  input: CalculatorInput,
  options: CalculatorOptions = {},
): MonthlyBreakdown & { phpPerUsd: number } {
  const a = options.assumptions ?? calculatorAssumptions;
  const salary = sanitizeAmount(input.salaryUsd);
  const fxInput = sanitizeAmount(input.phpPerUsd);
  const phpPerUsd = fxInput >= 1 ? fxInput : pricing.fx.phpPerUsd;
  const salaryPhp = salary * phpPerUsd;

  return {
    phpPerUsd,
    baseSalary: salary,
    thirteenthMonth: salary / a.thirteenthMonth.monthsPerYear,
    sss: sssEmployerPhp(salaryPhp, a.sss) / phpPerUsd,
    philHealth: philHealthEmployerPhp(salaryPhp, a.philHealth) / phpPerUsd,
    pagIbig: pagIbigEmployerPhp(salaryPhp, a.pagIbig) / phpPerUsd,
    hmo: sanitizeAmount(input.hmoUsd),
    bonus: sanitizeAmount(input.bonusUsd),
    eorFee: options.eorFeeUsd ?? pricing.eorFee.amount,
  };
}

/** Full estimate for a period. Amounts are rounded to cents. */
export function calculateEorCost(
  input: CalculatorInput,
  period: Period = "monthly",
  options: CalculatorOptions = {},
): CalculatorResult {
  const { phpPerUsd, ...monthly } = monthlyBreakdown(input, options);
  const factor = period === "annual" ? 12 : 1;

  const breakdown = Object.fromEntries(
    Object.entries(monthly).map(([key, value]) => [key, roundCents(value * factor)]),
  ) as MonthlyBreakdown;

  const recurringUnrounded = Object.values(monthly).reduce((sum, v) => sum + v, 0) * factor;

  return {
    period,
    phpPerUsd,
    breakdown,
    recurringTotal: roundCents(recurringUnrounded),
    oneOffRecruitment: input.includeRecruitment
      ? (options.recruitmentFeeUsd ?? pricing.recruitmentFee.amount)
      : 0,
    recurringTotalPhp: roundCents(recurringUnrounded * phpPerUsd),
  };
}

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const php = new Intl.NumberFormat("en-PH", {
  style: "currency",
  currency: "PHP",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export const formatUsd = (n: number) => usd.format(n);
export const formatPhp = (n: number) => php.format(n);

export type PhpCalculatorInput = {
  /** Monthly base salary in PHP (how clients think about Philippine pay). */
  salaryPhp: number;
  /** Monthly HMO / health cover in PHP. */
  hmoPhp?: number;
  /** Monthly allowances in PHP. */
  allowancesPhp?: number;
  /** PHP per 1 USD. Defaults to pricing.fx.phpPerUsd. */
  phpPerUsd?: number;
  /** Include the one-off recruitment fee. */
  includeRecruitment?: boolean;
};

/** The FX rate calculateEorCost will use for the given override. */
export function resolvePhpPerUsd(phpPerUsd?: number): number {
  const fx = sanitizeAmount(phpPerUsd);
  return fx >= 1 ? fx : pricing.fx.phpPerUsd;
}

/**
 * PHP-denominated inputs → the same estimate as calculateEorCost. This is
 * the only PHP→USD conversion step; all statutory maths stays in
 * calculateEorCost and the rates in src/config/pricing.ts.
 */
export function calculateEorCostFromPhp(
  input: PhpCalculatorInput,
  period: Period = "monthly",
  options: CalculatorOptions = {},
): CalculatorResult {
  const phpPerUsd = resolvePhpPerUsd(input.phpPerUsd);
  return calculateEorCost(
    {
      salaryUsd: sanitizeAmount(input.salaryPhp) / phpPerUsd,
      hmoUsd: sanitizeAmount(input.hmoPhp) / phpPerUsd,
      bonusUsd: sanitizeAmount(input.allowancesPhp) / phpPerUsd,
      phpPerUsd,
      includeRecruitment: input.includeRecruitment,
    },
    period,
    options,
  );
}
