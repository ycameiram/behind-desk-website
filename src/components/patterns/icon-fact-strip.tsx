import type { Icon as PhosphorIcon } from "@phosphor-icons/react";

import { Container } from "@/components/layout/Container";
import { RevealItem, Stagger } from "@/components/motion/reveal";
import { IconBadge } from "@/components/ui/icon-badge";
import { cn } from "@/lib/utils";

export type IconFactStripItem = {
  icon: PhosphorIcon;
  title: string;
  text: string;
  /** Dev-only: marks a value that is still a [placeholder] in config. */
  placeholder?: boolean;
};

type IconFactStripProps = {
  ariaLabel: string;
  items: readonly IconFactStripItem[];
  /**
   * statement (Home trust bar): bold title over muted supporting text, badge
   * lifts on hover. fact (About): small tracked label over a bold value.
   */
  variant: "statement" | "fact";
};

/**
 * Paper band with four icon facts (Home trust bar / About at-a-glance):
 * 1px line-soft borders, items stagger in, grid 1 → 2 → 4 (3 when a
 * placeholder fact is dropped).
 */
export function IconFactStrip({ ariaLabel, items, variant }: IconFactStripProps) {
  return (
    <section aria-label={ariaLabel} className="border-y border-line-soft bg-paper">
      <Container>
        <Stagger
          className={cn(
            "grid grid-cols-1 gap-x-8 gap-y-6 py-[34px] min-[480px]:grid-cols-2",
            // The design's auto-fit grid fills the row, so a strip with a
            // dropped placeholder fact (three items) spans three columns.
            items.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4",
          )}
        >
          {items.map((item) => (
            <RevealItem key={item.title}>
              <div
                className={cn(
                  "flex gap-3.5",
                  variant === "statement" ? "group items-start" : "items-center",
                )}
              >
                <IconBadge
                  icon={item.icon}
                  variant="circle-light"
                  className={cn(
                    variant === "statement" &&
                      "transition-transform duration-200 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0",
                  )}
                />
                {variant === "statement" ? (
                  <div>
                    <div className="text-[15px] font-bold text-navy">{item.title}</div>
                    <div className="mt-[3px] text-sm leading-[1.5] text-muted">{item.text}</div>
                  </div>
                ) : (
                  <div>
                    <div className="text-xs font-semibold tracking-[0.12em] text-muted uppercase">
                      {item.title}
                    </div>
                    <div className="mt-0.5 text-base font-bold text-navy">
                      {item.text}
                      {item.placeholder && <PlaceholderMark />}
                    </div>
                  </div>
                )}
              </div>
            </RevealItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}

/** Dev-only marker next to a value still pending from the founders. */
export function PlaceholderMark() {
  return (
    <span className="ml-2 rounded-sm bg-gold-tint px-1.5 py-0.5 align-middle text-[11px] font-semibold tracking-wide text-gold-text normal-case">
      placeholder
    </span>
  );
}
