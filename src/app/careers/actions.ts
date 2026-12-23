"use server";

import { headers } from "next/headers";

import { deliverApplication } from "@/lib/careers/deliver";
import { applicationSchema, type ApplicationField } from "@/lib/careers/schema";
import { isLikelySpam } from "@/lib/contact/deliver";
import { cleanPageUrl, clientIp } from "@/lib/request-context";

export type ApplicationFieldErrors = Partial<Record<ApplicationField, string>>;

export type ApplicationActionResult =
  | { status: "success" }
  | { status: "invalid"; fieldErrors: ApplicationFieldErrors }
  | { status: "error" };

/**
 * Careers application submit. Re-validates everything the browser sent and
 * reports success ONLY when the sheet or the email confirmed it has the
 * application, or for spam, which is silently dropped.
 */
export async function submitApplication(
  values: unknown,
  context: { pageUrl?: unknown } = {},
): Promise<ApplicationActionResult> {
  const now = Date.now();
  const raw = typeof values === "object" && values !== null ? values : {};
  if (isLikelySpam(raw, now)) return { status: "success" };

  const parsed = applicationSchema.safeParse(values);
  if (!parsed.success) {
    const fieldErrors: ApplicationFieldErrors = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0];
      if (typeof field === "string") fieldErrors[field as ApplicationField] ??= issue.message;
    }
    return { status: "invalid", fieldErrors };
  }

  const result = await deliverApplication(parsed.data, {
    ip: clientIp(await headers()),
    pageUrl: cleanPageUrl(context.pageUrl),
    now,
  });
  return result.ok ? { status: "success" } : { status: "error" };
}
