import { StickySubNav } from "@/components/patterns/sticky-sub-nav";
import { talentSubNav } from "@/content/talent";

/** T2 — sticky on-page sub-nav (Talent.dc.html), via the shared pattern. */
export function TalentSubNav() {
  return (
    <StickySubNav
      links={talentSubNav.links}
      ariaLabel={talentSubNav.ariaLabel}
      layoutId="talent-subnav-indicator"
    />
  );
}
