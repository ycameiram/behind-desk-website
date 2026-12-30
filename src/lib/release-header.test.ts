import { describe, expect, it } from "vitest";

import { releaseHeaders } from "./release-header";

describe("releaseHeaders", () => {
  it("names the commit on every response", () => {
    expect(releaseHeaders({ VERCEL_GIT_COMMIT_SHA: "abc123" })).toEqual([
      { source: "/:path*", headers: [{ key: "X-Release", value: "abc123" }] },
    ]);
  });

  it("adds nothing outside Vercel", () => {
    expect(releaseHeaders({})).toEqual([]);
  });
});
