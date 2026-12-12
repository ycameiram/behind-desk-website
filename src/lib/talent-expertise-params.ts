/**
 * Talent expertise filter ⇄ URL (?function=tech|admin|growth), so filtered
 * views can be shared. Anything invalid falls back to "all" (no param).
 */
import "@/lib/zod-config";

import { z } from "zod";

import type { ExpertiseFilterId } from "@/content/shared/expertise";

const filterSchema = z.enum(["tech", "admin", "growth"]);

/** Read the filter from query params; missing or invalid → "all". */
export function parseExpertiseFilter(params: URLSearchParams): ExpertiseFilterId {
  const parsed = filterSchema.safeParse(params.get("function"));
  return parsed.success ? parsed.data : "all";
}

/** Query string for a filter; "all" (the default) serialises to nothing. */
export function serializeExpertiseFilter(filter: ExpertiseFilterId): string {
  return filter === "all" ? "" : new URLSearchParams({ function: filter }).toString();
}

/** The functions visible under a filter, in content order. */
export function filterExpertise<T extends { group: string }>(
  functions: readonly T[],
  filter: ExpertiseFilterId,
): readonly T[] {
  return filter === "all" ? functions : functions.filter((fn) => fn.group === filter);
}
