import { readdirSync, statSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { PUBLIC_ROUTES, UNLISTED_ROUTES } from "./routes";

const APP_DIR = path.join(process.cwd(), "src", "app");

/** Routes of every static page.tsx (dynamic [segments] and (groups) handled). */
function staticPageRoutes(dir = APP_DIR, segments: string[] = []): string[] {
  const routes: string[] = [];
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) {
      if (name.startsWith("[") || name.startsWith("_") || name.startsWith("@")) continue;
      const next = name.startsWith("(") ? segments : [...segments, name];
      routes.push(...staticPageRoutes(full, next));
    } else if (name === "page.tsx") {
      routes.push(`/${segments.join("/")}`);
    }
  }
  return routes;
}

describe("PUBLIC_ROUTES", () => {
  const paths = PUBLIC_ROUTES.map((route) => route.path as string);

  it("lists every static page except the unlisted ones, and nothing else", () => {
    const pages = staticPageRoutes().filter(
      (route) => !(UNLISTED_ROUTES as readonly string[]).includes(route),
    );
    expect([...paths].sort()).toEqual(pages.sort());
  });

  it("has unique paths with no trailing slash, query or hash", () => {
    expect(new Set(paths).size).toBe(paths.length);
    for (const p of paths) {
      expect(p).toMatch(/^\/[a-z0-9-/]*$/);
      if (p !== "/") expect(p.endsWith("/")).toBe(false);
    }
  });

  it("has real calendar dates that are not in the future", () => {
    for (const { lastModified } of PUBLIC_ROUTES) {
      expect(lastModified).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      const date = new Date(`${lastModified}T00:00:00Z`);
      expect(date.toISOString().slice(0, 10)).toBe(lastModified);
      expect(date.getTime()).toBeLessThanOrEqual(Date.now());
    }
  });
});
