import { describe, expect, it } from "vitest";

import {
  contactCountryOptions,
  contactTopicIds,
  contactTopics,
  getContactTopic,
} from "@/content/contact";

describe("contact topics", () => {
  it("lists every id exactly once, in id order", () => {
    expect(contactTopics.map((topic) => topic.id)).toEqual([...contactTopicIds]);
  });

  it("resolves each id to its own entry", () => {
    for (const id of contactTopicIds) expect(getContactTopic(id).id).toBe(id);
  });
});

describe("contact country options", () => {
  it("are the served countries, then the Philippines and Other", () => {
    expect(contactCountryOptions.map((option) => option.value)).toEqual([
      "AU",
      "US",
      "CA",
      "UK",
      "PH",
      "OTHER",
    ]);
  });
});
