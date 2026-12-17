import { describe, expect, it } from "vitest";

import { contactErrors, contactTopicIds, contactTopics } from "@/content/contact";
import { contactSchema, type ContactFormValues } from "@/lib/contact/schema";

const valid: ContactFormValues = {
  topic: "eor",
  name: "Alex Morgan",
  email: "alex@example.com",
  company: "",
  country: "",
  profileUrl: "",
  message: "We would like to employ a bookkeeper.",
  consent: true,
  website: "",
  startedAt: 1_700_000_000_000,
};

function errorsFor(input: Record<string, unknown>) {
  const result = contactSchema.safeParse(input);
  if (result.success) return {};
  const out: Record<string, string> = {};
  for (const issue of result.error.issues) out[issue.path.join(".")] ??= issue.message;
  return out;
}

describe("contactSchema: a valid enquiry", () => {
  it("parses, dropping empty optional fields", () => {
    const parsed = contactSchema.parse(valid);
    expect(parsed).toMatchObject({ topic: "eor", name: "Alex Morgan", consent: true });
    expect(parsed.company).toBeUndefined();
    expect(parsed.country).toBeUndefined();
    expect(parsed.profileUrl).toBeUndefined();
  });

  it("trims text and lower-cases the email", () => {
    const parsed = contactSchema.parse({
      ...valid,
      name: "  Alex Morgan ",
      email: " Alex@Example.COM ",
      message: "  We would like to employ a bookkeeper.  ",
    });
    expect(parsed.name).toBe("Alex Morgan");
    expect(parsed.email).toBe("alex@example.com");
    expect(parsed.message).toBe("We would like to employ a bookkeeper.");
  });
});

describe("contactSchema: field rules", () => {
  it("topic must be one of the five ids", () => {
    expect(errorsFor({ ...valid, topic: "auto" }).topic).toBe(contactErrors.topic);
    expect(errorsFor({ ...valid, topic: undefined }).topic).toBe(contactErrors.topic);
  });

  it("name is 2–100 characters after trimming", () => {
    expect(errorsFor({ ...valid, name: " A " }).name).toBe(contactErrors.name);
    expect(errorsFor({ ...valid, name: "A".repeat(101) }).name).toBe(contactErrors.nameTooLong);
    expect(errorsFor({ ...valid, name: "Al" }).name).toBeUndefined();
    expect(errorsFor({ ...valid, name: "A".repeat(100) }).name).toBeUndefined();
  });

  it("email must be valid and at most 254 characters", () => {
    expect(errorsFor({ ...valid, email: "" }).email).toBe(contactErrors.email);
    expect(errorsFor({ ...valid, email: "alex@" }).email).toBe(contactErrors.email);
    expect(errorsFor({ ...valid, email: "alex example.com" }).email).toBe(contactErrors.email);
    const long = `${"a".repeat(64)}@${"b".repeat(186)}.com`; // 255 characters
    expect(errorsFor({ ...valid, email: long }).email).toBe(contactErrors.emailTooLong);
  });

  it("company and country are optional free text, at most 120 characters", () => {
    for (const field of ["company", "country"] as const) {
      expect(contactSchema.parse({ ...valid, [field]: " New Zealand " })[field]).toBe(
        "New Zealand",
      );
      expect(contactSchema.parse({ ...valid, [field]: undefined })[field]).toBeUndefined();
      expect(errorsFor({ ...valid, [field]: "C".repeat(121) })[field]).toBe(contactErrors.tooLong);
    }
  });

  it("message is 10–2000 characters after trimming, with the topic's own wording", () => {
    for (const id of contactTopicIds) {
      expect(errorsFor({ ...valid, topic: id, message: "  short " }).message).toBe(
        contactTopics[id].messageError,
      );
    }
    expect(errorsFor({ ...valid, message: "M".repeat(2001) }).message).toBe(
      contactErrors.messageTooLong,
    );
    expect(errorsFor({ ...valid, message: "M".repeat(2000) }).message).toBeUndefined();
  });

  it("consent must be literally true", () => {
    expect(errorsFor({ ...valid, consent: false }).consent).toBe(contactErrors.consent);
    expect(errorsFor({ ...valid, consent: "true" }).consent).toBe(contactErrors.consent);
  });

  it("the honeypot must be empty", () => {
    expect(errorsFor({ ...valid, website: "https://spam.example" }).website).toBeDefined();
  });

  it("startedAt must be a number", () => {
    expect(errorsFor({ ...valid, startedAt: "now" }).startedAt).toBeDefined();
  });
});

describe("contactSchema: fields that belong to one topic", () => {
  const everything = {
    ...valid,
    field: "Operations",
    residence: "Philippines",
    business: "Salon or spa",
    tools: "A booking app",
    goal: "Fewer missed calls",
  };
  const kept = (topic: ContactFormValues["topic"]) => {
    const { field, residence, business, tools, goal } = contactSchema.parse({
      ...everything,
      topic,
    });
    return Object.entries({ field, residence, business, tools, goal })
      .filter(([, value]) => value)
      .map(([key]) => key);
  };

  it("keeps only what the chosen topic asked for", () => {
    expect(kept("talent")).toEqual(["field"]);
    expect(kept("eor")).toEqual(["residence"]);
    expect(kept("automation")).toEqual(["business", "tools", "goal"]);
    expect(kept("other")).toEqual([]);
  });

  it("automation needs a type of business; the others don't", () => {
    expect(errorsFor({ ...valid, topic: "automation" }).business).toBe(contactErrors.business);
    expect(errorsFor({ ...valid, topic: "talent" }).business).toBeUndefined();
  });

  it("reports every problem at once", () => {
    const errors = errorsFor({
      ...valid,
      topic: "automation",
      name: "",
      message: "",
      consent: false,
    });
    expect(Object.keys(errors).sort()).toEqual(["business", "consent", "message", "name"]);
  });
});

describe("contactSchema: careers needs a profile link", () => {
  const careers = { ...valid, topic: "careers" as const };

  it("requires a valid https URL", () => {
    expect(errorsFor({ ...careers, profileUrl: "" }).profileUrl).toBe(contactErrors.profileUrl);
    expect(errorsFor({ ...careers, profileUrl: undefined }).profileUrl).toBe(
      contactErrors.profileUrl,
    );
    expect(errorsFor({ ...careers, profileUrl: "http://linkedin.com/in/alex" }).profileUrl).toBe(
      contactErrors.profileUrl,
    );
    expect(errorsFor({ ...careers, profileUrl: "linkedin.com/in/alex" }).profileUrl).toBe(
      contactErrors.profileUrl,
    );
    expect(errorsFor({ ...careers, profileUrl: "https://" }).profileUrl).toBe(
      contactErrors.profileUrl,
    );
  });

  it("accepts an https link, keeps where they live and drops a company", () => {
    const parsed = contactSchema.parse({
      ...careers,
      profileUrl: " https://www.linkedin.com/in/alex ",
      company: "Left over",
      country: "AU",
    });
    expect(parsed.profileUrl).toBe("https://www.linkedin.com/in/alex");
    expect(parsed.company).toBeUndefined();
    expect(parsed.country).toBe("AU");
  });

  it("reports the link alongside other field errors", () => {
    const errors = errorsFor({ ...careers, name: "", profileUrl: "" });
    expect(errors.name).toBe(contactErrors.name);
    expect(errors.profileUrl).toBe(contactErrors.profileUrl);
  });

  it("drops a leftover link for every other topic", () => {
    const parsed = contactSchema.parse({ ...valid, profileUrl: "https://example.com/cv" });
    expect(parsed.profileUrl).toBeUndefined();
  });
});
