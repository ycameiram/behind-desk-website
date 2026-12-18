import Link from "next/link";

import { Icon } from "@/components/ui/icon";
import { hero } from "@/content/home";

/** The three services as a row of cards under the hero (desktop). */
export function HomeHeroLinks() {
  return (
    <div className="mt-4 grid grid-cols-3 gap-4 lg:gap-5">
      {hero.quickLinks.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="group/arrow relative flex flex-col items-start gap-4 overflow-hidden rounded-tile border border-line bg-white p-5 no-underline transition-transform duration-300 ease-out hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 xl:flex-row xl:gap-5 xl:p-6"
        >
          {/* A gold line runs across the top on hover and focus. */}
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gold-text transition-transform duration-300 ease-out group-hover/arrow:scale-x-100 group-focus-visible/arrow:scale-x-100 motion-reduce:transition-none"
          />
          <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-gold-line bg-gold-tint">
            <Icon icon={link.icon} size="lg" weight="duotone" className="text-navy" />
          </span>
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="text-xs font-bold tracking-[0.16em] text-gold-text uppercase">
              {link.label}
            </span>
            <span className="mt-1 text-lg leading-tight font-bold text-navy">{link.title}</span>
            <span className="mt-1.5 text-[15px] leading-snug text-muted">{link.text}</span>
          </span>
          <span
            aria-hidden="true"
            className="arrow-nudge-target shrink-0 text-lg text-navy xl:mt-0.5"
          >
            →
          </span>
        </Link>
      ))}
    </div>
  );
}
