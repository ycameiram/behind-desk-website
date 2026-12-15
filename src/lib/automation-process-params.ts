import "@/lib/zod-config";

import { z } from "zod";

/**
 * Optional deep link into the /ai-automation process explorer: ?stage=n
 * (1-based). Anything else — missing, out of range, not a whole number — is
 * ignored and the explorer opens on its default stage.
 */
export function parseStageParam(params: URLSearchParams, stageCount: number): number | null {
  const raw = params.get("stage");
  if (raw === null) return null;
  const parsed = z.coerce.number().int().min(1).max(stageCount).safeParse(raw.trim() || "x");
  return parsed.success ? parsed.data : null;
}

/** Stage list keys: Up/Down move one stage, Home/End jump to the first/last. */
export function stageKeyTarget(key: string, current: number, count: number): number | null {
  if (key === "ArrowDown") return Math.min(count - 1, current + 1);
  if (key === "ArrowUp") return Math.max(0, current - 1);
  if (key === "Home") return 0;
  if (key === "End") return count - 1;
  return null;
}
