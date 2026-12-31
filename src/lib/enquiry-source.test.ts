import { describe, expect, it } from "vitest";

import { siteConfig } from "@/config/site";

import { contactWay, resolveEnquiryPage } from "./enquiry-source";

const origin = "https://www.example.com";
const visit = { path: "/contact", lastPage: null, referrer: "", origin };

describe("resolveEnquiryPage", () => {
  it("names the page itself when the enquiry starts there", () => {
    expect(resolveEnquiryPage({ ...visit, path: "/ai-automation", lastPage: "/" })).toBe(
      "/ai-automation",
    );
  });

  it("names the page before the contact page", () => {
    expect(resolveEnquiryPage({ ...visit, lastPage: "/employer-of-record" })).toBe(
      "/employer-of-record",
    );
  });

  it("uses our own referrer when the contact page opened in a new tab, without its query", () => {
    const referrer = `${origin}/talent-solutions?name=someone#faq`;
    expect(resolveEnquiryPage({ ...visit, referrer })).toBe("/talent-solutions");
  });

  it.each([
    ["nothing", ""],
    ["another site", "https://search.example/results?q=private"],
    ["another step", `${origin}/privacy`],
    ["not an address", "about"],
  ])("falls back to the contact page: referrer is %s", (_case, referrer) => {
    expect(resolveEnquiryPage({ ...visit, referrer })).toBe("/contact");
  });
});

describe("contactWay", () => {
  const links = { callUrl: siteConfig.calendlyUrl, email: siteConfig.email };

  it("recognises our booking and email links", () => {
    expect(contactWay(siteConfig.calendlyUrl, links)).toBe("call");
    expect(contactWay(`mailto:${siteConfig.email}`, links)).toBe("email");
  });

  it.each(["/contact", "mailto:?subject=Shared", "https://www.linkedin.com/share"])(
    "ignores %s",
    (href) => expect(contactWay(href, links)).toBeNull(),
  );
});
