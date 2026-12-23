import type { FieldErrors, UseFormRegister } from "react-hook-form";

import type { ContactFormValues } from "@/lib/contact/schema";

/**
 * The form's own value shape: the schema input, except that the consent box
 * starts unticked (the schema only accepts `true`).
 */
export type InquiryValues = Omit<ContactFormValues, "consent"> & { consent: boolean };
export type InquiryStatus = "idle" | "sending" | "error" | "success";

/**
 * all: choose a topic. automation: that topic only. (Careers has its own
 * application form: components/sections/careers/application.)
 */
export type InquiryMode = "all" | "automation";

export type InquiryFieldsProps = {
  /** Unique per form, so ids never clash with a page kept in the background. */
  idPrefix: string;
  register: UseFormRegister<InquiryValues>;
  errors: FieldErrors<InquiryValues>;
};

/** Field order on screen, for focusing the first invalid one. */
export const FIELD_ORDER = [
  "name",
  "email",
  "company",
  "profileUrl",
  "country",
  "field",
  "residence",
  "business",
  "tools",
  "message",
  "goal",
  "consent",
] as const;
