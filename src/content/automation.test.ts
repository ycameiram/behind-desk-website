import { describe, expect, it } from "vitest";

import { automationMeta } from "./automation";

describe("automation meta", () => {
  it("keeps the description within 160 characters", () => {
    expect(automationMeta.description.length).toBeLessThanOrEqual(160);
  });
});
