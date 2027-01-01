import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { PUBLIC_ROUTES } from "@/config/routes";
import { automationIndustries } from "@/content/automation";
import { receptionistPages, servicePages } from "@/content/services";
import type { ServicePage } from "@/content/services/types";
import { publishedSlugs } from "@/lib/insights/visibility";

const pages: readonly ServicePage[] = [...Object.values(servicePages).flat(), ...receptionistPages];
const routes = PUBLIC_ROUTES.map((route) => route.path as string);
const folder = path.join(process.cwd(), "content", "insights");
const files = readdirSync(folder)
  .filter((name) => name.endsWith(".mdx"))
  .map((name) => ({ name, source: readFileSync(path.join(folder, name), "utf8") }));
const published = publishedSlugs(files);
const guides = files.filter(({ name }) => published.includes(name.replace(/\.mdx$/, "")));

/** A page that only its parent links to is hard to find, for people and for search engines. */
describe.each(pages.map((page) => [page.name, page.meta.path] as const))("%s", (_name, href) => {
  it("is linked from at least one live guide", () => {
    expect(guides.filter(({ source }) => source.includes(`](${href})`))).not.toEqual([]);
  });
});

it("live guides link only to service pages that exist", () => {
  const links = guides.flatMap(({ source }) =>
    [...source.matchAll(/\]\((\/(?:talent-solutions|ai-automation)[^)#?]*)/g)].map((m) => m[1]),
  );
  expect(links.length).toBeGreaterThan(0);
  expect(links.filter((href) => !routes.includes(href))).toEqual([]);
});

it("industries on AI & Automation link only to live pages", () => {
  const links = automationIndustries.items.flatMap((item) => (item.page ? [item.page.href] : []));
  expect(links).toEqual(expect.arrayContaining(receptionistPages.map((page) => page.meta.path)));
  expect(links.filter((href) => !routes.includes(href))).toEqual([]);
});
