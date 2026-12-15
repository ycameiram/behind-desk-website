import { readFileSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { PUBLIC_ROUTES } from "@/config/routes";
import { blockText, formatLegalDate, type LegalDocument } from "@/lib/legal";

import { legalDocuments, privacyPolicy, securityPolicy, termsOfUse } from "./legal";

/** Decode the few entities the legacy pages use and collapse whitespace. */
function clean(html: string): string {
  return html
    .replace(/<br\s*\/?>/g, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/[ \t]+/g, " ")
    .split("\n")
    .map((line) => line.trim())
    .join("\n")
    .trim();
}

type LegacySection = { number: number; title: string; blocks: string[] };

/** The legacy page as numbered sections of paragraphs and list items. */
function legacy(file: string) {
  const html = readFileSync(path.join(process.cwd(), "legacy", file), "utf8");
  const main = html.slice(html.indexOf("<main"), html.indexOf('<a class="back"'));
  const note = clean(/<div class="note">([\s\S]*?)<\/div>/.exec(main)![1]!);
  const updated = /Last updated: ([^<]+)</.exec(main)![1]!;
  const sections: LegacySection[] = main
    .split("<h2>")
    .slice(1)
    .map((chunk) => {
      const [heading, body] = chunk.split("</h2>") as [string, string];
      const [, number, title] = /^(\d+)\. (.+)$/.exec(clean(heading))!;
      const blocks = [...body.matchAll(/<(p|ul)>([\s\S]*?)<\/\1>/g)].map(([, tag, inner]) =>
        tag === "ul"
          ? [...inner!.matchAll(/<li>([\s\S]*?)<\/li>/g)].map((m) => clean(m[1]!)).join("\n")
          : clean(inner!),
      );
      return { number: Number(number), title: title!, blocks };
    });
  return { note, updated, sections };
}

const cases: [string, LegalDocument][] = [
  ["privacy.html", privacyPolicy],
  ["terms.html", termsOfUse],
  ["security.html", securityPolicy],
];

describe.each(cases)("legal text in %s is verbatim", (file, doc) => {
  const old = legacy(file);

  it("has the same intro note and last-updated date", () => {
    expect(doc.intro).toBe(old.note);
    expect(formatLegalDate(doc.updated)).toBe(old.updated);
  });

  it("has the same numbered sections, titles and text, in order", () => {
    expect(doc.sections.map((s) => s.title)).toEqual(old.sections.map((s) => s.title));
    old.sections.forEach((section, i) => {
      expect(section.number).toBe(i + 1);
      expect(doc.sections[i]!.blocks.map(blockText)).toEqual(section.blocks);
    });
  });
});

describe("legal documents", () => {
  it("have unique section ids within each page", () => {
    for (const doc of legalDocuments) {
      const ids = doc.sections.map((s) => s.id);
      expect(new Set(ids).size).toBe(ids.length);
    }
  });

  it("list the text's last change as the sitemap date", () => {
    for (const doc of legalDocuments) {
      const route = PUBLIC_ROUTES.find((r) => r.path === doc.path);
      expect(route?.lastModified).toBe(doc.updated);
    }
  });
});
