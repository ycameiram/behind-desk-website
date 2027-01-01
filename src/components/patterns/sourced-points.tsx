import { RevealItem, Stagger } from "@/components/motion/reveal";

type SourcedPointsProps = {
  items: readonly { title: string; text: string; source?: { label: string; href: string } }[];
};

/** Points to check, each with a link to the page it comes from, if it quotes one. */
export function SourcedPoints({ items }: SourcedPointsProps) {
  return (
    <Stagger as="ul" className="grid gap-x-12 gap-y-9 md:grid-cols-2">
      {items.map(({ title, text, source }) => (
        <RevealItem as="li" key={title} className="border-t-2 border-gold pt-5">
          <h3 className="text-[26px] leading-[1.2] text-navy">{title}</h3>
          <p className="mt-2.5">{text}</p>
          {source && (
            <a
              href={source.href}
              className="mt-1 inline-flex min-h-11 items-center font-semibold text-navy underline underline-offset-4 hover:text-gold-text"
            >
              {source.label}
            </a>
          )}
        </RevealItem>
      ))}
    </Stagger>
  );
}
