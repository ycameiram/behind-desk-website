import { ViewTransition, type ReactNode } from "react";

/** Set on a <Link transitionTypes> that goes into something (list → article). */
export const NAV_FORWARD = "nav-forward";
/** Set on a <Link transitionTypes> that goes back out (article → list). */
export const NAV_BACK = "nav-back";

const classes = {
  [NAV_FORWARD]: "page-forward",
  [NAV_BACK]: "page-back",
  default: "page-fade",
} as const;

/**
 * Wraps one page's content so moving between pages is smooth: menu links
 * cross-fade, forward/back links slide a little. It must live in each
 * page.tsx, never in a layout: layouts stay mounted, so they never enter or
 * exit. The single <div> keeps the page one picture rather than one per
 * section. Timing and reduced motion live in globals.css.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter={classes} exit={classes} default="none">
      <div className="bg-white">{children}</div>
    </ViewTransition>
  );
}
