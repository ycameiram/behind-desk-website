import type { ContactFormValues } from "@/lib/contact/schema";

/**
 * The form's own value shape: the schema input, except that the consent box
 * starts unticked (the schema only accepts `true`).
 */
export type ContactFormInput = Omit<ContactFormValues, "consent"> & { consent: boolean };

export type ContactFormStatus = "idle" | "sending" | "error" | "success";

/** Field order on screen: error summary order and first-invalid focus. */
export const FIELD_ORDER = [
  "name",
  "email",
  "company",
  "country",
  "profileUrl",
  "message",
  "consent",
] as const;
