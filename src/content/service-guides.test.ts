import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { homeGuides, serviceGuides } from "@/content/insights";
import { publishedSlugs } from "@/lib/insights/visibility";

const dir = path.join(process.cwd(), "content", "insights");
const files = readdirSync(dir)
  .filter((name) => name.endsWith(".mdx"))
  .map((name) => ({ name, source: readFileSync(path.join(dir, name), "utf8") }));
const published = publishedSlugs(files);

const servicePaths = {
  eor: "/employer-of-record",
  talent: "/talent-solutions",
  automation: "/ai-automation",
} as const;

describe.each(Object.entries(serviceGuides))("%s guides", (service, slugs) => {
  it("are all published", () => {
    expect(slugs.filter((slug) => !published.includes(slug))).toEqual([]);
  });

  it.each([...slugs])("%s links back to the service page", (slug) => {
    const source = files.find((file) => file.name === `${slug}.mdx`)?.source ?? "";
    const href = servicePaths[service as keyof typeof servicePaths];
    expect(source.includes(`](${href})`) || source.includes(`href="${href}"`)).toBe(true);
  });
});

it("Home shows one guide for each service", () => {
  const services = homeGuides.map((slug) => {
    const source = files.find((file) => file.name === `${slug}.mdx`)?.source ?? "";
    return source.match(/^category: "(\w+)"/m)?.[1];
  });
  expect(services).toEqual(["talent", "automation", "eor"]);
});
