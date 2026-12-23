import type { Control, FieldErrors, UseFormRegister } from "react-hook-form";

import type { ApplicationFormValues, Availability } from "@/lib/careers/schema";

/**
 * The form's own value shape: the schema input, except that the consent box
 * starts unticked and no availability is chosen yet.
 */
export type ApplicationValues = Omit<ApplicationFormValues, "consent" | "availability"> & {
  consent: boolean;
  availability: Availability | "";
};

export type ApplicationStatus = "idle" | "sending" | "error" | "success";

export type ApplicationFieldsProps = {
  /** Unique per form, so ids never clash. */
  idPrefix: string;
  register: UseFormRegister<ApplicationValues>;
  control: Control<ApplicationValues, unknown, unknown>;
  errors: FieldErrors<ApplicationValues>;
};
