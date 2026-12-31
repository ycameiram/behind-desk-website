import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import {
  buildPayload,
  createRateLimiter,
  deliverContact,
  isLikelySpam,
  MIN_FILL_MS,
  REQUEST_TIMEOUT_MS,
} from "@/lib/contact/deliver";
import type { ContactSubmission } from "@/lib/contact/schema";

const NOW = Date.parse("2026-12-11T08:00:00.000Z");
const WEBHOOK = "https://services.example.test/hooks/contact";

const submission: ContactSubmission = {
  topic: "eor",
  name: "Alex van der Berg",
  email: "alex@example.com",
  company: "Acme Pty Ltd",
  country: "Australia",
  field: undefined,
  residence: "Philippines",
  business: undefined,
  tools: undefined,
  goal: undefined,
  profileUrl: undefined,
  message: "We would like to employ a bookkeeper.",
  consent: true,
  website: "",
  startedAt: NOW - 60_000,
};

const pageUrl =
  "https://www.behinddeskglobal.com/contact?topic=eor&utm_source=google&utm_medium=cpc";

/** Each test uses its own IP so the shared limiter never interferes. */
let ipCounter = 0;
const nextIp = () => `203.0.113.${++ipCounter}`;

function mockFetch(impl: (...args: Parameters<typeof fetch>) => Promise<Response>) {
  const fn = vi.fn(impl);
  vi.stubGlobal("fetch", fn);
  return fn;
}

