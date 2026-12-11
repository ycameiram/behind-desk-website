"use client";

import { useSearchParams } from "next/navigation";
import { useCallback } from "react";

/** Query param that holds the journal search. */
export const SEARCH_PARAM = "q";

/** Fired on every write so the search field can follow external resets. */
export const SEARCH_EVENT = "journal-search";

/** `?q=` for a query, or nothing for an empty one (keeps URLs clean). */
export function searchHref(pathname: string, query: string): string {
  const q = query.trim() ? `?${new URLSearchParams({ [SEARCH_PARAM]: query }).toString()}` : "";
  return `${pathname}${q}`;
}

/**
 * The journal search held in the URL (`?q=`), shared by the search field
 * and the listing. Writes with the native history.replaceState, which Next
 * syncs into useSearchParams: no server round trip, no history entry, no
 * scroll. Needs a Suspense boundary above it (useSearchParams under Cache
 * Components).
 */
export function useSearchQuery(): [string, (query: string) => void] {
  const query = useSearchParams().get(SEARCH_PARAM) ?? "";

  const setQuery = useCallback((next: string) => {
    window.history.replaceState(null, "", searchHref(window.location.pathname, next));
    window.dispatchEvent(new CustomEvent<string>(SEARCH_EVENT, { detail: next }));
  }, []);

  return [query, setQuery];
}
