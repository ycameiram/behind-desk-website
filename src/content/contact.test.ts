import { describe, expect, it } from "vitest";

import { clientTopicIds, contactTopicIds, contactTopics } from "@/content/contact";

describe("contact topics", () => {
  it("gives every id its own entry", () => {
    for (const id of contactTopicIds) expect(contactTopics[id].id).toBe(id);
  });

  it("offers clients every topic except careers, which has its own page", () => {
    expect([...clientTopicIds, "careers"].sort()).toEqual([...contactTopicIds].sort());
  });
});
