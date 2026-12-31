import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { deliverApplication, RESEND_ENDPOINT } from "@/lib/careers/deliver";
import { buildEmail, escapeHtml } from "@/lib/careers/email";
import { buildRecord, SHEET_HEADERS, toSheetCell, toSheetRow } from "@/lib/careers/record";
import type { ApplicationSubmission } from "@/lib/careers/schema";

const NOW = Date.parse("2026-12-23T08:00:00.000Z");
const SHEET = "https://script.google.example/macros/s/abc/exec";
const pageUrl = "https://www.behinddeskglobal.com/careers";

const submission: ApplicationSubmission = {
  name: "Maria Santos",
  email: "maria@example.com",
  phone: "+63 917 123 4567",
  position: { field: "Business Operations & Administrative", role: "Virtual assistant" },
  experience: "Five years as an executive assistant.\nGoogle Workspace and HubSpot.",
  resumeUrl: "https://drive.google.com/file/d/abc/view",
  portfolioUrl: undefined,
  rate: "US$8 per hour",
  startDate: "2027-01-15",
  hours: "9 am to 6 pm, Philippine time",
  availability: "full-time",
  introUrl: "https://www.loom.com/share/abc",
  consent: true,
  website: "",
  startedAt: NOW - 60_000,
};

let ipCounter = 0;
const nextIp = () => `198.51.100.${++ipCounter}`;
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

function mockFetch(impl: (url: string, init?: RequestInit) => Promise<Response>) {
  const fn = vi.fn((input: RequestInfo | URL, init?: RequestInit) => impl(String(input), init));
  vi.stubGlobal("fetch", fn);
  return fn;
}

function setAll() {
  vi.stubEnv("CAREERS_SHEET_WEBHOOK_URL", SHEET);
  vi.stubEnv("CAREERS_SHEET_SECRET", "sheet-secret");
  vi.stubEnv("RESEND_API_KEY", "re_test");
  vi.stubEnv("CAREERS_EMAIL_FROM", "BehindDesk Careers <careers@behinddeskglobal.com>");
}

function clearAll() {
  for (const key of [
    "CAREERS_SHEET_WEBHOOK_URL",
    "CAREERS_SHEET_SECRET",
    "RESEND_API_KEY",
    "CAREERS_EMAIL_FROM",
  ])
    vi.stubEnv(key, "");
}

const deliver = (s: ApplicationSubmission = submission) =>
  deliverApplication(s, { ip: nextIp(), pageUrl, now: NOW });

