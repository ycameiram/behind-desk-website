/**
 * The positions an applicant can choose: every role in the eight fields we
 * recruit for (content/shared/talent-fields.ts), grouped by field, plus
 * "Other" with their own words.
 */
import { talentFields } from "@/content/shared/talent-fields";

export const OTHER_POSITION = "other";

export type PositionOption = { key: string; field: string; role: string };
export type PositionGroup = { field: string; options: readonly PositionOption[] };

export function positionKey(field: string, role: string): string {
  return `${field} / ${role}`;
}

export const positionGroups: readonly PositionGroup[] = talentFields.map((field) => ({
  field: field.title,
  options: field.roles.map((role) => ({
    key: positionKey(field.title, role),
    field: field.title,
    role,
  })),
}));

const byKey = new Map(positionGroups.flatMap((group) => group.options.map((o) => [o.key, o])));

export function findPosition(key: string): PositionOption | undefined {
  return byKey.get(key);
}
