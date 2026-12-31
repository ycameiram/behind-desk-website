/**
 * The careers application's steps. Kept apart from schema.ts so the form can
 * show them without downloading the validation libraries.
 */
import type { ApplicationField } from "@/lib/careers/schema";

/** The three steps of the form and the fields on each, in screen order. */
export const APPLICATION_STEPS = [
  ["name", "email", "phone", "position"],
  ["experience", "resumeUrl", "portfolioUrl", "introUrl"],
  ["rate", "startDate", "hours", "availability", "consent"],
] as const satisfies readonly (readonly ApplicationField[])[];

/** Field order on screen, for focusing the first invalid one. */
export const APPLICATION_FIELD_ORDER: readonly ApplicationField[] = APPLICATION_STEPS.flat();

/** The step (0-based) a field is on. */
export function stepOf(field: ApplicationField): number {
  return APPLICATION_STEPS.findIndex((fields) => (fields as readonly string[]).includes(field));
}
