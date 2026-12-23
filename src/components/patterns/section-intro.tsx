import type { ReactNode } from "react";

import { RevealItem, Stagger } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

type SectionIntroProps = {
  id?: string;
  heading: ReactNode;
  lead?: string;
  className?: string;
};

/** Section heading with an optional lead under it, at a readable width; both rise in as it scrolls into view. */
export function SectionIntro({ id, heading, lead, className }: SectionIntroProps) {
  return (
    <Stagger className={cn("max-w-[760px]", className)}>
      <RevealItem>
        <h2 id={id} className="text-navy in-[.surface-navy]:text-white">
          {heading}
        </h2>
      </RevealItem>
      {lead && (
        <RevealItem as="p" className="mt-4.5 max-w-[620px] lead">
          {lead}
        </RevealItem>
      )}
    </Stagger>
  );
}
