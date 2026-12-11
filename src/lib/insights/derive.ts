import GithubSlugger from "github-slugger";

/**
 * Values derived from an article's raw MDX source at build time: reading
 * time, word count and the "On this page" headings. Pure string functions
 * (unit-tested); the loader reads the files.
 */

export const WORDS_PER_MINUTE = 220;

export type InsightHeading = { id: string; text: string };

/** The body without the YAML frontmatter block. */
export function stripFrontmatter(source: string): string {
  return source.replace(/^﻿?---\r?\n[\s\S]*?\r?\n---\r?\n?/, "");
}

/** Body text with JSX tags (open, close, self-closing, multi-line) removed. */
function proseOf(source: string): string {
  return stripFrontmatter(source)
    .replace(/^(?:import|export)\s.*$/gm, "")
    .replace(/<\/?[A-Za-z][\w.]*(?:\s+(?:[^<>"']|"[^"]*"|'[^']*'|\{[^}]*\})*)?\s*\/?>/g, " ");
}

/** Words in the body: tokens with at least one letter or digit. */
export function wordCount(source: string): number {
  return proseOf(source)
    .split(/\s+/)
    .filter((token) => /[\p{L}\p{N}]/u.test(token)).length;
}

/** Minutes at 220 words a minute, rounded, never less than 1. */
export function readingMinutes(source: string): number {
  return Math.max(1, Math.round(wordCount(source) / WORDS_PER_MINUTE));
}

/** Markdown heading text as rendered text (what rehype-slug reads). */
function headingText(markdown: string): string {
  return markdown
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1") // links and images → label
    .replace(/`([^`]*)`/g, "$1")
    .replace(/(\*\*|__)(.+?)\1/g, "$2")
    .replace(/(^|[^\w])[*_]([^*_]+)[*_](?=[^\w]|$)/g, "$1$2")
    .replace(/<[^>]+>/g, "")
    .trim();
}

/**
 * Every `##` heading as { id, text }. Ids come from github-slugger fed with
 * every heading in document order (as rehype-slug does), so duplicates get
 * the same "-1" suffixes the rendered page does.
 */
export function extractHeadings(source: string): InsightHeading[] {
  const slugger = new GithubSlugger();
  const headings: InsightHeading[] = [];
  let fence: string | null = null;
  for (const line of stripFrontmatter(source).split(/\r?\n/)) {
    const fenceMatch = /^\s*(```|~~~)/.exec(line);
    if (fenceMatch) {
      fence = fence === null ? fenceMatch[1] : fence === fenceMatch[1] ? null : fence;
      continue;
    }
    if (fence) continue;
    const match = /^ {0,3}(#{1,6})\s+(.+?)\s*#*\s*$/.exec(line);
    if (!match) continue;
    const text = headingText(match[2]);
    const id = slugger.slug(text);
    if (match[1].length === 2) headings.push({ id, text });
  }
  return headings;
}

/** All derived values for one source file. */
export function deriveFromSource(source: string) {
  return {
    readingMinutes: readingMinutes(source),
    wordCount: wordCount(source),
    headings: extractHeadings(source),
  };
}
