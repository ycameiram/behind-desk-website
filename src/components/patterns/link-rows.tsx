import Link from "next/link";

import { RevealItem, Stagger } from "@/components/motion/reveal";
import { ArrowLabel } from "@/components/ui/arrow-label";
import { cn } from "@/lib/utils";

type LinkRowsProps = {
  items: readonly { title: string; text: string; href: string }[];
  /** How many sit side by side from md. */
  columns?: 2 | 3;
};

/** Pages to read next: each a ruled row with its name and one line about it. */
export function LinkRows({ items, columns = 2 }: LinkRowsProps) {
  return (
    <Stagger
      as="ul"
      className={cn("grid", columns === 3 ? "gap-x-10 md:grid-cols-3" : "gap-x-12 md:grid-cols-2")}
    >
      {items.map(({ title, text, href }) => (
        <RevealItem as="li" key={href} className="border-t border-line-warm">
          <Link href={href} className="group/arrow block py-5.5 no-underline">
            <span className="block text-[19px] leading-[1.3] font-semibold text-navy underline-offset-4 group-hover/arrow:underline">
              <ArrowLabel label={`${title} →`} />
            </span>
            <span className="mt-1 block text-body">{text}</span>
          </Link>
        </RevealItem>
      ))}
    </Stagger>
  );
}
