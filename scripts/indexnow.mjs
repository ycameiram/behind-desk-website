/**
 * Tells Bing and the other IndexNow search engines (not Google, which doesn't
 * take part) which pages changed, so they don't have to be found again.
 *
 * Usage:
 *   node scripts/indexnow.mjs <siteUrl> [--state=<file>] [--dry-run]
 *
 * Compares the live sitemap with the one in --state, sends only the pages that
 * are new, have a new date or are gone, then saves the sitemap to --state for
 * next time. With no saved sitemap, every page is sent once. Pages count as
 * changed when their date does: src/config/routes.ts and each article's
 * `updated`.
 *
 * The key is public by design: it proves ownership by also being served from
 * public/<key>.txt. Protocol: https://www.indexnow.org/documentation
 */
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

/** Addresses that are new, have a new date, or are gone. */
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
    return `${urls[0]} answers ${page.status}, so ${host} is not the address search engines see (SEO plan task 7)`;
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
  const current = parseSitemap(await response.text());
  const pages = Object.keys(current);
  if (pages.length === 0) throw new Error("The sitemap has no addresses");

  const urlList = changedUrls(await readState(options.state), current);
  if (urlList.length === 0) return console.log("IndexNow: nothing changed.");
  console.log(`IndexNow: ${urlList.length} changed\n  ${urlList.join("\n  ")}`);

  const reason = await blocker(pages);
  if (reason) {
    // Not an error, and the state is not saved: these pages are sent once it is fixed.
    const annotate = process.env.GITHUB_ACTIONS ? "::warning title=IndexNow::" : "";
    return console.log(`${annotate}Not sent: ${reason}.`);
  }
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
