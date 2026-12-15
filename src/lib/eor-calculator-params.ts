/**
 * EOR calculator ⇄ URL query params, so estimates can be shared.
 *
 * Every param is validated independently (zod): one bad value falls back to
 * its default without discarding the rest. Defaults are omitted when
 * serializing, so the bare page URL stays clean.
 */
import "@/lib/zod-config";

import { z } from "zod";

import { pricing } from "@/config/pricing";
import type { Period } from "@/lib/calculator";

export const SALARY_MIN_PHP = 1_000;
export const SALARY_MAX_PHP = 5_000_000;
export const EXTRA_MAX_PHP = 1_000_000;
export const FX_MIN = 1;
export const FX_MAX = 1_000;

export type EorCalculatorState = {
  salaryPhp: number;
  recruit: boolean;
  hmoPhp: number;
  allowancesPhp: number;
  phpPerUsd: number;
  period: Period;
};

export const defaultEorCalculatorState: EorCalculatorState = {
  salaryPhp: 50_000,
  recruit: false,
  hmoPhp: 0,
  allowancesPhp: 0,
  phpPerUsd: pricing.fx.phpPerUsd,
  period: "monthly",
};

const salarySchema = z.coerce.number().min(SALARY_MIN_PHP).max(SALARY_MAX_PHP).transform(Math.round);
const extraSchema = z.coerce.number().min(0).max(EXTRA_MAX_PHP).transform(Math.round);
const fxSchema = z.coerce.number().min(FX_MIN).max(FX_MAX);
const boolSchema = z.enum(["0", "1"]).transform((v) => v === "1");
const periodSchema = z.enum(["monthly", "annual"]);

type Parser<T> = { safeParse(value: unknown): { success: true; data: T } | { success: false } };

function pick<T>(schema: Parser<T>, raw: string | null, fallback: T): T {
  if (raw === null) return fallback;
  const parsed = schema.safeParse(raw);
  return parsed.success ? parsed.data : fallback;
}

/** Read calculator state from query params; anything invalid → defaults. */
export function parseEorCalculatorParams(params: URLSearchParams): EorCalculatorState {
  const d = defaultEorCalculatorState;
  return {
    salaryPhp: pick(salarySchema, params.get("salary"), d.salaryPhp),
    recruit: pick(boolSchema, params.get("recruit"), d.recruit),
    hmoPhp: pick(extraSchema, params.get("hmo"), d.hmoPhp),
    allowancesPhp: pick(extraSchema, params.get("allowances"), d.allowancesPhp),
    phpPerUsd: pick(fxSchema, params.get("fx"), d.phpPerUsd),
    period: pick(periodSchema, params.get("period"), d.period),
  };
}

/** Query string ("" when everything is at its default). */
export function serializeEorCalculatorParams(state: EorCalculatorState): string {
  const d = defaultEorCalculatorState;
  const params = new URLSearchParams();
  if (state.salaryPhp !== d.salaryPhp) params.set("salary", String(state.salaryPhp));
  if (state.recruit !== d.recruit) params.set("recruit", "1");
  if (state.hmoPhp !== d.hmoPhp) params.set("hmo", String(state.hmoPhp));
  if (state.allowancesPhp !== d.allowancesPhp) params.set("allowances", String(state.allowancesPhp));
  if (state.phpPerUsd !== d.phpPerUsd) params.set("fx", String(state.phpPerUsd));
  if (state.period !== d.period) params.set("period", state.period);
  return params.toString();
}
