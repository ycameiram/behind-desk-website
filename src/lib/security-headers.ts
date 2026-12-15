/**
 * Security headers for every response (next.config.ts headers()).
 * Dependency-free: next.config.ts imports it at build time.
 *
 * Enforced CSP is deliberately small: it only stops framing, <base> and
 * form hijacking and plugins, which cannot break the site. The full policy
 * runs as Report-Only: browsers log what it would block (DevTools console)
 * without blocking anything. Next.js inlines scripts (the page data), so
 * script-src needs 'unsafe-inline' unless every page uses nonces, and
 * nonces force every page to render per request (no static pages), which
 * costs speed. See docs/seo-performance/REPORT.md, phase 6.
 */

type Header = { key: string; value: string };

/** CSP directives joined into a header value. */
export function cspValue(directives: Record<string, readonly string[]>): string {
  return Object.entries(directives)
    .map(([name, sources]) => [name, ...sources].join(" "))
    .join("; ");
}

/** Enforced: safe for every page today. */
export const ENFORCED_CSP = {
  "frame-ancestors": ["'none'"],
  "base-uri": ["'self'"],
  "form-action": ["'self'"],
  "object-src": ["'none'"],
} as const;

/**
 * Report-Only: the policy to enforce once the console stays clean on
 * production. Vercel Analytics and Speed Insights load from the site's own
 * /_vercel path; va.vercel-scripts.com is their debug build. When this is
 * enforced, add `upgrade-insecure-requests` (browsers ignore it in a
 * Report-Only policy, so it would only add console noise here).
 */
export const REPORT_ONLY_CSP = {
  "default-src": ["'self'"],
  "script-src": ["'self'", "'unsafe-inline'", "https://va.vercel-scripts.com"],
  "style-src": ["'self'", "'unsafe-inline'"],
  "img-src": ["'self'", "data:", "blob:"],
  "font-src": ["'self'"],
  "connect-src": ["'self'"],
  "frame-src": ["'none'"],
  ...ENFORCED_CSP,
} as const;

export const SECURITY_HEADERS: readonly Header[] = [
  // Browsers only ever use HTTPS for the domain and its subdomains, for two years.
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Content-Security-Policy", value: cspValue(ENFORCED_CSP) },
  { key: "Content-Security-Policy-Report-Only", value: cspValue(REPORT_ONLY_CSP) },
];

/** next.config.ts headers() rule: every path. */
export function securityHeaderRules() {
  return [{ source: "/:path*", headers: [...SECURITY_HEADERS] }];
}
