/**
 * SEO audit of a running production build: every page in the sitemap, plus
 * robots.txt and the 404 page. Exits with code 1 when anything fails.
 *
 * Usage:
 *   VERCEL_ENV=production pnpm build && pnpm start      (in one terminal)
 *   pnpm seo:audit [baseUrl]                            (default http://localhost:3000)
 *
 * On the live site, after a release (.github/workflows/live-site.yml):
 *   pnpm seo:audit https://behinddeskglobal.com --live [--release=<commit>]
 * --live also checks that the addresses in the sitemap answer without a
 * redirect. --release first waits until the site serves that commit.
 *
 * Build with VERCEL_ENV=production: other builds are noindex by design
 * (src/lib/seo/indexing.ts) and would fail the robots checks.
 *
 * Checks per page: HTTP 200, one <title> (≤60 characters) and one meta
 * description (≤160), neither shared with another page, a canonical equal
 * to the page's sitemap URL, not noindex (tag or header), exactly one <h1>, an alt
 * attribute on every <img>, valid JSON-LD with @context, the page's text and
 * every FAQPage answer in <main> before any JavaScript runs, every image file
 * present, and every internal link resolving to a 200 page.
 */
import process from "node:process";
import { setTimeout as sleep } from "node:timers/promises";
import { parseArgs } from "node:util";

import { parse } from "node-html-parser";

const { values: options, positionals } = parseArgs({
  allowPositionals: true,
  options: { live: { type: "boolean", default: false }, release: { type: "string" } },
});
/** Where pages are fetched from; --live moves it to the address the site redirects to. */
let base = (positionals[0] ?? process.env.SEO_AUDIT_BASE ?? "http://localhost:3000").replace(
  /\/$/,
  "",
);
/** src/lib/release-header.ts */
const RELEASE_HEADER = "x-release";
const RELEASE_WAIT_MS = 180_000;
const RELEASE_POLL_MS = 10_000;
const CONCURRENCY = 6;
const TITLE_MAX = 60;
const DESCRIPTION_MAX = 160;
/** Fewest words of <main> text a page must have without JavaScript. */
const MAIN_WORDS_MIN = 100;

const errors = [];
const warnings = [];
const fail = (where, message) => errors.push(`${where}: ${message}`);
const warn = (where, message) => warnings.push(`${where}: ${message}`);

/** Runs `task` on every item, a few at a time, and keeps the order of the results. */
async function eachOf(items, task) {
  const results = [];
  for (let i = 0; i < items.length; i += CONCURRENCY) {
    results.push(...(await Promise.all(items.slice(i, i + CONCURRENCY).map(task))));
  }
  return results;
}

/** One retry when the connection fails; a bad status is reported, never retried. */
async function request(url, init) {
  try {
    return await fetch(url, init);
  } catch {
    await sleep(2000);
    return fetch(url, init);
  }
}

async function get(path) {
  const response = await request(`${base}${path}`, { redirect: "follow" });
  return {
    status: response.status,
    redirected: response.redirected,
    robotsHeader: response.headers.get("x-robots-tag") ?? "",
    text: await response.text(),
  };
}

/** Waits for the released commit, so the audit never passes on the previous version. */
async function waitForRelease(commit) {
  const deadline = Date.now() + RELEASE_WAIT_MS;
  for (;;) {
    const response = await request(`${base}/`, { redirect: "follow" });
    const live = response.headers.get(RELEASE_HEADER);
    await response.text();
    if (live === commit) return;
    if (Date.now() >= deadline) {
      fail("/", `serves release ${live ?? "(unnamed)"}, not ${commit}`);
      return;
    }
    await sleep(RELEASE_POLL_MS);
  }
}

/**
 * Search engines are given the sitemap's addresses, so each should be the page
 * itself. A warning, not an error, until the founders choose the address with
 * or without www (SEO plan tasks 1 and 7); then make it `fail`.
 */
async function checkSitemapAddresses(urls) {
  const redirects = [];
  await eachOf(urls, async (url) => {
    const response = await request(url, { redirect: "manual" });
    await response.body?.cancel();
    const { status } = response;
    if (status >= 300 && status < 400) redirects.push([url, response.headers.get("location")]);
    else if (status !== 200) fail(url, `status ${status}`);
  });
  if (redirects.length > 0) {
    const [from, to] = redirects[0];
    warn(
      "/sitemap.xml",
      `${redirects.length} of ${urls.length} addresses redirect, e.g. ${from} to ${to}`,
    );
  }
}

