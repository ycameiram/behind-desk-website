/**
 * Whether search engines may index this deployment. Only the production
 * deployment is indexable: Vercel preview and development builds, and any
 * build without VERCEL_ENV (local `next build`), send
 * `Disallow: /` in robots.txt and an `X-Robots-Tag: noindex` header.
 *
 * Dependency-free (no `@/` imports): next.config.ts imports it at build time.
 * Local measuring (Lighthouse, pnpm seo:audit) builds with
 * VERCEL_ENV=production so the production behaviour is what gets measured.
 */

type Env = Readonly<Record<string, string | undefined>>;

export function isIndexableDeployment(env: Env = process.env): boolean {
  return env.VERCEL_ENV === "production";
}

type RobotsRule = { userAgent: string; allow?: string; disallow: string | string[] };

/** robots.txt rules (src/app/robots.ts). */
export function robotsRules(indexable: boolean): RobotsRule[] {
  return indexable
    ? [{ userAgent: "*", allow: "/", disallow: ["/styleguide"] }]
    : [{ userAgent: "*", disallow: "/" }];
}

type HeaderRule = { source: string; headers: { key: string; value: string }[] };

/** next.config.ts headers(): noindex every response outside production. */
export function noindexHeaders(indexable: boolean): HeaderRule[] {
  return indexable
    ? []
    : [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
}
