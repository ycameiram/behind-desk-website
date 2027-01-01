import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { PUBLIC_ROUTES } from "@/config/routes";
import { receptionistPages, servicePages } from "@/content/services";
import { aiReceptionistPage } from "@/content/services/ai-receptionist";
import type { ServicePage } from "@/content/services/types";
import { publishedSlugs } from "@/lib/insights/visibility";
import { servicePageJsonLd } from "@/lib/seo/service-page-jsonld";

const pages: readonly ServicePage[] = [...Object.values(servicePages).flat(), ...receptionistPages];
const insights = path.join(process.cwd(), "content", "insights");
const published = publishedSlugs(
  readdirSync(insights)
    .filter((name) => name.endsWith(".mdx"))
    .map((name) => ({ name, source: readFileSync(path.join(insights, name), "utf8") })),
);
const routes = PUBLIC_ROUTES.map((route) => route.path as string);

describe.each(pages.map((page) => [page.name, page] as const))("%s page", (_name, page) => {
  it("sits below its service and is listed for search", () => {
    expect(page.meta.path.startsWith(`${page.hub?.href ?? page.parent.href}/`)).toBe(true);
    expect(routes).toContain(page.meta.path);
    expect(existsSync(path.join(process.cwd(), "src/app", page.meta.path, "page.tsx"))).toBe(true);
  });

  it("has a title and description that fit in search results", () => {
    expect(`${page.meta.title} | BehindDesk Global`.length).toBeLessThanOrEqual(60);
    expect(page.meta.description.length).toBeGreaterThanOrEqual(120);
    expect(page.meta.description.length).toBeLessThanOrEqual(160);
  });

  it("quotes no price, and claims no certificate or partnership", () => {
    const text = JSON.stringify(page);
    expect(text).not.toMatch(/[$₱£€]\s?\d/);
    expect(text).not.toMatch(/\bISO\b|certified|official partner/i);
  });

  it("links only to live pages", () => {
    for (const { href } of page.related.items) {
      const slug = href.startsWith("/insights/") ? href.slice("/insights/".length) : null;
      if (slug) expect(published).toContain(slug);
      else expect(routes).toContain(href);
    }
  });

  it("has unique row names and questions", () => {
    const rows = page.table.rows.map((row) => row[0]);
    const questions = page.faq.items.map((item) => item.question);
    expect(new Set(rows).size).toBe(rows.length);
    expect(new Set(questions).size).toBe(questions.length);
  });

  it("describes itself as a service without an offer price", () => {
    const service = servicePageJsonLd(page)[1];
    expect(service["@type"]).toBe("Service");
    expect(JSON.stringify(service)).not.toMatch(/"price\w*":/i);
  });
});

describe("receptionist pages for one kind of business", () => {
  it("are linked from the general page", () => {
    const links = aiReceptionistPage.related.items.map((item) => item.href);
    for (const page of receptionistPages) expect(links).toContain(page.meta.path);
  });

  it("name the general page in their breadcrumb data", () => {
    for (const page of receptionistPages) {
      const trail = JSON.stringify(servicePageJsonLd(page)[0]);
      expect(trail).toContain(`${aiReceptionistPage.meta.path}"`);
    }
  });

  it("share no question, row or task text, so each page says something of its own", () => {
    const own = (page: ServicePage) => [
      ...page.faq.items.flatMap((item) => [item.question, item.answer]),
      ...page.table.rows.map((row) => row.join()),
      ...page.tasks.items.map((item) => item.text),
      ...(page.checklist?.items ?? []),
    ];
    const all = [aiReceptionistPage, ...receptionistPages].flatMap(own);
    expect(new Set(all).size).toBe(all.length);
  });

  it("never let the assistant answer an allergy question", () => {
    const page = receptionistPages.find((item) => item.id === "restaurant-receptionist");
    const row = page?.table.rows.find((cells) => cells[0] === "About an allergy");
    expect(row?.[1]).toContain("gives no answer");
  });
});

it("paraplanning says the work is administrative, not advice", () => {
  const page = pages.find((item) => item.id === "paraplanning");
  expect(page?.hero.lead).toContain("do not give regulated advice");
});
