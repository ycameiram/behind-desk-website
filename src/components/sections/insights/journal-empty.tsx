import { NewspaperIcon } from "@phosphor-icons/react/dist/ssr";
import type { Route } from "next";
import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/reveal";
import { ArrowLabel } from "@/components/ui/arrow-label";
import { IconBadge } from "@/components/ui/icon-badge";

type JournalEmptyProps = {
  heading: string;
  text: string;
  links: readonly { label: string; href: Route }[];
};

/**
 * Calm "nothing here yet" panel: production with no published articles
 * (links to the service pages) or a topic with none (links to the others).
 */
export function JournalEmpty({ heading, text, links }: JournalEmptyProps) {
  return (
    <Container className="py-16 md:py-24">
      <Reveal className="mx-auto max-w-[720px] rounded-[20px] border border-line bg-white px-6 py-12 text-center md:px-12">
        <IconBadge icon={NewspaperIcon} variant="tile-tint-lg" className="mx-auto" />
        <h2 className="mt-5 mb-0 text-[28px] leading-[1.15] text-navy md:text-[34px]">{heading}</h2>
        <p className="mx-auto mt-3 mb-0 max-w-[560px] text-base leading-[1.6] text-body">{text}</p>
        <ul className="m-0 mt-7 flex list-none flex-wrap justify-center gap-x-6 gap-y-2 p-0">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="group/arrow inline-flex min-h-11 items-center text-[15px] font-semibold text-navy underline underline-offset-4 hover:text-gold-text"
              >
                <ArrowLabel label={link.label} />
              </Link>
            </li>
          ))}
        </ul>
      </Reveal>
    </Container>
  );
}
