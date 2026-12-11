"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

type HeaderScrollState = {
  /** True while the header is slid away (scrolling down past 120px). */
  hidden: boolean;
  setHidden: (hidden: boolean) => void;
};

const HeaderScrollContext = createContext<HeaderScrollState | null>(null);

/**
 * Shares the header's hide-on-scroll state so companions (the EOR page's
 * sticky sub-nav) can slide up in step with it. HeaderBar writes, others read.
 */
export function HeaderScrollProvider({ children }: { children: ReactNode }) {
  const [hidden, setHidden] = useState(false);
  const value = useMemo(() => ({ hidden, setHidden }), [hidden]);
  return <HeaderScrollContext.Provider value={value}>{children}</HeaderScrollContext.Provider>;
}

/** Header visibility, or a static default outside the provider. */
export function useHeaderScroll(): HeaderScrollState {
  const ctx = useContext(HeaderScrollContext);
  const fallback = useMemo<HeaderScrollState>(() => ({ hidden: false, setHidden: () => {} }), []);
  return ctx ?? fallback;
}
