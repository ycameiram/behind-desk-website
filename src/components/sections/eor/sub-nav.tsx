import { StickySubNav } from "@/components/patterns/sticky-sub-nav";
import { eorSubNav } from "@/content/eor";

/** E2 — sticky on-page sub-nav (EOR.dc.html), via the shared pattern. */
export function EorSubNav() {
  return (
    <StickySubNav
      links={eorSubNav.links}
      ariaLabel={eorSubNav.ariaLabel}
      layoutId="eor-subnav-indicator"
    />
  );
}
