import type { CSSProperties, ReactNode } from "react";

import { Container } from "@/components/layout/Container";
import { Breadcrumb, type BreadcrumbItem } from "@/components/ui/breadcrumb";
import { cn } from "@/lib/utils";

type JournalHeroProps = {
  breadcrumb: readonly BreadcrumbItem[];
  eyebrow: string;
  heading: string;
  lead: string;
  /** Right column (the search field). */
  aside?: ReactNode;
  /** Full-width row under the heading (the topic bar). */
  below?: ReactNode;
};

/** One staggered row: CSS-only rise, so the H1 paints with the HTML (LCP). */
function Rise({
  index,
  className,
  children,
}: {
  index: number;
  className?: string;
  children: ReactNode;
}) {
  const style = { "--rise-delay": `${index * 0.06}s` } as CSSProperties;
  return (
    <div className={cn("hero-rise", className)} style={style}>
      {children}
    </div>
  );
}

/**
 * Insights.dc.html hero, shared by /insights and the topic pages: paper
 * band with a bottom rule, breadcrumb, gold-rule eyebrow, serif H1 and lead
 * on the left, search on the right, topic bar underneath. Rows rise in on
 * load (desktop, motion allowed); instant otherwise.
 */
export function JournalHero({
  breadcrumb,
  eyebrow,
  heading,
  lead,
  aside,
  below,
}: JournalHeroProps) {
  return (
    <section className="border-b border-line-soft bg-paper">
      <Container className="pt-10 pb-12 md:pt-14 md:pb-16">
        <Rise index={0}>
          <Breadcrumb items={breadcrumb} />
        </Rise>
        <div className="mt-[30px] flex flex-wrap items-end justify-between gap-8">
          <div className="min-w-0 flex-[1_1_640px]">
            <Rise index={1}>
              <p className="mt-0 mb-[18px] inline-flex items-center gap-2.5 text-eyebrow text-gold-text uppercase">
                <span aria-hidden="true" className="h-px w-7 bg-gold" />
                {eyebrow}
              </p>
            </Rise>
            <Rise index={2}>
              <h1 className="m-0 text-[clamp(2.5rem,1.9rem+2.6vw,3.625rem)] leading-[1.05] tracking-[-0.02em] text-navy">
                {heading}
              </h1>
            </Rise>
            <Rise index={3}>
              <p className="mt-[22px] mb-0 max-w-[620px] text-lead text-body">{lead}</p>
            </Rise>
          </div>
          {aside && (
            <Rise index={4} className="min-w-0 flex-[0_1_380px] max-md:w-full max-md:flex-auto">
              {aside}
            </Rise>
          )}
        </div>
        {below && <Rise index={5}>{below}</Rise>}
      </Container>
    </section>
  );
}
