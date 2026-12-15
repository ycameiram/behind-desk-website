/**
 * Generate the dark-mode browser tab icon from the light one.
 *
 * Recolours public/brand/icon-light.png (navy and gold on white) into
 * public/brand/icon-dark.png: navy tile, white D, gold B. The source is a
 * 192px raster, so if a vector version of the icon turns up, export both
 * files from that instead and delete this script.
 *
 * Usage (re-run whenever the light icon changes, then commit the PNG):
 *   node scripts/generate-dark-icon.mjs
 */
import path from "node:path";
import process from "node:process";

import sharp from "sharp";

const NAVY = [11, 31, 58]; // --color-navy
const WHITE = 255;
const SOURCE_NAVY_GREEN = 26; // green channel of the light icon's navy

const root = process.cwd();
const source = path.join(root, "public", "brand", "icon-light.png");
const target = path.join(root, "public", "brand", "icon-dark.png");

const { data, info } = await sharp(source)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });
const { width, height } = info;

const clamp = (value) => Math.max(0, Math.min(1, value));
/** Gold has far more red than blue; navy, white and their blends don't. */
const warmth = (pixel) => data[pixel * 4] - data[pixel * 4 + 2];

function isNearGold(pixel) {
  const x = pixel % width;
  const y = Math.floor(pixel / width);
  for (let dy = -3; dy <= 3; dy++) {
    for (let dx = -3; dx <= 3; dx++) {
      const [nx, ny] = [x + dx, y + dy];
      const inside = nx >= 0 && ny >= 0 && nx < width && ny < height;
      if (inside && warmth(ny * width + nx) > 60) return true;
    }
  }
  return false;
}

const out = Buffer.alloc(data.length);
for (let pixel = 0; pixel < width * height; pixel++) {
  const at = pixel * 4;
  // How much of this pixel is gold; its edges are blended with white.
  const gold = clamp((warmth(pixel) - 8) / 72);
  // How white the rest is: white becomes navy and navy becomes white.
  let white = clamp((data[at + 1] - SOURCE_NAVY_GREEN) / (WHITE - SOURCE_NAVY_GREEN));
  if (white > 0.5 && isNearGold(pixel)) white = 1; // no pale halo around the B
  for (let channel = 0; channel < 3; channel++) {
    const swapped = white * NAVY[channel] + (1 - white) * WHITE;
    const pureGold =
      gold > 0 ? clamp((data[at + channel] - (1 - gold) * WHITE) / gold / WHITE) * WHITE : 0;
    out[at + channel] = Math.round(gold * pureGold + (1 - gold) * swapped);
  }
  out[at + 3] = data[at + 3];
}

await sharp(out, { raw: { width, height, channels: 4 } })
  .png({ compressionLevel: 9 })
  .toFile(target);
console.log(`Wrote ${path.relative(root, target)} (${width}x${height})`);
