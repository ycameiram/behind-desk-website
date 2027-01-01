import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { careersApplication } from "@/content/careers";
import { OTHER_POSITION, positionGroups } from "@/lib/careers/positions";
import { applicationSchema, type ApplicationFormValues } from "@/lib/careers/schema";
import { APPLICATION_FIELD_ORDER, APPLICATION_STEPS, stepOf } from "@/lib/careers/steps";

const { errors } = careersApplication;
const NOW = Date.parse("2026-12-23T10:00:00Z");

const valid: ApplicationFormValues = {
  name: "Maria Santos",
  email: "Maria@Example.com",
  phone: { country: "PH", number: "0917 123 4567" },
  position: { key: positionGroups[0].options[0].key, other: "" },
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
    expect(parsed.phone).toBe("+63 917 123 4567");
    expect(parsed.position).toEqual({
      field: positionGroups[0].field,
      role: positionGroups[0].options[0].role,
    });
  });

  it("takes Other with the applicant's own words", () => {
    const other = { key: OTHER_POSITION, other: "  Video editor " };
    expect(applicationSchema.parse({ ...valid, position: other }).position).toEqual({
      field: "",
      role: "Video editor",
    });
    expect(errorsFor({ ...valid, position: { key: OTHER_POSITION, other: " " } }).position).toBe(
      errors.positionOther,
    );
    expect(errorsFor({ ...valid, position: { key: "Made up / Role", other: "" } }).position).toBe(
      errors.position,
    );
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

  it("checks the phone number is valid for the chosen country", () => {
    const phone = (country: string, number: string) =>
      errorsFor({ ...valid, phone: { country, number } }).phone;
    expect(phone("PH", "12345")).toBe(errors.phone);
    expect(phone("PH", "call me")).toBe(errors.phone);
    expect(phone("ZZ", "0917 123 4567")).toBe(errors.phone);
    expect(phone("PH", "(02) 8123-4567")).toBeUndefined();
    expect(phone("AU", "0412 345 678")).toBeUndefined();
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

describe("APPLICATION_STEPS", () => {
  it("puts every field on exactly one step, in screen order", () => {
    expect(APPLICATION_FIELD_ORDER).toHaveLength(13);
    expect(new Set(APPLICATION_FIELD_ORDER).size).toBe(13);
    expect(APPLICATION_STEPS).toHaveLength(3);
    expect(stepOf("phone")).toBe(0);
    expect(stepOf("introUrl")).toBe(1);
    expect(stepOf("consent")).toBe(2);
  });
});
