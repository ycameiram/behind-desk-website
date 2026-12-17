import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type SectionIntroProps = {
  id?: string;
  heading: ReactNode;
  lead?: string;
  className?: string;
};

/** Section heading with an optional lead under it, at a readable width. */
export function SectionIntro({ id, heading, lead, className }: SectionIntroProps) {
  return (
    <div className={cn("max-w-[760px]", className)}>
      <h2 id={id} className="text-navy in-[.surface-navy]:text-white">
        {heading}
      </h2>
      {lead && <p className="mt-4.5 max-w-[620px] lead">{lead}</p>}
    </div>
  );
}
