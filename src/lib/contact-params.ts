/**
 * /contact?topic=… deep links (Home service links, About careers band,
 * Talent enquiry CTA). A valid topic opens the form on step 2, preselected.
 */
import "@/lib/zod-config";

import { z } from "zod";

import { contactTopicIds, type ContactTopicId } from "@/content/contact";

const topicSchema = z.enum(contactTopicIds);

/** Earlier board drafts used "auto"; keep those links working. */
const aliases: Readonly<Record<string, ContactTopicId>> = { auto: "automation" };

/** A topic id from a ?topic= value; missing, empty or unknown → null. */
export function parseTopicParam(value: string | null | undefined): ContactTopicId | null {
  if (!value) return null;
  const normalised = value.trim().toLowerCase();
  const parsed = topicSchema.safeParse(aliases[normalised] ?? normalised);
  return parsed.success ? parsed.data : null;
}
