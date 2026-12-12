import { describe, expect, it } from "vitest";

import { isIndexableDeployment, noindexHeaders, robotsRules } from "./indexing";

describe("isIndexableDeployment", () => {
  it("is true only for the Vercel production deployment", () => {
    expect(isIndexableDeployment({ VERCEL_ENV: "production" })).toBe(true);
    expect(isIndexableDeployment({ VERCEL_ENV: "preview" })).toBe(false);
    expect(isIndexableDeployment({ VERCEL_ENV: "development" })).toBe(false);
    expect(isIndexableDeployment({})).toBe(false);
  });
});

describe("robotsRules", () => {
  it("production: allows the site and hides the styleguide", () => {
    expect(robotsRules(true)).toEqual([{ userAgent: "*", allow: "/", disallow: ["/styleguide"] }]);
  });

  it("previews: disallows everything", () => {
    expect(robotsRules(false)).toEqual([{ userAgent: "*", disallow: "/" }]);
  });
});

describe("noindexHeaders", () => {
  it("production: sends no X-Robots-Tag", () => {
    expect(noindexHeaders(true)).toEqual([]);
  });

  it("previews: noindex on every path", () => {
    const [rule] = noindexHeaders(false);
    expect(rule.source).toBe("/:path*");
    expect(rule.headers).toEqual([{ key: "X-Robots-Tag", value: "noindex, nofollow" }]);
  });
});
