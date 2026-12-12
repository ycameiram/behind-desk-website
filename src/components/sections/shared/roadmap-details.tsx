import { CheckIcon, ShieldCheckIcon, UsersThreeIcon } from "@phosphor-icons/react/dist/ssr";

import { Icon } from "@/components/ui/icon";
import type { RoadmapStep } from "@/content/roadmap";
import { cn } from "@/lib/utils";

/**
 * Who does what for one roadmap step: "What you do", "What we do" and the
 * outcome. Side by side in the desktop panel (`columns`), stacked inside
 * the mobile step.
 */
export function RoadmapStepDetails({
  step,
  columns = false,
}: {
  step: RoadmapStep;
  columns?: boolean;
}) {
  const column = columns && "min-w-0 flex-[1_1_220px] border-line-soft md:border-l md:pl-7";
  return (
    <>
      <div className={cn(column)}>
        <DetailList label="WHAT YOU DO" icon={UsersThreeIcon} items={step.you} />
      </div>
      <div className={cn(column, !columns && "mt-6")}>
        <DetailList label="WHAT WE DO" icon={ShieldCheckIcon} items={step.we} />
        <div className="mt-[22px] rounded-panel bg-paper px-[18px] py-4">
          <div className="text-xs font-semibold tracking-[0.14em] text-gold-text">OUTCOME</div>
          <div className="mt-1.5 text-[15px] leading-[1.45] font-semibold text-navy">
            {step.outcome}
          </div>
        </div>
      </div>
    </>
  );
}

function DetailList({
  label,
  icon,
  items,
}: {
  label: string;
  icon: Parameters<typeof Icon>[0]["icon"];
  items: readonly string[];
}) {
  return (
    <>
      <div className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] text-muted">
        <Icon icon={icon} size="md" weight="duotone" className="text-navy" />
        {label}
      </div>
      <ul className="m-0 mt-4 flex list-none flex-col gap-3 p-0">
        {items.map((item) => (
          <li key={item} className="flex gap-2.5 text-[15px] leading-[1.5] text-ink">
            <Icon icon={CheckIcon} size="sm" weight="bold" className="mt-0.5 flex-none text-navy" />
            {item}
          </li>
        ))}
      </ul>
    </>
  );
}
