import type { Icon as PhosphorIcon } from "@phosphor-icons/react";

import { Reveal, RevealItem, Stagger } from "@/components/motion/reveal";

type FeatureListProps = {
  /** The heading's id, for the section's aria-labelledby. */
  id: string;
  heading: string;
  text: string;
  items: readonly { icon: PhosphorIcon; title: string; text: string }[];
};

/** Heading and a short line on the left, icon rows in two columns beside it. */
export function FeatureList({ id, heading, text, items }: FeatureListProps) {
  return (
    <>
      <Reveal className="lg:w-[340px] lg:flex-none">
        <h2 id={id} className="text-navy">
          {heading}
        </h2>
        <p className="mt-5">{text}</p>
      </Reveal>
      <Stagger as="ul" className="grid flex-1 content-start gap-x-12 sm:grid-cols-2">
        {items.map(({ icon: ItemIcon, title, text: itemText }) => (
          <RevealItem as="li" key={title} className="flex gap-4.5 border-t border-line-warm py-5.5">
            <ItemIcon
              aria-hidden="true"
              size={34}
              weight="duotone"
              className="flex-none text-navy"
            />
            <div>
              <h3 className="font-sans text-[19px] leading-[1.3] font-semibold tracking-normal text-navy">
                {title}
              </h3>
              <p className="mt-1">{itemText}</p>
            </div>
          </RevealItem>
        ))}
      </Stagger>
    </>
  );
}
