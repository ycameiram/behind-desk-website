import { zodResolver } from "@hookform/resolvers/zod";
import type { Resolver } from "react-hook-form";

import type { ApplicationValues } from "@/components/sections/careers/application/types";
import { applicationSchema, type ApplicationSubmission } from "@/lib/careers/schema";

/** The form's checks, in their own download: load through use-application-form.ts. */
export const applicationResolver = zodResolver(applicationSchema) as unknown as Resolver<
  ApplicationValues,
  unknown,
  ApplicationSubmission
>;
