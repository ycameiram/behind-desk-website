import { describe, expect, it, vi } from "vitest";

import { onBusinessRequest, requestBusiness } from "@/lib/consult-prefill";

describe("consult prefill", () => {
  it("delivers each requested business until unsubscribed", () => {
    const target = new EventTarget();
    const heard = vi.fn();
    const stop = onBusinessRequest(heard, target);
    requestBusiness("Salon or spa", target);
    stop();
    requestBusiness("Real estate", target);
    expect(heard).toHaveBeenCalledTimes(1);
    expect(heard).toHaveBeenCalledWith("Salon or spa");
  });

  it("ignores events without a text detail", () => {
    const target = new EventTarget();
    const heard = vi.fn();
    onBusinessRequest(heard, target);
    target.dispatchEvent(new CustomEvent("behinddesk:consult-business", { detail: 42 }));
    expect(heard).not.toHaveBeenCalled();
  });
});