beforeEach(() => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  vi.spyOn(console, "info").mockImplementation(() => {});
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("record and sheet row", () => {
  it("has a value for every sheet column", () => {
    const record = buildRecord(submission, pageUrl, NOW);
    expect(Object.keys(record)).toEqual([...SHEET_HEADERS]);
    expect(record["Submitted at"]).toBe("2026-12-23T08:00:00.000Z");
    expect(record.Availability).toBe("Full-time");
    expect(record.Portfolio).toBe("");
    expect(record.Position).toBe("Virtual assistant");
    expect(record.Field).toBe("Business Operations & Administrative");
  });

  it("keeps formulas out of the sheet", () => {
    expect(toSheetCell('=HYPERLINK("x")')).toBe('\'=HYPERLINK("x")');
    expect(toSheetCell("+63 917")).toBe("'+63 917");
    expect(toSheetCell("-5")).toBe("'-5");
    expect(toSheetCell("@me")).toBe("'@me");
    expect(toSheetCell("US$8")).toBe("US$8");
    expect(toSheetRow(buildRecord(submission, pageUrl, NOW)).Phone).toBe("'+63 917 123 4567");
  });
});

describe("email", () => {
  it("escapes every value and makes the links clickable", () => {
    const record = buildRecord({ ...submission, name: "<b>Maria</b>" }, pageUrl, NOW);
    const email = buildEmail(record, true);
    expect(email.html).not.toContain("<b>Maria</b>");
    expect(email.html).toContain("&lt;b&gt;Maria&lt;/b&gt;");
    expect(email.html).toContain(`<a href="${submission.introUrl}">`);
    expect(email.html).toContain("assistant.<br>Google");
    expect(email.text).toContain("Portfolio: -");
    expect(email.text).toContain("also added to the Applications sheet");
  });

  it("keeps the subject on one line", () => {
    const record = buildRecord(
      { ...submission, position: { field: "", role: "VA\r\nBcc: x@y.z" } },
      pageUrl,
      NOW,
    );
    expect(buildEmail(record, false).subject).toBe("New application: VA Bcc: x@y.z (Maria Santos)");
    expect(buildEmail(record, false).text).toContain("could NOT be added");
  });

  it("escapes quotes and ampersands", () => {
    expect(escapeHtml(`a&b "c" 'd'`)).toBe("a&amp;b &quot;c&quot; &#39;d&#39;");
  });
});

describe("deliverApplication", () => {
  it("adds the row, then emails hello@ with a reply-to of the applicant", async () => {
    setAll();
    const fetchMock = mockFetch(async (url) =>
      url === SHEET ? json({ ok: true }) : json({ id: "1" }),
    );

    await expect(deliver()).resolves.toEqual({ ok: true });
    expect(fetchMock).toHaveBeenCalledTimes(2);

    const [sheetUrl, sheetInit] = fetchMock.mock.calls[0];
    expect(String(sheetUrl)).toBe(SHEET);
    const sheetBody = JSON.parse(String(sheetInit?.body));
    expect(sheetBody.secret).toBe("sheet-secret");
    expect(sheetBody.row["Full name"]).toBe("Maria Santos");

    const [emailUrl, emailInit] = fetchMock.mock.calls[1];
    expect(String(emailUrl)).toBe(RESEND_ENDPOINT);
    expect(new Headers(emailInit?.headers).get("Authorization")).toBe("Bearer re_test");
    const emailBody = JSON.parse(String(emailInit?.body));
    expect(emailBody).toMatchObject({
      to: ["hello@behinddeskglobal.com"],
      reply_to: "maria@example.com",
    });
    expect(emailBody.text).toContain("also added");
  });

  it("still succeeds, and says so in the email, when only the sheet fails", async () => {
    setAll();
    const fetchMock = mockFetch(async (url) =>
      url === SHEET ? json({ ok: false }) : json({ id: "1" }),
    );
    await expect(deliver()).resolves.toEqual({ ok: true });
    expect(JSON.parse(String(fetchMock.mock.calls[1][1]?.body)).text).toContain("could NOT");
  });

  it("succeeds when only the email fails, because the sheet has it", async () => {
    setAll();
    mockFetch(async (url) => (url === SHEET ? json({ ok: true }) : json({}, 500)));
    await expect(deliver()).resolves.toEqual({ ok: true });
  });

  it("fails when neither destination confirms", async () => {
    setAll();
    mockFetch(async (url) => (url === SHEET ? json({}, 500) : json({}, 422)));
    await expect(deliver()).resolves.toEqual({ ok: false });
  });

  it("fails on network errors without logging personal data", async () => {
    setAll();
    mockFetch(async () => {
      throw new TypeError("fetch failed");
    });
    await expect(deliver()).resolves.toEqual({ ok: false });
    const logged = vi.mocked(console.error).mock.calls.flat().join(" ");
    expect(logged).not.toContain("Maria");
    expect(logged).not.toContain("maria@example.com");
  });

  it("uses only the destination that is set up", async () => {
    clearAll();
    vi.stubEnv("RESEND_API_KEY", "re_test");
    vi.stubEnv("CAREERS_EMAIL_FROM", "careers@behinddeskglobal.com");
    const fetchMock = mockFetch(async () => json({ id: "1" }));
    await expect(deliver()).resolves.toEqual({ ok: true });
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(String(fetchMock.mock.calls[0][0])).toBe(RESEND_ENDPOINT);
  });

  it("fails in production when nothing is set up", async () => {
    clearAll();
    vi.stubEnv("NODE_ENV", "production");
    const fetchMock = mockFetch(async () => json({ ok: true }));
    await expect(deliver()).resolves.toEqual({ ok: false });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("pretends to succeed in development when nothing is set up", async () => {
    clearAll();
    vi.stubEnv("NODE_ENV", "development");
    await expect(deliver()).resolves.toEqual({ ok: true });
  });

  it("drops spam quietly without sending anything", async () => {
    setAll();
    const fetchMock = mockFetch(async () => json({ ok: true }));
    await expect(deliver({ ...submission, startedAt: NOW - 500 })).resolves.toEqual({ ok: true });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("limits each IP to 5 applications in 10 minutes", async () => {
    setAll();
    mockFetch(async (url) => (url === SHEET ? json({ ok: true }) : json({ id: "1" })));
    const ip = "192.0.2.77";
    for (let i = 0; i < 5; i++)
      await expect(deliverApplication(submission, { ip, pageUrl, now: NOW + i })).resolves.toEqual({
        ok: true,
      });
    await expect(deliverApplication(submission, { ip, pageUrl, now: NOW + 6 })).resolves.toEqual({
      ok: false,
    });
  });
});
