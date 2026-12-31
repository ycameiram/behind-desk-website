import { readFileSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { automationServices } from "@/content/automation";
import { missedCallsHelp, missedCallsMeta } from "@/content/missed-calls";

describe("missed-call calculator content", () => {
  it("keeps the title and description within search limits", () => {
    expect(`${missedCallsMeta.title} | BehindDesk Global`.length).toBeLessThanOrEqual(60);
    expect(missedCallsMeta.description.length).toBeLessThanOrEqual(160);
    expect(missedCallsMeta.description.length).toBeGreaterThanOrEqual(120);
  });

  it("names only services that AI & Automation lists", () => {
    const listed = automationServices.items.map((item) => item.title);
    expect(missedCallsHelp.services.filter((title) => !listed.includes(title))).toEqual([]);
  });

  const guides = ["five-workflows-to-automate-first", "ai-assistants-human-in-the-loop"];
  it.each(guides)("is linked from the guide %s", (slug) => {
    const file = path.join(process.cwd(), "content", "insights", `${slug}.mdx`);
    expect(readFileSync(file, "utf8")).toContain(`](${missedCallsMeta.path})`);
  });
});
