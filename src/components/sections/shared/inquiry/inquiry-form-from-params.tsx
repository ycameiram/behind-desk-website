"use client";

import { useSearchParams } from "next/navigation";

import { InquiryForm } from "@/components/sections/shared/inquiry/inquiry-form";
import { parseTopicParam } from "@/lib/contact-params";

/**
 * Reads ?topic= (deep links from the service pages). Render inside
 * <Suspense> with a plain <InquiryForm /> as the fallback.
 */
export function InquiryFormFromParams() {
  const topic = parseTopicParam(useSearchParams().get("topic"));
  return <InquiryForm key={topic ?? "none"} initialTopic={topic} />;
}
