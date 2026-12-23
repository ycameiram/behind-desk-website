/**
 * Careers application validation, shared by the client (react-hook-form via
 * zodResolver) and the server action, which re-validates everything.
 * Messages are plain language from content/careers.ts.
 */
import "@/lib/zod-config";

import { z } from "zod";

import { careersApplication } from "@/content/careers";
import { contactErrors } from "@/content/contact";
import { findPosition, OTHER_POSITION } from "@/lib/careers/positions";
import { formatPhone } from "@/lib/phone";

const { errors } = careersApplication;

export const NAME_MAX = 100;
export const EMAIL_MAX = 254;
export const SHORT_MAX = 120;
export const EXPERIENCE_MIN = 20;
export const EXPERIENCE_MAX = 3000;
export const URL_MAX = 2048;
/** How far ahead a start date may be. */
const START_MAX_DAYS = 2 * 366;
const DAY_MS = 24 * 60 * 60 * 1000;

export const availabilityValues = ["full-time", "part-time", "either"] as const;
export type Availability = (typeof availabilityValues)[number];

const requiredText = (max: number, message: string) =>
  z.string({ error: message }).trim().min(1, message).max(max, errors.tooLong);

/** An https:// link with a real domain. */
const httpsUrl = z
  .string({ error: errors.link })
  .trim()
  .max(URL_MAX, errors.tooLong)
  .pipe(z.url({ protocol: /^https$/, hostname: z.regexes.domain, error: errors.link }));

/**
 * The country picked beside the number, and the number as typed. Valid only
 * when it is a real number for that country; delivered in international
 * format ("+63 917 123 4567").
 */
const phone = z
  .object({ country: z.string(), number: z.string() }, { error: errors.phone })
  .transform((value, ctx) => {
    if (value.number.length > 40) {
      ctx.addIssue({ code: "custom", message: errors.tooLong });
      return z.NEVER;
    }
    const formatted = formatPhone(value.country, value.number);
    if (!formatted) {
      ctx.addIssue({ code: "custom", message: errors.phone });
      return z.NEVER;
    }
    return formatted;
  });

/** A role from the list, or "Other" with the applicant's own words. */
const position = z
  .object({ key: z.string(), other: z.string() }, { error: errors.position })
  .transform((value, ctx) => {
    if (value.key === OTHER_POSITION) {
      const other = value.other.trim();
      if (!other || other.length > SHORT_MAX) {
        ctx.addIssue({ code: "custom", message: other ? errors.tooLong : errors.positionOther });
        return z.NEVER;
      }
      return { field: "", role: other };
    }
    const option = findPosition(value.key);
    if (!option) {
      ctx.addIssue({ code: "custom", message: errors.position });
      return z.NEVER;
    }
    return { field: option.field, role: option.role };
  });

/**
 * YYYY-MM-DD from a date input, from yesterday (UTC, so no time zone turns
 * "today" into the past) up to about two years ahead.
 */
const startDate = z
  .string({ error: errors.startDate })
  .trim()
  .regex(/^\d{4}-\d{2}-\d{2}$/, errors.startDate)
  .refine((value) => {
    const time = Date.parse(`${value}T00:00:00Z`);
    if (Number.isNaN(time)) return false;
    const now = Date.now();
    return time >= now - 2 * DAY_MS && time <= now + START_MAX_DAYS * DAY_MS;
  }, errors.startDate);

export const applicationSchema = z.object({
  name: z.string({ error: errors.name }).trim().min(2, errors.name).max(NAME_MAX, errors.tooLong),
  email: z
    .string({ error: errors.email })
    .trim()
    .max(EMAIL_MAX, errors.tooLong)
    .pipe(z.email(errors.email))
    .transform((value) => value.toLowerCase()),
  phone,
  position,
  experience: z
    .string({ error: errors.experience })
    .trim()
    .min(EXPERIENCE_MIN, errors.experience)
    .max(EXPERIENCE_MAX, errors.tooLong),
  resumeUrl: httpsUrl,
  /** Optional: an empty input posts "". */
  portfolioUrl: z.union([z.literal("").transform(() => undefined), httpsUrl]).optional(),
  rate: requiredText(SHORT_MAX, errors.rate),
  startDate,
  hours: requiredText(SHORT_MAX, errors.hours),
  availability: z.enum(availabilityValues, { error: errors.availability }),
  introUrl: httpsUrl,
  consent: z.literal(true, { error: contactErrors.consent }),
  /** Honeypot: people never see it, so anything in it means a bot. */
  website: z.string().max(0),
  startedAt: z.number(),
});

/** What the form holds (strings straight from the inputs). */
export type ApplicationFormValues = z.input<typeof applicationSchema>;
/** What the server delivers after validation. */
export type ApplicationSubmission = z.output<typeof applicationSchema>;
export type ApplicationField = keyof ApplicationFormValues;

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
