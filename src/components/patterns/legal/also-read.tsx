import type { Route } from "next";
import Link from "next/link";

import { RevealItem, Stagger } from "@/components/motion/reveal";

type AlsoReadProps = { heading: string; links: readonly { label: string; href: Route }[] };

/** "Also read": lift cards to the other legal pages and Contact. */
export function AlsoRead({ heading, links }: AlsoReadProps) {
  return (
    <nav aria-label={heading} className="border-t border-line-soft pt-8 print:hidden">
      <p className="m-0 text-xs font-semibold tracking-[0.14em] text-muted">{heading}</p>
      <Stagger as="ul" className="m-0 mt-4 flex list-none flex-wrap gap-3.5 p-0">
        {links.map((link) => (
          <RevealItem as="li" key={link.href} className="flex flex-[1_1_260px]">
            <Link
              href={link.href}
              className="group/arrow flex min-h-11 w-full card-lift items-center justify-between gap-3 rounded-card-sm border border-line px-[22px] py-5 text-base font-semibold text-navy no-underline"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="text-gold-text transition-transform duration-200 group-hover/arrow:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover/arrow:translate-x-0"
              >
                →
              </span>
            </Link>
          </RevealItem>
        ))}
      </Stagger>
    </nav>
  );
}
