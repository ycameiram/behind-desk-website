import { describe, expect, it } from "vitest";

import {
  defaultFinderState,
  finderTaskIds,
  finderTasks,
  getShortlist,
  parseFinderParams,
  serializeFinderParams,
  shortlistMailto,
  toggleIn,
  yearHours,
  type FinderState,
} from "./automation-finder";

describe("task → recommendation mapping", () => {
  it.each([
    ["leads", "Instant lead capture & follow-up", ["GoHighLevel", "HubSpot", "Salesforce", "Calendly"]],
    [
      "copy",
      "System integration",
      ["GoHighLevel", "HubSpot", "Salesforce", "Xero", "QuickBooks", "Google Workspace", "Microsoft 365", "Slack"],
    ],
    [
      "reports",
      "Automated reporting",
      ["GoHighLevel", "HubSpot", "Xero", "QuickBooks", "Google Workspace", "Microsoft 365"],
    ],
    ["onboarding", "Client onboarding workflow", ["Google Workspace", "Microsoft 365", "Slack", "GoHighLevel"]],
    ["questions", "AI assistant", ["GoHighLevel", "Slack", "Microsoft 365"]],
    ["scheduling", "Smart scheduling", ["Calendly", "Google Workspace", "Microsoft 365", "GoHighLevel"]],
    ["invoices", "Payment reminders", ["Xero", "QuickBooks"]],
    ["data", "Document processing", ["Google Workspace", "Microsoft 365", "Xero", "QuickBooks"]],
  ] as const)("%s recommends %s", (id, title, tools) => {
    expect(finderTasks[id].title).toBe(title);
    expect(finderTasks[id].tools).toEqual(tools);
  });

  it("covers all eight tasks and no tool list mentions Other", () => {
    expect(finderTaskIds).toHaveLength(8);
    for (const id of finderTaskIds) expect(finderTasks[id].tools).not.toContain("Other");
  });
});

describe("getShortlist", () => {
  it("is empty with no tasks", () => {
    expect(getShortlist([], ["Slack"])).toEqual([]);
  });

  it("keeps the design's task order, not the click order", () => {
    const titles = getShortlist(["data", "leads"], []).map((item) => item.title);
    expect(titles).toEqual(["Instant lead capture & follow-up", "Document processing"]);
  });

  it("lists only the selected tools each automation connects with", () => {
    const [leads, questions] = getShortlist(["leads", "questions"], ["Slack", "Calendly", "Xero"]);
    expect(leads.tools).toEqual(["Calendly"]);
    expect(questions.tools).toEqual(["Slack"]);
  });

  it("matches the artboard's starting state", () => {
    const list = getShortlist(defaultFinderState.tasks, defaultFinderState.tools);
    expect(list.map((i) => [i.title, i.tools])).toEqual([
      ["Instant lead capture & follow-up", ["GoHighLevel"]],
      ["Automated reporting", ["GoHighLevel", "Google Workspace"]],
      ["AI assistant", ["GoHighLevel"]],
    ]);
  });

  it("gives no connections when only Other is chosen", () => {
    expect(getShortlist(["copy"], ["Other"])[0].tools).toEqual([]);
  });
});

describe("yearHours", () => {
  it("is the middle of the weekly range × 52", () => {
    expect([0, 1, 2, 3].map((i) => yearHours(i as 0 | 1 | 2 | 3))).toEqual([208, 416, 780, 1300]);
  });
});

describe("toggleIn", () => {
  it("adds and removes while keeping canonical order", () => {
    expect(toggleIn(finderTaskIds, ["data"], "leads")).toEqual(["leads", "data"]);
    expect(toggleIn(finderTaskIds, ["leads", "data"], "leads")).toEqual(["data"]);
  });
});

describe("URL state", () => {
  const parse = (qs: string) => parseFinderParams(new URLSearchParams(qs));

  it("falls back to the default without params", () => {
    expect(parse("")).toEqual(defaultFinderState);
  });

  it("reads tasks, hours and tools", () => {
    expect(parse("tasks=questions,leads&hours=3&tools=Slack,GoHighLevel")).toEqual({
      tasks: ["leads", "questions"],
      hours: 3,
      tools: ["GoHighLevel", "Slack"],
    });
  });

  it("ignores invalid values and duplicates", () => {
    expect(parse("tasks=leads,hack,leads&hours=9&tools=Slack,Nope")).toEqual({
      tasks: ["leads"],
      hours: defaultFinderState.hours,
      tools: ["Slack"],
    });
    expect(parse("hours=1.5").hours).toBe(defaultFinderState.hours);
  });

  it("honours an explicitly empty selection", () => {
    expect(parse("tasks=&tools=").tasks).toEqual([]);
    expect(parse("tasks=&tools=").tools).toEqual([]);
  });

  it.each<FinderState>([
    defaultFinderState,
    { tasks: [], hours: 0, tools: [] },
    { tasks: ["copy", "invoices"], hours: 2, tools: ["Google Workspace", "Microsoft 365", "Other"] },
  ])("round-trips %j", (state) => {
    expect(parse(serializeFinderParams(state))).toEqual(state);
  });

  it("keeps commas readable", () => {
    expect(serializeFinderParams({ tasks: ["leads", "copy"], hours: 1, tools: ["Slack"] })).toBe(
      "tasks=leads,copy&hours=1&tools=Slack",
    );
  });
});

describe("shortlistMailto", () => {
  const headings = { subject: "My automation shortlist", tasks: "Tasks", hours: "Hours", tools: "Tools" };

  it("addresses the site email with the subject and every selection", () => {
    const href = shortlistMailto("hello@example.com", defaultFinderState, headings);
    expect(href.startsWith("mailto:hello@example.com?subject=My%20automation%20shortlist&body=")).toBe(true);
    const body = decodeURIComponent(href.split("&body=")[1]);
    expect(body).toContain("- Chasing new leads by hand: Instant lead capture & follow-up");
    expect(body).toContain("- Answering the same questions: AI assistant");
    expect(body).toContain("Hours: 5–10");
    expect(body).toContain("Tools: GoHighLevel, Google Workspace");
  });
});
