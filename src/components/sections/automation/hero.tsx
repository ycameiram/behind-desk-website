import { PageHero } from "@/components/patterns/page-hero";
import { ToolMarquee } from "@/components/patterns/tool-marquee";
import { Icon } from "@/components/ui/icon";
import { automationPlatforms } from "@/config/site";
import { automationHero, liveWorkflow, motionToggle, toolMarquee } from "@/content/automation";

import { LiveWorkflow } from "./live-workflow";
import { toolLogoItems } from "./tool-logos";

/**
 * P1 + P2 — navy hero (Automation.dc.html): the shared PageHero in its navy
 * tone with the gold "autopilot", three proof chips under the CTAs, the
 * live workflow on the right and the tool marquee along the bottom edge.
 */
export function AutomationHero() {
  const { heading } = automationHero;
  return (
    <PageHero
      tone="navy"
      breadcrumb={[
        { label: automationHero.breadcrumb.home, href: "/" },
        { label: automationHero.breadcrumb.current },
      ]}
      eyebrow={automationHero.eyebrow}
      eyebrowIcon={automationHero.eyebrowIcon}
      heading={
        <>
          {heading.pre}
          <span className="text-gold">{heading.highlight}</span>
          {heading.post}
        </>
      }
      lead={automationHero.lead}
      primaryCta={automationHero.primaryCta}
      secondaryCta={automationHero.secondaryCta}
      belowCtas={
        <ul className="m-0 mt-10 grid list-none grid-cols-1 gap-2.5 p-0 sm:grid-cols-3">
          {automationHero.proofChips.map((chip) => (
            <li
              key={chip.label}
              className="flex items-center gap-3 rounded-tile border border-navy-line p-3.5 sm:flex-col sm:items-start sm:gap-2"
            >
              <Icon icon={chip.icon} size="md" weight="duotone" className="size-[22px] text-gold" />
              <span className="text-sm font-semibold">{chip.label}</span>
            </li>
          ))}
        </ul>
      }
      media={
        <LiveWorkflow
          title={liveWorkflow.title}
          subtitle={liveWorkflow.subtitle}
          headerIcon={
            <Icon icon={liveWorkflow.icon} size="sm" weight="duotone" className="size-[18px]" />
          }
          ariaLabel={liveWorkflow.ariaLabel}
          steps={liveWorkflow.steps.map((step) => ({
            kind: step.kind,
            label: step.label,
            log: step.log,
            icon: <Icon icon={step.icon} size="sm" weight="duotone" className="size-[18px]" />,
          }))}
          humanStep={liveWorkflow.humanStep}
          times={liveWorkflow.times}
          idleLog={liveWorkflow.idleLog}
          logHeading={liveWorkflow.logHeading}
          status={liveWorkflow.status}
          states={liveWorkflow.states}
          footnote={liveWorkflow.footnote}
          pauseLabel={motionToggle.pause}
          playLabel={motionToggle.play}
        />
      }
      footer={
        <ToolMarquee
          items={toolLogoItems(automationPlatforms)}
          ariaLabel={toolMarquee.ariaLabel}
          pauseLabel={motionToggle.pause}
          playLabel={motionToggle.play}
          className="border-t border-navy-border"
        />
      }
    />
  );
}
