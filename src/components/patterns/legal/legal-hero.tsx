import { CalendarBlankIcon, ClockIcon } from "@phosphor-icons/react/dist/ssr";
import type { Route } from "next";
import Link from "next/link";

import { Rise } from "@/components/motion/rise";
import { Container } from "@/components/layout/Container";
import { Breadcrumb, type BreadcrumbItem } from "@/components/ui/breadcrumb";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

import { PrintButton } from "./print-button";

type LegalHeroProps = {
  breadcrumb: readonly BreadcrumbItem[];
  eyebrow: string;
  title: string;
  updated: { label: string; iso: string; text: string };
  readingLabel: string;
  printLabel: string;
  intro: string;
  tabs: { label: string; items: readonly { label: string; href: Route; current: boolean }[] };
};

/**
 * Legal page hero on paper: breadcrumb, gold-ruled eyebrow, title, the
 * meta row (last updated, reading time, print), the intro note, and the
 * tabs between the legal pages (gold underline on the current one).
 */
export function LegalHero({
  breadcrumb,
  eyebrow,
  title,
  updated,
  readingLabel,
  printLabel,
  intro,
  tabs,
}: LegalHeroProps) {
  return (
    <header className="bg-paper">
      <Container className="pt-10 md:pt-[52px]">
        <Breadcrumb items={breadcrumb} />
        <div className="max-w-[820px]">
          <Rise index={0}>
            <p className="mt-7 mb-4 inline-flex items-center gap-2.5 text-eyebrow text-gold-text uppercase">
              <span aria-hidden="true" className="h-px w-7 bg-gold" />
              {eyebrow}
            </p>
          </Rise>
          <Rise index={1}>
            <h1 className="m-0 font-serif text-[36px] leading-[1.06] font-medium tracking-[-0.02em] text-navy md:text-[48px]">
              {title}
            </h1>
          </Rise>
          <Rise
            index={2}
            className="mt-5 flex flex-wrap items-center gap-x-[22px] gap-y-2.5 text-sm text-muted"
          >
            <span className="inline-flex items-center gap-2">
              <Icon icon={CalendarBlankIcon} size="sm" weight="duotone" className="text-navy" />
              {updated.label}{" "}
              <time dateTime={updated.iso} className="font-semibold text-navy">
                {updated.text}
              </time>
            </span>
            <span className="inline-flex items-center gap-2">
              <Icon icon={ClockIcon} size="sm" weight="duotone" className="text-navy" />
              {readingLabel}
            </span>
            <PrintButton label={printLabel} />
          </Rise>
          <Rise index={3}>
            <p className="mt-[22px] mb-0 text-lg leading-[1.65] text-body">{intro}</p>
          </Rise>
        </div>
        <nav
          aria-label={tabs.label}
          className="mt-10 flex gap-8 overflow-x-auto border-b border-line-warm print:hidden"
        >
          {tabs.items.map((tab) => (
            <Link
              key={tab.href}
              href={tab.href}
              aria-current={tab.current ? "page" : undefined}
              className={cn(
                "-mb-px flex min-h-11 shrink-0 items-center border-b-2 px-0.5 py-3.5 text-[15px] no-underline transition-colors duration-200 motion-reduce:transition-none",
                tab.current
                  ? "border-gold font-bold text-navy"
                  : "border-transparent font-medium text-muted hover:text-navy",
              )}
            >
              {tab.label}
            </Link>
          ))}
        </nav>
      </Container>
    </header>
  );
}
