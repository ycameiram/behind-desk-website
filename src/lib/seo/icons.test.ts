import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { siteIcons } from "./icons";

const root = process.cwd();

describe("site icons", () => {
  it("has one icon for light mode and one for dark mode", () => {
    expect(siteIcons.icon.map((icon) => icon.media)).toEqual([
      "(prefers-color-scheme: light)",
      "(prefers-color-scheme: dark)",
    ]);
  });

  it("points at PNG files of the declared size", () => {
    for (const { url, sizes } of [...siteIcons.icon, ...siteIcons.apple]) {
      const png = readFileSync(join(root, "public", url));
      // Width and height sit at bytes 16 and 20 of every PNG.
      expect(`${png.readUInt32BE(16)}x${png.readUInt32BE(20)}`).toBe(sizes);
    }
  });

  it("has no icon files in src/app, where Next.js would ignore them", () => {
    const ignored = readdirSync(join(root, "src", "app")).filter((name) =>
      /^(favicon|(apple-)?icon\d*)\./.test(name),
    );
    expect(ignored).toEqual([]);
    expect(existsSync(join(root, "public", "favicon.ico"))).toBe(true);
  });
});
