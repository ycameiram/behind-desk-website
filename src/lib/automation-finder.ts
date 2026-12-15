/**
 * Automation finder logic (AutoFinder.dc.html): the task → recommendation
 * mapping with compatible tools, the shortlist, the yearly-hours estimate,
 * the shareable URL state (?tasks=leads,questions&hours=1&tools=Slack) and
 * the "Email us this shortlist" mailto. Pure functions, unit-tested in
 * automation-finder.test.ts. Labels and recommendation copy are verbatim
 * from the artboard's renderVals(); icons live with the UI (content).
 */
import "@/lib/zod-config";

import { z } from "zod";

export const finderTaskIds = [
  "leads",
  "copy",
  "reports",
  "onboarding",
  "questions",
  "scheduling",
  "invoices",
  "data",
] as const;
export type FinderTaskId = (typeof finderTaskIds)[number];

export const finderTools = [
  "GoHighLevel",
  "HubSpot",
  "Salesforce",
  "Xero",
  "QuickBooks",
  "Google Workspace",
  "Microsoft 365",
  "Slack",
  "Calendly",
  "Other",
] as const;
export type FinderTool = (typeof finderTools)[number];

type FinderTask = {
  /** The chip label (what slows the team down). */
  label: string;
  /** The recommended automation. */
  title: string;
  text: string;
  /** Tools this automation connects with, in display order. */
  tools: readonly FinderTool[];
};

export const finderTasks: Record<FinderTaskId, FinderTask> = {
  leads: {
    label: "Chasing new leads by hand",
    title: "Instant lead capture & follow-up",
    text: "Every enquiry lands in your CRM with a reply drafted straight away, ready for your approval.",
    tools: ["GoHighLevel", "HubSpot", "Salesforce", "Calendly"],
  },
  copy: {
    label: "Copy-pasting between tools",
    title: "System integration",
    text: "Connect your tools so a change in one updates the others, with no retyping.",
    tools: [
      "GoHighLevel",
      "HubSpot",
      "Salesforce",
      "Xero",
      "QuickBooks",
      "Google Workspace",
      "Microsoft 365",
      "Slack",
    ],
  },
  reports: {
    label: "Building reports manually",
    title: "Automated reporting",
    text: "Dashboards and a weekly summary that refresh themselves from your live data.",
    tools: ["GoHighLevel", "HubSpot", "Xero", "QuickBooks", "Google Workspace", "Microsoft 365"],
  },
  onboarding: {
    label: "Onboarding paperwork",
    title: "Client onboarding workflow",
    text: "Forms, documents, folders and tasks set up automatically when a client signs.",
    tools: ["Google Workspace", "Microsoft 365", "Slack", "GoHighLevel"],
  },
  questions: {
    label: "Answering the same questions",
    title: "AI assistant",
    text: "Answers common questions from content you approve, and hands over to a person when unsure.",
    tools: ["GoHighLevel", "Slack", "Microsoft 365"],
  },
  scheduling: {
    label: "Back-and-forth scheduling",
    title: "Smart scheduling",
    text: "Booking links, confirmations and reminders without email ping-pong.",
    tools: ["Calendly", "Google Workspace", "Microsoft 365", "GoHighLevel"],
  },
  invoices: {
    label: "Chasing invoices",
    title: "Payment reminders",
    text: "Polite, scheduled reminders linked to your accounting system.",
    tools: ["Xero", "QuickBooks"],
  },
  data: {
    label: "Data entry from documents",
    title: "Document processing",
    text: "Details pulled from forms and PDFs into your systems, checked by a person.",
    tools: ["Google Workspace", "Microsoft 365", "Xero", "QuickBooks"],
  },
};

/** Weekly hours ranges: the label and the middle of the range. */
export const finderHours = [
  { label: "< 5", midpoint: 4 },
  { label: "5–10", midpoint: 8 },
  { label: "10–20", midpoint: 15 },
  { label: "20+", midpoint: 25 },
] as const;
export type FinderHoursIndex = 0 | 1 | 2 | 3;

export type FinderState = {
  tasks: readonly FinderTaskId[];
  hours: FinderHoursIndex;
  tools: readonly FinderTool[];
};

