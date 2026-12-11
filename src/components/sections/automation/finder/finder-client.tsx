"use client";

import { useInView, useReducedMotion } from "motion/react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useRef, useState } from "react";

import { siteConfig } from "@/config/site";
import { automationFinder } from "@/content/automation";
import {
  finderTaskIds,
  finderTools,
  getShortlist,
  parseFinderParams,
  serializeFinderParams,
  shortlistMailto,
  toggleIn,
  yearHours,
  type FinderState,
} from "@/lib/automation-finder";

import { FinderForm } from "./finder-form";
import { FinderResults } from "./finder-results";
import { ShortlistPill } from "./shortlist-pill";

/**
 * P5 — Automation finder (AutoFinder.dc.html). State lives in the URL
 * (?tasks=…&hours=…&tools=…, parsed with zod, invalid values ignored) and is
 * written back with router.replace (no scroll) only after the visitor
 * changes something, so a plain visit keeps a clean address.
 */
export function FinderClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const [state, setState] = useState<FinderState>(() =>
    parseFinderParams(new URLSearchParams(searchParams)),
  );
  const resultsRef = useRef<HTMLDivElement>(null);
  const resultsInView = useInView(resultsRef, { amount: 0.25 });

  const update = (next: FinderState) => {
    setState(next);
    router.replace(`${pathname}?${serializeFinderParams(next)}`, { scroll: false });
  };

  const items = getShortlist(state.tasks, state.tools);

  const showResults = () => {
    const el = resultsRef.current;
    if (!el) return;
    el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    el.focus({ preventScroll: true });
  };

  return (
    <>
      <div className="mt-11 flex flex-wrap items-stretch gap-5">
        <FinderForm
          state={state}
          onToggleTask={(id) =>
            update({ ...state, tasks: toggleIn(finderTaskIds, state.tasks, id) })
          }
          onHours={(hours) => update({ ...state, hours })}
          onToggleTool={(tool) =>
            update({ ...state, tools: toggleIn(finderTools, state.tools, tool) })
          }
        />
        <FinderResults
          ref={resultsRef}
          items={items}
          yearHours={yearHours(state.hours)}
          mailto={shortlistMailto(siteConfig.email, state, automationFinder.mailto)}
        />
      </div>
      <ShortlistPill
        label={automationFinder.results.mobilePill}
        count={items.length}
        visible={!resultsInView}
        onClick={showResults}
      />
    </>
  );
}
