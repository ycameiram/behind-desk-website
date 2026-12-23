import { describe, expect, it, vi } from "vitest";

import { onFieldRequest, requestField } from "@/lib/careers/field-request";

describe("field requests", () => {
  it("passes the field to listeners until they unsubscribe", () => {
    const target = new EventTarget();
    const onRequest = vi.fn();
    const stop = onFieldRequest(onRequest, target);
    requestField("Digital & Creative", target);
    stop();
    requestField("Education & ESL", target);
    expect(onRequest).toHaveBeenCalledTimes(1);
    expect(onRequest).toHaveBeenCalledWith("Digital & Creative");
  });
});