beforeEach(() => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  vi.spyOn(console, "info").mockImplementation(() => {});
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("buildPayload", () => {
  it("maps a submission to the flat GHL payload", () => {
    expect(buildPayload(submission, pageUrl, NOW)).toEqual({
      source: "website-contact",
      topic: "eor",
      topicLabel: "Employ someone",
      name: "Alex van der Berg",
      firstName: "Alex",
      lastName: "van der Berg",
      email: "alex@example.com",
      company: "Acme Pty Ltd",
      country: "Australia",
      field: "",
      businessType: "",
      tools: "",
      goal: "",
      professionalCountry: "Philippines",
      profileUrl: "",
      message: "We would like to employ a bookkeeper.",
      pageUrl,
      submittedAt: "2026-12-11T08:00:00.000Z",
      utm_source: "google",
      utm_medium: "cpc",
      utm_campaign: "",
    });
  });

  it("handles a single name, missing optionals and no page URL", () => {
    const payload = buildPayload(
      {
        ...submission,
        topic: "careers",
        name: "Alex",
        company: undefined,
        country: undefined,
        profileUrl: "https://www.linkedin.com/in/alex",
      },
      null,
      NOW,
    );
    expect(payload).toMatchObject({
      topicLabel: "Join the talent network",
      firstName: "Alex",
      lastName: "",
      company: "",
      country: "",
      profileUrl: "https://www.linkedin.com/in/alex",
      pageUrl: "",
      utm_source: "",
    });
  });
});

describe("isLikelySpam", () => {
  it("flags a filled honeypot", () => {
    expect(isLikelySpam({ website: "x", startedAt: NOW - 60_000 }, NOW)).toBe(true);
  });

  it("flags a form sent in under 3 seconds", () => {
    expect(isLikelySpam({ website: "", startedAt: NOW - (MIN_FILL_MS - 1) }, NOW)).toBe(true);
    expect(isLikelySpam({ website: "", startedAt: NOW - MIN_FILL_MS }, NOW)).toBe(false);
  });

  it("leaves malformed values to validation", () => {
    expect(isLikelySpam({}, NOW)).toBe(false);
    expect(isLikelySpam({ startedAt: "soon" }, NOW)).toBe(false);
  });
});

describe("createRateLimiter", () => {
  it("allows 5 per key per window, then blocks until the window passes", () => {
    const allow = createRateLimiter({ limit: 5, windowMs: 600_000 });
    for (let i = 0; i < 5; i++) expect(allow("a", NOW + i)).toBe(true);
    expect(allow("a", NOW + 10)).toBe(false);
    expect(allow("b", NOW + 10)).toBe(true);
    expect(allow("a", NOW + 600_000)).toBe(true);
  });
});

describe("deliverContact", () => {
  it("POSTs the payload as JSON with an 8s timeout and reports a 2xx as ok", async () => {
    vi.stubEnv("GHL_WEBHOOK_URL", WEBHOOK);
    const timeout = vi.spyOn(AbortSignal, "timeout");
    const fetchMock = mockFetch(async () => new Response("{}", { status: 200 }));

    const result = await deliverContact(submission, { ip: nextIp(), pageUrl, now: NOW });

    expect(result).toEqual({ ok: true });
    expect(timeout).toHaveBeenCalledWith(REQUEST_TIMEOUT_MS);
    const [url, init] = fetchMock.mock.calls[0]!;
    expect(url).toBe(WEBHOOK);
    expect(init?.method).toBe("POST");
    expect(init?.headers).toEqual({ "Content-Type": "application/json" });
    expect(JSON.parse(String(init?.body))).toEqual(buildPayload(submission, pageUrl, NOW));
  });

  it("reports a non-2xx as not ok, without logging the response body", async () => {
    vi.stubEnv("GHL_WEBHOOK_URL", WEBHOOK);
    mockFetch(async () => new Response("alex@example.com rejected", { status: 500 }));

    expect(await deliverContact(submission, { ip: nextIp(), pageUrl, now: NOW })).toEqual({
      ok: false,
    });
    const logged = vi.mocked(console.error).mock.calls.flat().join(" ");
    expect(logged).toContain("500");
    expect(logged).not.toContain("alex@example.com");
  });

  it("reports a timeout as not ok", async () => {
    vi.stubEnv("GHL_WEBHOOK_URL", WEBHOOK);
    mockFetch(async () => {
      throw new DOMException("The operation timed out.", "TimeoutError");
    });
    expect(await deliverContact(submission, { ip: nextIp(), pageUrl, now: NOW })).toEqual({
      ok: false,
    });
  });

  it("reports a network error as not ok", async () => {
    vi.stubEnv("GHL_WEBHOOK_URL", WEBHOOK);
    mockFetch(async () => {
      throw new TypeError("fetch failed");
    });
    expect(await deliverContact(submission, { ip: nextIp(), pageUrl, now: NOW })).toEqual({
      ok: false,
    });
  });

  it("without the webhook in development: logs with [contact:dev] and reports ok", async () => {
    vi.stubEnv("GHL_WEBHOOK_URL", "");
    vi.stubEnv("NODE_ENV", "development");
    const fetchMock = mockFetch(async () => new Response(null, { status: 200 }));

    expect(await deliverContact(submission, { ip: nextIp(), pageUrl, now: NOW })).toEqual({
      ok: true,
    });
    expect(fetchMock).not.toHaveBeenCalled();
    expect(vi.mocked(console.info).mock.calls[0]?.[0]).toMatch(/^\[contact:dev\]/);
  });

  it("without the webhook in production: reports not ok and logs no personal data", async () => {
    vi.stubEnv("GHL_WEBHOOK_URL", "");
    vi.stubEnv("NODE_ENV", "production");
    const fetchMock = mockFetch(async () => new Response(null, { status: 200 }));

    expect(await deliverContact(submission, { ip: nextIp(), pageUrl, now: NOW })).toEqual({
      ok: false,
    });
    expect(fetchMock).not.toHaveBeenCalled();
    expect(console.info).not.toHaveBeenCalled();
    const logged = JSON.stringify(vi.mocked(console.error).mock.calls);
    expect(logged).not.toContain("alex@example.com");
    expect(logged).not.toContain("Alex");
  });

  it("drops a filled honeypot with a fake ok and no delivery", async () => {
    vi.stubEnv("GHL_WEBHOOK_URL", WEBHOOK);
    const fetchMock = mockFetch(async () => new Response(null, { status: 200 }));
    const result = await deliverContact(
      { ...submission, website: "https://spam.example" },
      { ip: nextIp(), pageUrl, now: NOW },
    );
    expect(result).toEqual({ ok: true });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("drops a too-fast submission with a fake ok and no delivery", async () => {
    vi.stubEnv("GHL_WEBHOOK_URL", WEBHOOK);
    const fetchMock = mockFetch(async () => new Response(null, { status: 200 }));
    const result = await deliverContact(
      { ...submission, startedAt: NOW - 1000 },
      { ip: nextIp(), pageUrl, now: NOW },
    );
    expect(result).toEqual({ ok: true });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("rate-limits a sixth submission from one IP within 10 minutes", async () => {
    vi.stubEnv("GHL_WEBHOOK_URL", WEBHOOK);
    const fetchMock = mockFetch(async () => new Response(null, { status: 200 }));
    const ip = nextIp();
    for (let i = 0; i < 5; i++) {
      expect(await deliverContact(submission, { ip, pageUrl, now: NOW + i * 1000 })).toEqual({
        ok: true,
      });
    }
    expect(await deliverContact(submission, { ip, pageUrl, now: NOW + 6000 })).toEqual({
      ok: false,
    });
    expect(fetchMock).toHaveBeenCalledTimes(5);
    expect(
      await deliverContact(submission, { ip, pageUrl, now: NOW + 10 * 60 * 1000 + 1 }),
    ).toEqual({ ok: true });
  });
});
