import { CheckIcon } from "@phosphor-icons/react/dist/ssr";

import { Icon } from "@/components/ui/icon";
import { IconBadge } from "@/components/ui/icon-badge";
import { automationProcessSection as copy } from "@/content/automation";
import { automationPhases, phaseIndex, type AutomationStage } from "@/content/automation-process";
import { cn } from "@/lib/utils";

import { DeliverableCard } from "./deliverable-card";

type StageDetailProps = {
  stage: AutomationStage;
  number: number;
  total: number;
};

/**
 * Body of the detail card for one stage: STAGE n OF 7 · PHASE, the "Your
 * time" meter, icon + H3 + description, WHAT HAPPENS checklist, YOU GET
 * document card and the optional gold-tint note.
 */
export function StageDetail({ stage, number, total }: StageDetailProps) {
  const phase = automationPhases[phaseIndex(stage.phase)];
  const { level, label } = stage.involvement;
  return (
    <div className="flex flex-col gap-[22px]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs font-semibold tracking-[0.14em] text-gold-text">
          {copy.stageOf(number, total, phase.label)}
        </span>
        <span className="inline-flex items-center gap-2.5 text-[13px] text-muted">
          {copy.yourTime}
          <span aria-hidden="true" className="inline-flex gap-[3px]">
            {[1, 2, 3].map((n) => (
              <span
                key={n}
                className={cn(
                  "h-1.5 w-[18px] rounded-[3px]",
                  n <= level ? "bg-gold" : "bg-line-soft",
                )}
              />
            ))}
          </span>
          <strong className="text-navy">{label}</strong>
          <span className="sr-only">({level} of 3)</span>
        </span>
      </div>
      <div className="flex items-start gap-[18px]">
        <IconBadge
          icon={stage.icon}
          variant="tile-navy"
          className="size-14 rounded-card-sm max-sm:hidden"
        />
        <div>
          <h3 className="m-0 text-[28px] leading-[1.12] text-navy md:text-[34px]">{stage.title}</h3>
          <p className="m-0 mt-2.5 text-base leading-[1.6] text-body md:text-[17px]">
            {stage.description}
          </p>
        </div>
      </div>
      <div className="flex flex-wrap gap-5">
        <div className="min-w-0 flex-[1_1_240px]">
          <h4 className="m-0 font-sans text-xs font-semibold tracking-[0.14em] text-muted">
            {copy.whatHappens}
          </h4>
          <ul className="m-0 mt-3.5 flex list-none flex-col gap-3 p-0">
            {stage.whatHappens.map((item) => (
              <li key={item} className="flex gap-2.5 text-[15px] leading-normal text-ink">
                <Icon
                  icon={CheckIcon}
                  size="sm"
                  weight="bold"
                  className="mt-0.5 size-[18px] text-gold-text"
                />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="min-w-0 flex-[1_1_240px]">
          <h4 className="m-0 font-sans text-xs font-semibold tracking-[0.14em] text-muted">
            {copy.youGet}
          </h4>
          <DeliverableCard {...stage.deliverable} />
        </div>
      </div>
      {stage.note && (
        <p className="m-0 flex items-start gap-2.5 rounded-panel bg-gold-tint px-3.5 py-3 text-sm leading-normal text-body">
          <Icon
            icon={copy.noteIcon}
            size="md"
            weight="duotone"
            className="mt-px size-[18px] text-navy"
          />
          {stage.note}
        </p>
      )}
    </div>
  );
}
