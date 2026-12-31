import { describe, expect, it } from "vitest";

import { cleanPageUrl, clientIp } from "@/lib/request-context";

describe("cleanPageUrl", () => {
  it("keeps an http(s) URL without its fragment", () => {
    expect(cleanPageUrl("https://www.behinddeskglobal.com/careers?utm_source=x#apply")).toBe(
      "https://www.behinddeskglobal.com/careers?utm_source=x",
    );
  });

  it("drops anything else", () => {
    expect(cleanPageUrl("javascript:alert(1)")).toBeNull();
    expect(cleanPageUrl("not a url")).toBeNull();
    expect(cleanPageUrl(42)).toBeNull();
    expect(cleanPageUrl(`https://a.com/${"x".repeat(2048)}`)).toBeNull();
  });
});

describe("clientIp", () => {
  it("takes the first forwarded address, then x-real-ip", () => {
    expect(clientIp(new Headers({ "x-forwarded-for": "1.2.3.4, 5.6.7.8" }))).toBe("1.2.3.4");
    expect(clientIp(new Headers({ "x-real-ip": "9.9.9.9" }))).toBe("9.9.9.9");
    expect(clientIp(new Headers())).toBeNull();
  });
});
