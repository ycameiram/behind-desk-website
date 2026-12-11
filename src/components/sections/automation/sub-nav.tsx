import { StickySubNav } from "@/components/patterns/sticky-sub-nav";
import { automationSubNav } from "@/content/automation";

/** Sticky on-page nav under the hero (light variant; see PROGRESS Decisions). */
export function AutomationSubNav() {
  return (
    <StickySubNav
      links={automationSubNav.links}
      ariaLabel={automationSubNav.ariaLabel}
      layoutId="automation-subnav-underline"
    />
  );
}
