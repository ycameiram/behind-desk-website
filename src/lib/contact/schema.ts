/**
 * Contact form validation, shared by the client (react-hook-form via
 * zodResolver) and the server action, which re-validates everything.
 * Messages are plain language from content/contact.ts.
 */
import "@/lib/zod-config";

import { z } from "zod";

import { contactCountryCodes, contactErrors, contactTopicIds } from "@/content/contact";

export const NAME_MIN = 2;
export const NAME_MAX = 100;
export const EMAIL_MAX = 254;
export const COMPANY_MAX = 120;
export const MESSAGE_MIN = 10;
export const MESSAGE_MAX = 2000;

/** Optional text inputs post "" when empty: treat that as absent. */
const optionalText = (schema: z.ZodString) =>
  z
    .union([z.literal(""), schema])
    .optional()
    .transform((value) => (value ? value : undefined));

/** An https:// link with a real domain (LinkedIn profile or CV). */
const httpsUrl = z
  .string()
  .trim()
  .pipe(z.url({ protocol: /^https$/, hostname: z.regexes.domain }));

export const contactSchema = z
  .object({
    topic: z.enum(contactTopicIds, { error: contactErrors.topic }),
    name: z
      .string({ error: contactErrors.name })
      .trim()
      .min(NAME_MIN, contactErrors.name)
      .max(NAME_MAX, contactErrors.nameTooLong),
    email: z
      .string({ error: contactErrors.email })
      .trim()
      .max(EMAIL_MAX, contactErrors.emailTooLong)
      .pipe(z.email(contactErrors.email))
      .transform((value) => value.toLowerCase()),
    company: optionalText(z.string().trim().max(COMPANY_MAX, contactErrors.companyTooLong)),
    country: z
      .enum(["", ...contactCountryCodes], { error: contactErrors.country })
      .optional()
      .transform((value) => (value ? value : undefined)),
    profileUrl: z.string().optional(),
    message: z
      .string({ error: contactErrors.messageTooShort })
      .trim()
      .min(MESSAGE_MIN, contactErrors.messageTooShort)
      .max(MESSAGE_MAX, contactErrors.messageTooLong),
    consent: z.literal(true, { error: contactErrors.consent }),
    /** Honeypot: people never see it, so anything in it means a bot. */
    website: z.string().max(0),
    startedAt: z.number(),
  })
  .refine((data) => data.topic !== "careers" || httpsUrl.safeParse(data.profileUrl).success, {
    path: ["profileUrl"],
    message: contactErrors.profileUrl,
    // Run even while other fields are invalid, so every error shows at once.
    when: () => true,
  })
  .transform(({ profileUrl, company, country, ...data }) => {
    // Careers hides company and country and asks for a profile link instead;
    // drop whatever the hidden fields still hold from an earlier topic.
    const careers = data.topic === "careers";
    return {
      ...data,
      company: careers ? undefined : company,
      country: careers ? undefined : country,
      profileUrl: careers ? profileUrl?.trim() : undefined,
    };
  });

/** What the form holds (strings straight from the inputs). */
export type ContactFormValues = z.input<typeof contactSchema>;
/** What the server delivers after validation. */
export type ContactSubmission = z.output<typeof contactSchema>;
export type ContactField = keyof ContactFormValues;
