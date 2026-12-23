import type { Icon as PhosphorIcon } from "@phosphor-icons/react";

import { RevealItem, Stagger } from "@/components/motion/reveal";
import { Container } from "@/components/layout/Container";
import { Icon } from "@/components/ui/icon";

type LegalGlanceProps = {
  heading: string;
  note: string;
  items: readonly { icon: PhosphorIcon; title: string; text: string }[];
};

/** "At a glance": four plain-English summary cards on paper, above the legal text. */
export function LegalGlance({ heading, note, items }: LegalGlanceProps) {
  return (
    <section aria-labelledby="glance" className="bg-paper pt-10 pb-14 print:hidden">
      <Container>
        <div className="flex flex-wrap items-baseline justify-between gap-x-5 gap-y-2">
          <h2
            id="glance"
            className="m-0 font-sans text-[13px] font-bold tracking-[0.14em] text-navy"
          >
            {heading}
          </h2>
          <span className="text-[13px] text-muted">{note}</span>
        </div>
        <Stagger
          as="ul"
          className="m-0 mt-[18px] grid list-none grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-3.5 p-0"
        >
          {items.map((item) => (
            <RevealItem
              as="li"
              key={item.title}
              className="flex flex-col gap-2.5 rounded-card border border-line bg-white p-[22px]"
            >
              <span className="flex size-11 items-center justify-center rounded-tile bg-gold-tint text-navy">
                <Icon icon={item.icon} size="md" weight="duotone" />
              </span>
              <span className="text-base leading-[1.35] font-bold text-navy">{item.title}</span>
              <span className="text-sm leading-[1.55] text-body">{item.text}</span>
            </RevealItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
