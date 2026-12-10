/**
 * Pricing and EOR calculator assumptions.
 *
 * EVERY rate in this file is PENDING PAYROLL VERIFICATION. Do not present
 * any figure as final until payroll has signed off and `verified` is set to
 * true for that entry (and `verifiedOn` records the date).
 *
 * Statutory figures are carried over from the legacy site's stated
 * assumptions (see legacy/index.html, "Calculation assumptions").
 */

export type VerificationStatus = {
  verified: boolean;
  status: "pending payroll verification" | "verified";
  verifiedOn: string | null;
};

const PENDING: VerificationStatus = {
  verified: false,
  status: "pending payroll verification",
  verifiedOn: null,
};

export const pricing = {
  currency: "USD",

  /** EOR service fee, per employee per month (USD). */
  eorFee: { amount: 190, per: "employee/month", ...PENDING },

  /** Optional recruitment fee, one-off per placement (USD). */
  recruitmentFee: { amount: 300, per: "placement (one-off)", ...PENDING },

  /** Default PHP per 1 USD. The user can override this in the calculator. */
  fx: { phpPerUsd: 58, ...PENDING },
} as const;

export const calculatorAssumptions = {
  /** 13th-month pay: one month's base salary per year, provisioned monthly. */
  thirteenthMonth: { monthsPerYear: 12, ...PENDING },

  /** SSS employer share, with Employees' Compensation (EC) on top. */
  sss: {
    employerRate: 0.1,
    mscMinPhp: 5_000,
    mscMaxPhp: 35_000,
    /** MSC brackets are in PHP 500 steps. */
    mscStepPhp: 500,
    /** EC is PHP 10 below this MSC and PHP 30 at or above it. */
    ecThresholdPhp: 15_000,
    ecLowPhp: 10,
    ecHighPhp: 30,
    ...PENDING,
  },

  /** PhilHealth premium, split equally between employer and employee. */
  philHealth: {
    premiumRate: 0.05,
    employerShare: 0.5,
    floorPhp: 10_000,
    ceilingPhp: 100_000,
    ...PENDING,
  },

  /** Pag-IBIG (HDMF) employer contribution. */
  pagIbig: {
    employerRate: 0.02,
    salaryCapPhp: 10_000,
    ...PENDING,
  },
} as const;

export type Pricing = typeof pricing;
export type CalculatorAssumptions = typeof calculatorAssumptions;
