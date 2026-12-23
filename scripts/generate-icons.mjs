/**
 * Generate every site icon from the vector logo.
 *
 * The icons show the logo's D-and-B mark only: the laptop and desk lines are
 * dropped because they vanish at tab size. Shapes are picked from the logo's
 * paths by their bounds, so re-run this whenever the SVG logos change, then
 * commit the results:
 *
 *   public/brand/icon-light.png   192px, navy and gold on a white tile
 *   public/brand/icon-dark.png    192px, white and gold on a navy tile
 *   public/brand/apple-icon.png   180px, square and opaque (iOS rounds it)
 *   public/favicon.ico            16, 32 and 48px, from the light tile
 *
 * Usage:
 *   node scripts/generate-icons.mjs
 */
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";

import sharp from "sharp";

const NAVY = "#0B1F3A"; // --color-navy
/** Shapes starting below this line (logo units) are the desk; left of MARK_LEFT, the laptop. */
const DESK_TOP = 2190;
const MARK_LEFT = 1400;

const root = process.cwd();
const brand = path.join(root, "public", "brand");

/** Split a path into subpaths, each with its bounding box. */
function subpaths(d) {
  return d
    .split(/(?=M)/)
    .filter(Boolean)
    .map((part) => {
      const nums = part.match(/-?\d+(\.\d+)?/g).map(Number);
      const xs = nums.filter((_, i) => i % 2 === 0);
      const ys = nums.filter((_, i) => i % 2 === 1);
      return {
        part,
        minX: Math.min(...xs),
        maxX: Math.max(...xs),
        minY: Math.min(...ys),
        maxY: Math.max(...ys),
      };
    });
}

/** The logo SVG reduced to the D-and-B mark, in a square viewBox. */
async function markSvg(file) {
  const svg = await readFile(path.join(brand, file), "utf8");
  const defs = svg.match(/<defs>.*<\/defs>/)[0];
  const paths = [...svg.matchAll(/<path ([^>]*?)d="([^"]+)"\/>/g)];
  let box = { minX: Infinity, minY: Infinity, maxX: -Infinity, maxY: -Infinity };
  // Even-odd fill: a hole is its own subpath, so drop shapes and their holes together.
  const kept = paths.map(([, attrs, d]) => {
    const parts = subpaths(d).filter((s) => s.minY < DESK_TOP && s.maxX > MARK_LEFT);
    for (const s of parts) {
      box = {
        minX: Math.min(box.minX, s.minX),
        minY: Math.min(box.minY, s.minY),
        maxX: Math.max(box.maxX, s.maxX),
        maxY: Math.max(box.maxY, s.maxY),
      };
    }
    return `<path ${attrs}d="${parts.map((s) => s.part).join("")}"/>`;
  });
  const size = Math.max(box.maxX - box.minX, box.maxY - box.minY);
  const x = box.minX - (size - (box.maxX - box.minX)) / 2;
  const y = box.minY - (size - (box.maxY - box.minY)) / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${size} ${size}">${defs}${kept.join("")}</svg>`;
}

/** The mark centred on a tile. `radius` 0 gives an opaque square. */
async function tile({ mark, size, background, radius, inset }) {
  const inner = Math.round(size * (1 - inset * 2));
  const art = await sharp(Buffer.from(mark), { density: 300 })
    .resize(inner, inner)
    .png()
    .toBuffer();
  const shape = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${radius}" fill="${background}"/></svg>`;
  const offset = Math.round((size - inner) / 2);
  const image = sharp(Buffer.from(shape)).composite([{ input: art, left: offset, top: offset }]);
  return (radius ? image : image.flatten({ background })).png({ compressionLevel: 9 }).toBuffer();
}

/** An ICO holding PNG images (supported by every current browser). */
function ico(images) {
  const header = Buffer.alloc(6 + images.length * 16);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = header.length;
  images.forEach(({ size, png }, i) => {
    const o = 6 + i * 16;
    header[o] = size === 256 ? 0 : size;
    header[o + 1] = size === 256 ? 0 : size;
    header.writeUInt16LE(1, o + 4);
    header.writeUInt16LE(32, o + 6);
    header.writeUInt32LE(png.length, o + 8);
    header.writeUInt32LE(offset, o + 12);
    offset += png.length;
  });
  return Buffer.concat([header, ...images.map((image) => image.png)]);
}

const light = await markSvg("behinddesk-logo.svg");
const dark = await markSvg("behinddesk-logo-light.svg");
const lightTile = (size) =>
  tile({ mark: light, size, background: "#FFFFFF", radius: size * 0.2, inset: 0.1 });

await writeFile(path.join(brand, "icon-light.png"), await lightTile(192));
await writeFile(
  path.join(brand, "icon-dark.png"),
  await tile({ mark: dark, size: 192, background: NAVY, radius: 192 * 0.2, inset: 0.1 }),
);
await writeFile(
  path.join(brand, "apple-icon.png"),
  await tile({ mark: light, size: 180, background: "#FFFFFF", radius: 0, inset: 0.12 }),
);
const small = await Promise.all(
  [16, 32, 48].map(async (size) => ({ size, png: await lightTile(size) })),
);
await writeFile(path.join(root, "public", "favicon.ico"), ico(small));

console.log("Wrote icon-light.png, icon-dark.png, apple-icon.png and favicon.ico");
process.exit(0);
