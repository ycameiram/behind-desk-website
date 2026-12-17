/**
 * Inquiry form validation, shared by the client (react-hook-form via
 * zodResolver) and the server action, which re-validates everything.
 * Messages are plain language from content/contact.ts.
 */
import "@/lib/zod-config";

import { z } from "zod";

import { contactErrors, contactTopicIds, contactTopics } from "@/content/contact";

export const NAME_MAX = 100;
export const EMAIL_MAX = 254;
export const SHORT_MAX = 120;
export const LONG_MAX = 500;
export const MESSAGE_MIN = 10;
export const MESSAGE_MAX = 2000;

/** Optional text inputs post "" when empty: treat that as absent. */
const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max, contactErrors.tooLong)
    .optional()
    .transform((value) => (value ? value : undefined));

/** An https:// link with a real domain (LinkedIn profile or CV). */
const httpsUrl = z
  .string()
  .trim()
  .max(2048)
  .pipe(z.url({ protocol: /^https$/, hostname: z.regexes.domain }));

/** Run a check even while other fields are invalid, so every error shows. */
const always = { when: () => true };

export const contactSchema = z
  .object({
    topic: z.enum(contactTopicIds, { error: contactErrors.topic }),
    name: z
      .string({ error: contactErrors.name })
      .trim()
      .min(2, contactErrors.name)
      .max(NAME_MAX, contactErrors.nameTooLong),
    email: z
      .string({ error: contactErrors.email })
      .trim()
      .max(EMAIL_MAX, contactErrors.emailTooLong)
      .pipe(z.email(contactErrors.email))
      .transform((value) => value.toLowerCase()),
    company: optionalText(SHORT_MAX),
    country: optionalText(SHORT_MAX),
    /** Talent and careers. */
    field: optionalText(SHORT_MAX),
    /** Employer of Record. */
    residence: optionalText(SHORT_MAX),
    /** Automation. */
    business: optionalText(SHORT_MAX),
    tools: optionalText(LONG_MAX),
    goal: optionalText(LONG_MAX),
    /** Careers. */
    profileUrl: z.string().optional(),
    message: z.string().trim().max(MESSAGE_MAX, contactErrors.messageTooLong).optional(),
    consent: z.literal(true, { error: contactErrors.consent }),
    /** Honeypot: people never see it, so anything in it means a bot. */
    website: z.string().max(0),
    startedAt: z.number(),
  })
  .refine((data) => String(data.message ?? "").trim().length >= MESSAGE_MIN, {
    path: ["message"],
    // The wording follows the topic; an unknown topic falls back to "other".
    error: (issue) => messageError(issue.input),
    ...always,
  })
  .refine((data) => data.topic !== "automation" || Boolean(data.business), {
    path: ["business"],
    message: contactErrors.business,
    ...always,
  })
  .refine((data) => data.topic !== "careers" || httpsUrl.safeParse(data.profileUrl).success, {
    path: ["profileUrl"],
    message: contactErrors.profileUrl,
    ...always,
  })
  .transform(({ message, ...data }) => {
    // Drop whatever the fields of another topic still hold.
    const only = <T>(topics: readonly string[], value: T) =>
      topics.includes(data.topic) ? value : undefined;
    return {
      ...data,
      message: message ?? "",
      company: data.topic === "careers" ? undefined : data.company,
      field: only(["talent", "careers"], data.field),
      residence: only(["eor"], data.residence),
      business: only(["automation"], data.business),
      tools: only(["automation"], data.tools),
      goal: only(["automation"], data.goal),
      profileUrl: only(["careers"], data.profileUrl?.trim()),
    };
  });

function messageError(input: unknown): string {
  const topic = (input as { topic?: unknown } | null)?.topic;
  const id = contactTopicIds.find((candidate) => candidate === topic) ?? "other";
  return contactTopics[id].messageError;
}

/** What the form holds (strings straight from the inputs). */
export type ContactFormValues = z.input<typeof contactSchema>;
/** What the server delivers after validation. */
export type ContactSubmission = z.output<typeof contactSchema>;
export type ContactField = keyof ContactFormValues;
