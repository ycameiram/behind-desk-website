import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

import { config } from "zod";
import { describe, expect, it } from "vitest";

import "./zod-config";

const SRC = join(process.cwd(), "src");
const ZOD_IMPORT = /from\s+["']zod(\/[^"']*)?["']/;
const CONFIG_IMPORT = /import\s+["']@\/lib\/zod-config["']/;

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return sourceFiles(path);
    return /\.(ts|tsx)$/.test(name) && !/\.test\.tsx?$/.test(name) ? [path] : [];
  });
}

describe("zod config", () => {
  it("turns off zod's eval-based fast path, which the CSP blocks", () => {
    expect(config().jitless).toBe(true);
  });

  it("is imported by every module that uses zod", () => {
    const missing = sourceFiles(SRC)
      .map((path) => ({
        path: relative(SRC, path).replaceAll("\\", "/"),
        text: readFileSync(path, "utf8"),
      }))
      .filter(({ path }) => path !== "lib/zod-config.ts")
      .filter(({ text }) => ZOD_IMPORT.test(text) && !CONFIG_IMPORT.test(text))
      .map(({ path }) => path);
    expect(missing).toEqual([]);
  });
});
