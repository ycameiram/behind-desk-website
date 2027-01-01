/**
 * Tells Bing and the other IndexNow search engines (not Google, which doesn't
 * take part) which pages changed, so they don't have to be found again.
 *
 * Usage:
 *   node scripts/indexnow.mjs <siteUrl> [--state=<file>] [--dry-run]
 *
 * Reads every page in the live sitemap and compares its fingerprint with the one
 * in --state. Sends only the pages that are new, changed or gone, then saves the
 * fingerprints to --state for next time. With nothing saved, every page is sent
 * once. A fingerprint covers the sitemap date, title, description and main text,
 * so a change counts even when the date readers see stays as it was.
 *
 * The key is public by design: it proves ownership by also being served from
 * public/<key>.txt. Protocol: https://www.indexnow.org/documentation
 */
import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import process from "node:process";
import { pathToFileURL } from "node:url";
import { parseArgs } from "node:util";

export const INDEXNOW_KEY = "36721d775c1c879efb26cdc0d0afc871";
const ENDPOINT = "https://api.indexnow.org/indexnow";

/** Sitemap XML as { address: date }. */
export function parseSitemap(xml) {
  const entries = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, entry]) => [
    entry.match(/<loc>([^<]+)<\/loc>/)?.[1].trim(),
    entry.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1].trim() ?? "",
  ]);
  return Object.fromEntries(entries.filter(([url]) => url));
}

/**
 * A short code for what a page says to search engines. Leaves out scripts,
 * styles and attributes, because those change with every build.
 */
export function fingerprint(html, date) {
  const main = html.match(/<main[\s>][\s\S]*<\/main>/)?.[0];
  if (!main) throw new Error("the page has no <main>");
  const text = main
    .replace(/<(script|style)[\s>][\s\S]*?<\/\1>/g, " ")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<[^>]*>/g, " ");
  const title = html.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? "";
  const description = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "";
  const parts = [date, title, description, text].map((part) => part.replace(/\s+/g, " ").trim());
  return createHash("sha256").update(JSON.stringify(parts)).digest("hex").slice(0, 16);
}

/** Every page in the sitemap as { address: fingerprint }, a few at a time. */
async function readPages(sitemap) {
  const queue = Object.entries(sitemap);
  const pages = {};
  const worker = async () => {
    for (let next = queue.shift(); next; next = queue.shift()) {
      const [url, date] = next;
      const response = await fetch(url, { redirect: "manual" });
      // Stop here: nothing is saved, so the next run looks at every page again.
      if (response.status !== 200) throw new Error(`${url}: status ${response.status}`);
      pages[url] = fingerprint(await response.text(), date);
    }
  };
  await Promise.all(Array.from({ length: 4 }, worker));
  return pages;
}

/** Addresses that are new, have a new fingerprint, or are gone. */
export function changedUrls(previous, current) {
  const changed = Object.keys(current).filter((url) => previous[url] !== current[url]);
  const removed = Object.keys(previous).filter((url) => !(url in current));
  return [...changed, ...removed];
}

async function readState(file) {
  if (!file) return {};
  try {
    return JSON.parse(await readFile(file, "utf8"));
  } catch (error) {
    if (error.code === "ENOENT") return {};
    throw error;
  }
}

/** Why nothing can be sent yet, or null. The key only counts for the host that serves it. */
async function blocker(urls) {
  const { host } = new URL(urls[0]);
  const page = await fetch(urls[0], { redirect: "manual" });
  if (page.status !== 200) {
    return `${urls[0]} answers ${page.status}, so ${host} is not the address search engines see`;
  }
  const keyFile = await fetch(`https://${host}/${INDEXNOW_KEY}.txt`, { redirect: "manual" });
  if (keyFile.status !== 200 || (await keyFile.text()).trim() !== INDEXNOW_KEY) {
    return `the key file on ${host} answers ${keyFile.status} or has the wrong text`;
  }
  return null;
}

async function main() {
  const { values: options, positionals } = parseArgs({
    allowPositionals: true,
    options: { state: { type: "string" }, "dry-run": { type: "boolean", default: false } },
  });
  const site = positionals[0]?.replace(/\/$/, "");
  if (!site)
    throw new Error("Usage: node scripts/indexnow.mjs <siteUrl> [--state=<file>] [--dry-run]");

  const response = await fetch(`${site}/sitemap.xml`);
  if (!response.ok) throw new Error(`${site}/sitemap.xml: status ${response.status}`);
  const sitemap = parseSitemap(await response.text());
  const pages = Object.keys(sitemap);
  if (pages.length === 0) throw new Error("The sitemap has no addresses");

  const reason = await blocker(pages);
  if (reason) {
    // Not an error, and the state is not saved: these pages are sent once it is fixed.
    const annotate = process.env.GITHUB_ACTIONS ? "::warning title=IndexNow::" : "";
    return console.log(`${annotate}Not sent: ${reason}.`);
  }

  const current = await readPages(sitemap);
  const urlList = changedUrls(await readState(options.state), current);
  if (urlList.length === 0) return console.log("IndexNow: nothing changed.");
  console.log(`IndexNow: ${urlList.length} changed\n  ${urlList.join("\n  ")}`);

  if (options["dry-run"]) return console.log("Dry run: not sent.");

  const result = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: new URL(pages[0]).host, key: INDEXNOW_KEY, urlList }),
  });
  // 200: accepted. 202: accepted, key still to be checked (usual the first time).
  if (result.status !== 200 && result.status !== 202) {
    throw new Error(`IndexNow answered ${result.status}: ${(await result.text()).slice(0, 300)}`);
  }
  if (options.state) await writeFile(options.state, `${JSON.stringify(current, null, 2)}\n`);
  console.log(`Sent (status ${result.status}).`);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) await main();
