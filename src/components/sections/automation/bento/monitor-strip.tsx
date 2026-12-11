import type { Icon as PhosphorIcon } from "@phosphor-icons/react";

import { IconBadge } from "@/components/ui/icon-badge";
import { cn } from "@/lib/utils";

type MonitorStripProps = {
  icon: PhosphorIcon;
  title: string;
  text: string;
  statuses: readonly { label: string; scheduled: boolean }[];
};

/**
 * Full-width paper strip: navy icon tile, H3 and copy on the left, three
 * decorative status pills (gold dot healthy, navy dot scheduled) on the right.
 */
export function MonitorStrip({ icon, title, text, statuses }: MonitorStripProps) {
  return (
    <article className="flex h-full flex-wrap items-center gap-x-8 gap-y-[18px] rounded-[20px] border border-line bg-paper px-6 py-6 tile-lift md:px-7">
      <div className="flex min-w-0 flex-[1_1_360px] items-center gap-3.5">
        <IconBadge icon={icon} variant="tile-navy" />
        <div>
          <h3 className="m-0 font-sans text-[19px] leading-snug font-bold text-navy">{title}</h3>
          <p className="m-0 mt-1 text-[15px] leading-[1.55] text-body">{text}</p>
        </div>
      </div>
      <div aria-hidden="true" className="flex flex-wrap gap-2 text-[13px] font-semibold text-navy">
        {statuses.map((status) => (
          <span
            key={status.label}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-2"
          >
            <span
              className={cn("size-2 rounded-full", status.scheduled ? "bg-navy" : "bg-gold")}
            />
            {status.label}
          </span>
        ))}
      </div>
    </article>
  );
}
