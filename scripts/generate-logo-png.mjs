/**
 * Generate the square PNG logo used in structured data (Organization.logo).
 *
 * Google's logo guidelines ask for a raster image (PNG/JPG, at least
 * 112x112) that looks right on a white background; SVG isn't accepted
 * there. This renders public/brand/behinddesk-logo.svg centred on a white
 * 512x512 square with even padding.
 *
 * Usage (re-run whenever the SVG logo changes, then commit the PNG):
 *   node scripts/generate-logo-png.mjs
 */
import { stat } from "node:fs/promises";
import path from "node:path";
import process from "node:process";

import sharp from "sharp";

const SIZE = 512;
const PADDING = 56;

const root = process.cwd();
const source = path.join(root, "public", "brand", "behinddesk-logo.svg");
const target = path.join(root, "public", "brand", "behinddesk-logo-512.png");

const inner = SIZE - PADDING * 2;
// The viewBox is already ~3700px wide, so the default density renders it
// large enough to downscale crisply.
const mark = await sharp(source)
  .resize(inner, inner, { fit: "contain", background: { r: 255, g: 255, b: 255, alpha: 1 } })
  .flatten({ background: "#ffffff" })
  .png()
  .toBuffer();

await sharp({
  create: { width: SIZE, height: SIZE, channels: 3, background: "#ffffff" },
})
  .composite([{ input: mark, gravity: "center" }])
  .png({ compressionLevel: 9 })
  .toFile(target);

const { size } = await stat(target);
console.log(`Wrote ${path.relative(root, target)} (${SIZE}x${SIZE}, ${size} bytes)`);