/** Path of an absolute site URL (the sitemap uses the production origin). */
function pathOf(url) {
  const { pathname, search } = new URL(url);
  return `${pathname}${search}`;
}

async function checkRobots() {
  const { status, text } = await get("/robots.txt");
  if (status !== 200) return fail("/robots.txt", `status ${status}`);
  if (/^Disallow:\s*\/\s*$/m.test(text)) {
    fail("/robots.txt", "disallows the whole site (build with VERCEL_ENV=production)");
  }
  if (!/^Sitemap:\s*https:\/\/\S+\/sitemap\.xml\s*$/m.test(text)) {
    fail("/robots.txt", "no Sitemap line");
  }
}

async function sitemapUrls() {
  const { status, text } = await get("/sitemap.xml");
  if (status !== 200) {
    fail("/sitemap.xml", `status ${status}`);
    return [];
  }
  const urls = [...text.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
  if (urls.length === 0) fail("/sitemap.xml", "no URLs");
  return urls;
}

/**
 * Search and AI crawlers often read the HTML without running it. Content behind
 * <Suspense> arrives in a hidden block after <main>, so <main> has only a skeleton.
 */
function readableText(html) {
  const main = parse(html).querySelector("main");
  if (!main) return null;
  for (const node of main.querySelectorAll("[hidden], script, style, template")) node.remove();
  return {
    hasHeading: main.querySelector("h1") !== null,
    text: main.structuredText.replace(/\s+/g, " ").trim(),
  };
}

function checkReadableWithoutJavaScript(path, readable) {
  if (!readable) return fail(path, "no <main>");
  if (!readable.hasHeading) fail(path, "the <h1> is not in <main> without JavaScript");
  const words = readable.text.split(" ").filter(Boolean).length;
  if (words < MAIN_WORDS_MIN) {
    fail(path, `only ${words} words in <main> without JavaScript (min ${MAIN_WORDS_MIN})`);
  }
}

/** Answers offered to search engines (FAQPage) must be on the page itself too. */
function checkAnswersOnPage(path, readable, item) {
  if (item["@type"] !== "FAQPage") return;
  for (const { name, acceptedAnswer } of item.mainEntity) {
    if (!readable?.text.includes(acceptedAnswer.text.replace(/\s+/g, " ").trim()))
      fail(path, `the answer to "${name}" is missing without JavaScript`);
  }
}

/** One page's checks; returns its title, description and internal link paths. */
async function checkPage(url) {
  const path = pathOf(url) || "/";
  const { status, text, robotsHeader } = await get(path);
  if (status !== 200) {
    fail(path, `status ${status}`);
    return null;
  }
  if (/noindex/i.test(robotsHeader)) fail(path, "X-Robots-Tag header says noindex");
  const root = parse(text);
  const head = root.querySelector("head");

  const titles = head?.querySelectorAll("title") ?? [];
  const title = titles[0]?.text.trim() ?? "";
  if (titles.length !== 1) fail(path, `${titles.length} <title> elements`);
  if (!title) fail(path, "empty title");
  else if (title.length > TITLE_MAX)
    fail(path, `title is ${title.length} characters (max ${TITLE_MAX})`);

  const descriptions = head?.querySelectorAll('meta[name="description"]') ?? [];
  const description = descriptions[0]?.getAttribute("content")?.trim() ?? "";
  if (descriptions.length !== 1) fail(path, `${descriptions.length} meta descriptions`);
  if (!description) fail(path, "empty meta description");
  else if (description.length > DESCRIPTION_MAX) {
    fail(path, `description is ${description.length} characters (max ${DESCRIPTION_MAX})`);
  } else if (description.length < 120) {
    warn(path, `description is only ${description.length} characters (aim for 120-160)`);
  }

  const canonicals = head?.querySelectorAll('link[rel="canonical"]') ?? [];
  const canonical = canonicals[0]?.getAttribute("href");
  if (canonicals.length !== 1) fail(path, `${canonicals.length} canonical links`);
  else if (canonical !== url) fail(path, `canonical ${canonical} is not the sitemap URL ${url}`);

  for (const meta of head?.querySelectorAll('meta[name="robots"]') ?? []) {
    if (/noindex/i.test(meta.getAttribute("content") ?? ""))
      fail(path, "noindex page in the sitemap");
  }

  const h1s = root.querySelectorAll("h1");
  if (h1s.length !== 1) fail(path, `${h1s.length} <h1> elements`);

  const readable = readableText(text);
  checkReadableWithoutJavaScript(path, readable);

  for (const img of root.querySelectorAll("img")) {
    if (img.getAttribute("alt") === undefined) {
      fail(path, `<img src="${img.getAttribute("src")?.slice(0, 60)}"> has no alt attribute`);
    }
  }

  for (const script of root.querySelectorAll('script[type="application/ld+json"]')) {
    try {
      const data = JSON.parse(script.textContent);
      for (const item of Array.isArray(data) ? data : [data]) {
        if (item["@context"] !== "https://schema.org")
          fail(path, `JSON-LD ${item["@type"]} has no @context`);
        if (!item["@type"]) fail(path, "JSON-LD block without @type");
        checkAnswersOnPage(path, readable, item);
      }
    } catch (error) {
      fail(path, `invalid JSON-LD (${error.message})`);
    }
  }

  const origin = new URL(url).origin;
  const links = root
    .querySelectorAll("a[href]")
    .map((a) => a.getAttribute("href"))
    .filter((href) => href.startsWith("/") || href.startsWith(origin))
    .filter((href) => !href.startsWith("//"))
    .map((href) => (href.startsWith(origin) ? href.slice(origin.length) || "/" : href))
    .map((href) => href.split("#")[0] || "/");

  const images = root
    .querySelectorAll("img[src]")
    .map((img) => imageFile(img.getAttribute("src")))
    .filter((src) => src.startsWith("/") && !src.startsWith("//"));

  return { path, title, description, links, images };
}

/** The original file behind a next/image address (/_next/image?url=…). */
function imageFile(src) {
  if (!src.startsWith("/_next/image?")) return src;
  return new URL(src, base).searchParams.get("url") ?? src;
}

/** Every image on every page exists; each file is asked for once. */
async function checkImages(pages) {
  const sources = new Map();
  for (const page of pages) {
    for (const image of page.images) {
      sources.set(image, [...(sources.get(image) ?? []), page.path]);
    }
  }
  await eachOf([...sources], async ([image, paths]) => {
    const { status } = await request(`${base}${image}`, { method: "HEAD" });
    if (status !== 200) {
      fail(image, `image answers ${status}, used on ${[...new Set(paths)].join(", ")}`);
    }
  });
}

async function checkLinks(pages) {
  const sources = new Map();
  for (const page of pages) {
    for (const link of page.links) {
      if (!sources.has(link)) sources.set(link, page.path);
    }
  }
  await eachOf([...sources], async ([link, source]) => {
    const { status, redirected } = await get(link);
    if (status !== 200) fail(source, `links to ${link} (status ${status})`);
    else if (redirected) warn(source, `links to ${link}, which redirects`);
  });
  return sources.size;
}

function checkDuplicates(pages, key, label) {
  const seen = new Map();
  for (const page of pages) {
    const value = page[key];
    if (!value) continue;
    if (seen.has(value)) fail(page.path, `same ${label} as ${seen.get(value)}`);
    else seen.set(value, page.path);
  }
}

async function checkNotFound() {
  const path = `/seo-audit-missing-${Date.now()}`;
  const { status, text } = await get(path);
  if (status !== 404) fail(path, `unknown URL returns ${status}, not 404`);
  if (!/<meta name="robots" content="[^"]*noindex/.test(text))
    fail(path, "404 page is not noindex");
}

if (options.live) base = new URL((await request(base)).url).origin;
if (options.release) await waitForRelease(options.release);
await checkRobots();
const urls = await sitemapUrls();
if (options.live) await checkSitemapAddresses(urls);
const pages = (await eachOf(urls, checkPage)).filter(Boolean);
checkDuplicates(pages, "title", "title");
checkDuplicates(pages, "description", "description");
await checkImages(pages);
const linkCount = await checkLinks(pages);
await checkNotFound();

console.log(`SEO audit of ${base}: ${pages.length} pages, ${linkCount} internal link targets.`);
for (const message of warnings.sort()) console.log(`  warning  ${message}`);
for (const message of errors.sort()) console.log(`  ERROR    ${message}`);
if (errors.length > 0) {
  console.log(`${errors.length} error(s).`);
  process.exit(1);
}
console.log(warnings.length ? `Passed with ${warnings.length} warning(s).` : "Passed.");
