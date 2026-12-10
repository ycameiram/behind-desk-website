/**
 * Prepare interim website photos (docs/design/ASSETS.md).
 *
 * Processes ONLY the 11 mapped files from a source folder (the extracted
 * photoshoot, which must live OUTSIDE this repo) into public/images/interim/:
 *   - auto-rotate from EXIF, then strip all metadata
 *   - long edge capped at 2400px (never enlarged)
 *   - JPEG quality 80, progressive
 *
 * Usage:
 *   node scripts/prepare-images.mjs "C:\path\to\extracted\BehindDesk Global"
 *
 * Keep this script: the official photoshoot will be processed the same way.
 * Never commit the source photos or the zip (the repo is public).
 */
import { existsSync } from "node:fs";
import { mkdir, readdir, stat } from "node:fs/promises";
import path from "node:path";
import process from "node:process";

import sharp from "sharp";

/** target name in public/images/interim/ -> source file name */
const MAP = {
  "home-hero.jpg": "CGQ_7198.jpg",
  "home-hero-mobile.jpg": "CGQ_7123.jpg",
  "service-employ.jpg": "CGQ_6415.jpg",
  "service-empower.jpg": "CGQ_6841.jpg",
  "service-automate.jpg": "CGQ_7100.jpg",
  "why.jpg": "CGQ_7212.jpg",
  "cta-team.jpg": "CGQ_6305.jpg",
  "insight-eor-models.jpg": "CGQ_7074.jpg",
  "insight-case-law.jpg": "CGQ_6342.jpg",
  "talent-healthcare.jpg": "CGQ_6871.jpg",
  "talent-finance.jpg": "CGQ_6767.jpg",
};

const LONG_EDGE = 2400;
const QUALITY = 80;
const SIZE_WARN_BYTES = 500 * 1024;

async function findSource(root, name) {
  // The zip nests files inside a "BehindDesk Global/" folder; search one level deep.
  const direct = path.join(root, name);
  if (existsSync(direct)) return direct;
  for (const entry of await readdir(root, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      const nested = path.join(root, entry.name, name);
      if (existsSync(nested)) return nested;
    }
  }
  return null;
}

async function main() {
  const srcRoot = process.argv[2];
  if (!srcRoot) {
    console.error('Usage: node scripts/prepare-images.mjs "<extracted photo folder>"');
    process.exit(1);
  }
  const repoRoot = path.resolve(import.meta.dirname, "..");
  if (path.resolve(srcRoot).startsWith(repoRoot)) {
    console.error("Source folder must be OUTSIDE the repo (it is public). Aborting.");
    process.exit(1);
  }
  const outDir = path.join(repoRoot, "public", "images", "interim");
  await mkdir(outDir, { recursive: true });

  let failed = 0;
  for (const [target, source] of Object.entries(MAP)) {
    const srcPath = await findSource(srcRoot, source);
    if (!srcPath) {
      console.error(`MISSING  ${source} (for ${target})`);
      failed += 1;
      continue;
    }
    const outPath = path.join(outDir, target);
    // .rotate() with no args applies the EXIF orientation; metadata is
    // stripped because .withMetadata() is never called.
    await sharp(srcPath)
      .rotate()
      .resize({ width: LONG_EDGE, height: LONG_EDGE, fit: "inside", withoutEnlargement: true })
      .jpeg({ quality: QUALITY, progressive: true, mozjpeg: true })
      .toFile(outPath);
    const { size } = await stat(outPath);
    const kb = Math.round(size / 1024);
    const flag = size > SIZE_WARN_BYTES ? "  <-- over 500 KB, review" : "";
    console.log(`${target.padEnd(24)} ${String(kb).padStart(4)} KB  (from ${source})${flag}`);
  }
  if (failed) {
    console.error(`\n${failed} source file(s) missing.`);
    process.exit(1);
  }
}

await main();
