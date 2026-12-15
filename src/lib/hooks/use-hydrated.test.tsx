import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { useHydrated } from "./use-hydrated";

function Probe() {
  return <span>{useHydrated() ? "browser" : "server"}</span>;
}

describe("useHydrated", () => {
  it("is false in the server render", () => {
    expect(renderToString(<Probe />)).toBe("<span>server</span>");
  });
});
