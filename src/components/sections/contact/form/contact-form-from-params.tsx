"use client";

import { useSearchParams } from "next/navigation";

import { ContactForm } from "@/components/sections/contact/form/contact-form";
import { parseTopicParam } from "@/lib/contact-params";

/**
 * Reads ?topic= (deep links from Home, About and Talent). Render inside
 * <Suspense>: the prerendered shell shows the step 1 fallback, then a valid
 * topic opens step 2 with it preselected.
 */
export function ContactFormFromParams() {
  const topic = parseTopicParam(useSearchParams().get("topic"));
  return <ContactForm key={topic ?? "none"} initialTopic={topic} />;
}
