import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { careersApplication } from "@/content/careers";
import { applicationSchema, type ApplicationFormValues } from "@/lib/careers/schema";

const { errors } = careersApplication;
const NOW = Date.parse("2026-12-23T10:00:00Z");

const valid: ApplicationFormValues = {
  name: "Maria Santos",
  email: "Maria@Example.com",
  phone: "+63 917 123 4567",
  position: "Virtual assistant",
  experience: "Five years as an executive assistant, using Google Workspace and HubSpot.",
  resumeUrl: "https://drive.google.com/file/d/abc/view",
  portfolioUrl: "",
  rate: "US$8 per hour",
  startDate: "2027-01-15",
  hours: "9 am to 6 pm, Philippine time",
  availability: "full-time",
  introUrl: "https://www.loom.com/share/abc",
  consent: true,
  website: "",
  startedAt: NOW - 60_000,
};

function errorsFor(input: Record<string, unknown>) {
  const result = applicationSchema.safeParse(input);
  if (result.success) return {};
  const out: Record<string, string> = {};
  for (const issue of result.error.issues) out[issue.path.join(".")] ??= issue.message;
  return out;
}

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(NOW);
});
afterEach(() => vi.useRealTimers());

describe("applicationSchema", () => {
  it("accepts a complete application, lower-casing the email and dropping an empty portfolio", () => {
    const parsed = applicationSchema.parse(valid);
    expect(parsed.email).toBe("maria@example.com");
    expect(parsed.portfolioUrl).toBeUndefined();
  });

  it("keeps a portfolio link when one is given", () => {
    const parsed = applicationSchema.parse({ ...valid, portfolioUrl: "https://maria.dev" });
    expect(parsed.portfolioUrl).toBe("https://maria.dev");
  });

  it("asks for every required item in plain language", () => {
    const out = errorsFor({ website: "", startedAt: NOW });
    expect(out).toMatchObject({
      name: errors.name,
      email: errors.email,
      phone: errors.phone,
      position: errors.position,
      experience: errors.experience,
      resumeUrl: errors.link,
      rate: errors.rate,
      startDate: errors.startDate,
      hours: errors.hours,
      availability: errors.availability,
      introUrl: errors.link,
    });
    expect(out.portfolioUrl).toBeUndefined();
  });

  it("only accepts https links", () => {
    expect(errorsFor({ ...valid, resumeUrl: "http://example.com/cv" }).resumeUrl).toBe(errors.link);
    expect(errorsFor({ ...valid, introUrl: "javascript:alert(1)" }).introUrl).toBe(errors.link);
    expect(errorsFor({ ...valid, portfolioUrl: "ftp://x.com" }).portfolioUrl).toBe(errors.link);
  });

  it("checks the phone number has 7 to 20 digits", () => {
    expect(errorsFor({ ...valid, phone: "12345" }).phone).toBe(errors.phone);
    expect(errorsFor({ ...valid, phone: "call me" }).phone).toBe(errors.phone);
    expect(errorsFor({ ...valid, phone: "(02) 8123-4567" }).phone).toBeUndefined();
  });

  it("takes a start date from today up to about two years ahead", () => {
    expect(errorsFor({ ...valid, startDate: "2026-12-23" }).startDate).toBeUndefined();
    expect(errorsFor({ ...valid, startDate: "2026-11-01" }).startDate).toBe(errors.startDate);
    expect(errorsFor({ ...valid, startDate: "2030-01-01" }).startDate).toBe(errors.startDate);
    expect(errorsFor({ ...valid, startDate: "15/01/2027" }).startDate).toBe(errors.startDate);
  });

  it("only accepts the three availability choices", () => {
    expect(errorsFor({ ...valid, availability: "weekends" }).availability).toBe(
      errors.availability,
    );
  });

  it("rejects a filled honeypot and requires consent", () => {
    const out = errorsFor({ ...valid, website: "spam", consent: false });
    expect(out.website).toBeDefined();
    expect(out.consent).toBeDefined();
  });
});
