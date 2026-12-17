import { ViewTransition } from "react";

/**
 * The desk: one gold line between what clients see (above) and the team
 * behind it (below). It draws in on first load; between pages the same line
 * travels to its place on the next page. Use once per page, under the hero.
 */
export function DeskLine() {
  return (
    <ViewTransition name="desk-line" share="desk-line" default="none">
      <div aria-hidden="true" className="h-2.5 desk-line-draw bg-gold" />
    </ViewTransition>
  );
}
