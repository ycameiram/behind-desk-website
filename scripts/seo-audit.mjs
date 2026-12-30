/**
 * SEO audit of a running production build: every page in the sitemap, plus
 * robots.txt and the 404 page. Exits with code 1 when anything fails.
 *
 * Usage:
 *   VERCEL_ENV=production pnpm build && pnpm start      (in one terminal)
 *   pnpm seo:audit [baseUrl]                            (default http://localhost:3000)
 *
 * Build with VERCEL_ENV=production: other builds are noindex by design
 * (src/lib/seo/indexing.ts) and would fail the robots checks.
 *
 * Checks per page: HTTP 200, one <title> (≤60 characters) and one meta
 * description (≤160), neither shared with another page, a canonical equal
 * to the page's sitemap URL, not noindex, exactly one <h1>, an alt
 * attribute on every <img>, valid JSON-LD with @context, the page's text in
 * <main> before any JavaScript runs, and every internal link resolving to a
 * 200 page.
 */
import process from "node:process";

import { parse } from "node-html-parser";

const base = (process.argv[2] ?? process.env.SEO_AUDIT_BASE ?? "http://localhost:3000").replace(
  /\/$/,
  "",
);
const TITLE_MAX = 60;
const DESCRIPTION_MAX = 160;
/** Fewest words of <main> text a page must have without JavaScript. */
const MAIN_WORDS_MIN = 100;

const errors = [];
const warnings = [];
const fail = (where, message) => errors.push(`${where}: ${message}`);
const warn = (where, message) => warnings.push(`${where}: ${message}`);

async function get(path) {
  const response = await fetch(`${base}${path}`, { redirect: "follow" });
  return { status: response.status, redirected: response.redirected, text: await response.text() };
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
function checkReadableWithoutJavaScript(path, html) {
  const main = parse(html).querySelector("main");
  if (!main) return fail(path, "no <main>");
  for (const node of main.querySelectorAll("[hidden], script, style, template")) node.remove();
  if (!main.querySelector("h1")) fail(path, "the <h1> is not in <main> without JavaScript");
  const words = main.structuredText.split(/\s+/).filter(Boolean).length;
  if (words < MAIN_WORDS_MIN) {
    fail(path, `only ${words} words in <main> without JavaScript (min ${MAIN_WORDS_MIN})`);
  }
}

/** One page's checks; returns its title, description and internal link paths. */
async function checkPage(url) {
  const path = pathOf(url) || "/";
  const { status, text } = await get(path);
  if (status !== 200) {
    fail(path, `status ${status}`);
    return null;
  }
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

  checkReadableWithoutJavaScript(path, text);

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

  return { path, title, description, links };
}

async function checkLinks(pages) {
  const sources = new Map();
  for (const page of pages) {
    for (const link of page.links) {
      if (!sources.has(link)) sources.set(link, page.path);
    }
  }
  for (const [link, source] of sources) {
    const { status, redirected } = await get(link);
    if (status !== 200) fail(source, `links to ${link} (status ${status})`);
    else if (redirected) warn(source, `links to ${link}, which redirects`);
  }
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

await checkRobots();
const urls = await sitemapUrls();
const pages = [];
for (const url of urls) {
  const page = await checkPage(url);
  if (page) pages.push(page);
}
checkDuplicates(pages, "title", "title");
checkDuplicates(pages, "description", "description");
const linkCount = await checkLinks(pages);
await checkNotFound();

console.log(`SEO audit of ${base}: ${pages.length} pages, ${linkCount} internal link targets.`);
for (const message of warnings) console.log(`  warning  ${message}`);
for (const message of errors) console.log(`  ERROR    ${message}`);
if (errors.length > 0) {
  console.log(`${errors.length} error(s).`);
  process.exit(1);
}
console.log(warnings.length ? `Passed with ${warnings.length} warning(s).` : "Passed.");
