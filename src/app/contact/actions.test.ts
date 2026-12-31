import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
vi.mock("next/headers", () => ({
  headers: async () => new Headers({ "x-forwarded-for": "198.51.100.7, 10.0.0.1" }),
}));

const deliverContact = vi.fn();
vi.mock("@/lib/contact/deliver", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/contact/deliver")>()),
  deliverContact: (...args: unknown[]) => deliverContact(...args),
}));

import { submitContact } from "@/app/contact/actions";
import { contactErrors } from "@/content/contact";

const values = {
  topic: "talent",
  name: "Alex Morgan",
  email: "Alex@Example.com",
  company: "",
  country: "",
  profileUrl: "",
  message: "A full-time support specialist, please.",
  consent: true,
  website: "",
  startedAt: Date.now() - 60_000,
};

beforeEach(() => deliverContact.mockReset());
afterEach(() => vi.restoreAllMocks());

describe("submitContact", () => {
  it("delivers re-validated data with the client IP and a clean page URL", async () => {
    deliverContact.mockResolvedValue({ ok: true });
    const result = await submitContact(values, {
      pageUrl: "https://www.behinddeskglobal.com/contact?utm_source=x#message",
    });
    expect(result).toEqual({ status: "success" });
    const [data, context] = deliverContact.mock.calls[0]!;
    expect(data).toMatchObject({ topic: "talent", email: "alex@example.com" });
    expect(context).toMatchObject({
      ip: "198.51.100.7",
      pageUrl: "https://www.behinddeskglobal.com/contact?utm_source=x",
    });
  });

  it("reports a failed delivery as an error, never a success", async () => {
    deliverContact.mockResolvedValue({ ok: false });
    expect(await submitContact(values)).toEqual({ status: "error" });
  });

  it("returns field errors without delivering invalid data", async () => {
    const result = await submitContact({ ...values, name: "", consent: false });
    expect(result).toEqual({
      status: "invalid",
      fieldErrors: { name: contactErrors.name, consent: contactErrors.consent },
    });
    expect(deliverContact).not.toHaveBeenCalled();
  });

  it("answers a filled honeypot with success and delivers nothing", async () => {
    expect(await submitContact({ ...values, website: "spam" })).toEqual({ status: "success" });
    expect(deliverContact).not.toHaveBeenCalled();
  });

  it("ignores page URLs that are not http(s)", async () => {
    deliverContact.mockResolvedValue({ ok: true });
    await submitContact(values, { pageUrl: "javascript:alert(1)" });
    expect(deliverContact.mock.calls[0]![1]).toMatchObject({ pageUrl: null });
  });

  it("treats non-object input as invalid", async () => {
    const result = await submitContact("nope");
    expect(result.status).toBe("invalid");
    expect(deliverContact).not.toHaveBeenCalled();
  });
});
