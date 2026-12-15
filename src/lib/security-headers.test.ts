import { describe, expect, it } from "vitest";

import { cspValue, SECURITY_HEADERS, securityHeaderRules } from "./security-headers";

const header = (key: string) => SECURITY_HEADERS.find((h) => h.key === key)?.value;

describe("security headers", () => {
  it("sends the agreed values", () => {
    expect(header("Strict-Transport-Security")).toBe("max-age=63072000; includeSubDomains");
    expect(header("X-Content-Type-Options")).toBe("nosniff");
    expect(header("Referrer-Policy")).toBe("strict-origin-when-cross-origin");
    expect(header("Permissions-Policy")).toBe("camera=(), microphone=(), geolocation=()");
    expect(header("X-Frame-Options")).toBe("DENY");
  });

  it("enforces only the CSP directives that cannot break pages", () => {
    expect(header("Content-Security-Policy")).toBe(
      "frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'",
    );
  });

  it("reports (without blocking) the fuller policy, with no third-party script hosts but Vercel's", () => {
    const value = header("Content-Security-Policy-Report-Only")!;
    expect(value).toContain("default-src 'self'");
    expect(value).toContain("frame-ancestors 'none'");
    expect(value).not.toContain("upgrade-insecure-requests");
    const scriptSrc = /script-src ([^;]+)/.exec(value)![1]!.split(" ");
    expect(scriptSrc.filter((s) => s.startsWith("https://"))).toEqual([
      "https://va.vercel-scripts.com",
    ]);
  });

  it("applies to every path", () => {
    expect(securityHeaderRules()).toEqual([{ source: "/:path*", headers: [...SECURITY_HEADERS] }]);
  });

  it("joins directives with their sources", () => {
    expect(cspValue({ "img-src": ["'self'", "data:"], "upgrade-insecure-requests": [] })).toBe(
      "img-src 'self' data:; upgrade-insecure-requests",
    );
  });
});
