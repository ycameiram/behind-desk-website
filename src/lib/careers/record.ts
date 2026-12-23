/**
 * One application as labelled columns, in the order of the Google Sheet.
 * The sheet row and the email are both built from this, so they always
 * agree. The header names are the sheet's first row (docs/careers/APPLICATIONS.md).
 */
import { careersApplication } from "@/content/careers";
import type { Availability, ApplicationSubmission } from "@/lib/careers/schema";

export const SHEET_HEADERS = [
  "Submitted at",
  "Full name",
  "Email",
  "Phone",
  "Position",
  "Field",
  "Skills and experience",
  "Résumé/CV",
  "Portfolio",
  "Expected rate",
  "Earliest start",
  "Hours and time zone",
  "Availability",
  "Introduction",
  "Page",
] as const;

export type SheetHeader = (typeof SHEET_HEADERS)[number];
export type ApplicationRecord = Record<SheetHeader, string>;

export function availabilityLabel(value: Availability): string {
  return careersApplication.availability.options.find((o) => o.value === value)?.label ?? value;
}

export function buildRecord(
  submission: ApplicationSubmission,
  pageUrl: string | null,
  now: number,
): ApplicationRecord {
  return {
    "Submitted at": new Date(now).toISOString(),
    "Full name": submission.name,
    Email: submission.email,
    Phone: submission.phone,
    Position: submission.position.role,
    Field: submission.position.field,
    "Skills and experience": submission.experience,
    "Résumé/CV": submission.resumeUrl,
    Portfolio: submission.portfolioUrl ?? "",
    "Expected rate": submission.rate,
    "Earliest start": submission.startDate,
    "Hours and time zone": submission.hours,
    Availability: availabilityLabel(submission.availability),
    Introduction: submission.introUrl,
    Page: pageUrl ?? "",
  };
}

/**
 * Spreadsheets run a cell that starts with = + - @ (or a tab or return) as a
 * formula. A leading apostrophe keeps it as plain text and is not shown.
 */
export function toSheetCell(value: string): string {
  return /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
}

export function toSheetRow(record: ApplicationRecord): ApplicationRecord {
  const row = { ...record };
  for (const header of SHEET_HEADERS) row[header] = toSheetCell(record[header]);
  return row;
}
