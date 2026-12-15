import type { Icon as PhosphorIcon } from "@phosphor-icons/react";

import { readingMinutes } from "@/lib/insights/derive";

/**
 * Legal documents (/privacy, /terms, /security): the shape of the copy in
 * src/content/legal.ts and helpers the template and the verbatim test use.
 */

/** Inline run of a paragraph: plain text, or an email rendered as a mailto link. */
export type LegalInline = string | { email: string };

export type LegalBlock =
  | { type: "p"; text: readonly LegalInline[] }
  | { type: "ul"; items: readonly string[] }
  /** Label / email rows (Privacy section 10). */
  | { type: "dl"; rows: readonly { term: string; email: string }[] };

export type LegalSection = {
  /** Anchor id (stable: links point at it). */
  id: string;
  title: string;
  blocks: readonly LegalBlock[];
};

export type LegalGlanceItem = { icon: PhosphorIcon; title: string; text: string };

export type LegalDocument = {
  /** Visible H1, tab and breadcrumb label. */
  name: string;
  path: "/privacy" | "/terms" | "/security";
  /** ISO date of the text's last change, e.g. "2026-08-13". */
  updated: string;
  /** The note shown under the title (verbatim from the legacy page). */
  intro: string;
  /** "At a glance" cards: a plain-English summary, not the legal text. */
  glance: readonly LegalGlanceItem[];
  /** Navy card at the end of the article. */
  contactCard: { heading: string; body: string };
  sections: readonly LegalSection[];
};

/** Plain text of one inline run list. */
export function inlineText(text: readonly LegalInline[]): string {
  return text.map((run) => (typeof run === "string" ? run : run.email)).join("");
}

/** Plain text of a block: paragraphs as-is, list items and rows one per line. */
export function blockText(block: LegalBlock): string {
  switch (block.type) {
    case "p":
      return inlineText(block.text);
    case "ul":
      return block.items.join("\n");
    case "dl":
      return block.rows.map((row) => `${row.term}: ${row.email}`).join("\n");
  }
}

/** The full legal text (intro and sections), for reading time and tests. */
export function legalPlainText(doc: LegalDocument): string {
  const sections = doc.sections.map((s) => [s.title, ...s.blocks.map(blockText)].join("\n"));
  return [doc.intro, ...sections].join("\n\n");
}

/** Reading time of the legal text, on the same scale as articles. */
export function legalReadingMinutes(doc: LegalDocument): number {
  return readingMinutes(legalPlainText(doc));
}

/** Two-digit section number, as drawn: "01", "02"… */
export function sectionNumber(index: number): string {
  return String(index + 1).padStart(2, "0");
}

/** "13 August 2026" from "2026-08-13" (UTC: the date never shifts by timezone). */
export function formatLegalDate(iso: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`));
}