/** The artboard's starting selection, used when the URL carries no state. */
export const defaultFinderState: FinderState = {
  tasks: ["leads", "reports", "questions"],
  hours: 1,
  tools: ["GoHighLevel", "Google Workspace"],
};

export type ShortlistItem = {
  id: FinderTaskId;
  title: string;
  text: string;
  /** Selected tools this automation connects with (empty = none). */
  tools: readonly FinderTool[];
};

/** Recommendations for the chosen tasks, in the design's task order. */
export function getShortlist(
  tasks: readonly FinderTaskId[],
  tools: readonly FinderTool[],
): ShortlistItem[] {
  return finderTaskIds
    .filter((id) => tasks.includes(id))
    .map((id) => {
      const task = finderTasks[id];
      return {
        id,
        title: task.title,
        text: task.text,
        tools: task.tools.filter((tool) => tools.includes(tool)),
      };
    });
}

/** Hours a year at stake: the middle of the weekly range × 52 weeks. */
export function yearHours(range: FinderHoursIndex): number {
  return finderHours[range].midpoint * 52;
}

/** Toggle an id in a multi-select list, keeping the canonical order. */
export function toggleIn<T extends string>(order: readonly T[], selected: readonly T[], id: T): T[] {
  const next = selected.includes(id) ? selected.filter((x) => x !== id) : [...selected, id];
  return order.filter((x) => next.includes(x));
}

/* ------------------------------- URL state -------------------------------- */

const taskSchema = z.enum(finderTaskIds);
const toolSchema = z.enum(finderTools);
const hoursSchema = z.coerce.number().int().min(0).max(3);

/** Comma list → valid, de-duplicated values in canonical order. */
function parseList<T extends string>(
  raw: string,
  schema: z.ZodType<T>,
  order: readonly T[],
): T[] {
  const valid = new Set(
    raw
      .split(",")
      .map((value) => schema.safeParse(value.trim()))
      .filter((result) => result.success)
      .map((result) => result.data as T),
  );
  return order.filter((x) => valid.has(x));
}

/**
 * Read the finder state from query params. A missing param keeps the
 * default; a present one (even empty, e.g. `tasks=`) is honoured; invalid
 * values are ignored.
 */
export function parseFinderParams(params: URLSearchParams): FinderState {
  const tasks = params.get("tasks");
  const tools = params.get("tools");
  const hours = params.get("hours");
  const parsedHours = hours === null ? null : hoursSchema.safeParse(hours);
  return {
    tasks: tasks === null ? defaultFinderState.tasks : parseList(tasks, taskSchema, finderTaskIds),
    hours: parsedHours?.success
      ? (parsedHours.data as FinderHoursIndex)
      : defaultFinderState.hours,
    tools: tools === null ? defaultFinderState.tools : parseList(tools, toolSchema, finderTools),
  };
}

/** Query string for a finder state (all three params, so it round-trips). */
export function serializeFinderParams(state: FinderState): string {
  const params = new URLSearchParams();
  params.set("tasks", state.tasks.join(","));
  params.set("hours", String(state.hours));
  params.set("tools", state.tools.join(","));
  // Keep commas readable in the address bar.
  return params.toString().replace(/%2C/g, ",");
}

/* -------------------------------- Mailto ---------------------------------- */

type MailtoHeadings = {
  subject: string;
  tasks: string;
  hours: string;
  tools: string;
};

/** "Email us this shortlist": the selections as a plain-text email. */
export function shortlistMailto(email: string, state: FinderState, headings: MailtoHeadings) {
  const lines = [
    `${headings.tasks}`,
    ...getShortlist(state.tasks, state.tools).map(
      (item) => `- ${finderTasks[item.id].label}: ${item.title}`,
    ),
    "",
    `${headings.hours}: ${finderHours[state.hours].label}`,
    "",
    `${headings.tools}: ${state.tools.length ? state.tools.join(", ") : "-"}`,
  ];
  const query = `subject=${encodeURIComponent(headings.subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
  return `mailto:${email}?${query}`;
}
