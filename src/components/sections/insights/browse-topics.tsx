import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { RevealItem, Stagger } from "@/components/motion/reveal";
import { ArrowLabel } from "@/components/ui/arrow-label";
import { IconBadge } from "@/components/ui/icon-badge";
import { browseTopics, type InsightTopic } from "@/content/insights";
import { cn } from "@/lib/utils";

type BrowseTopicsProps = {
  topics: readonly { topic: InsightTopic; count: number }[];
  heading: string;
  headingId: string;
  eyebrow?: string;
  /** Lighter top spacing when it follows another paper band. */
  className?: string;
};

/**
 * "Browse by topic" (Insights.dc.html) and the topic pages' "More topics":
 * navy icon tile, label, board description and the live article count.
 * A topic with nothing published says "Coming soon" and is not a link.
 */
export function BrowseTopics({
  topics,
  heading,
  headingId,
  eyebrow,
  className,
}: BrowseTopicsProps) {
  return (
    <section aria-labelledby={headingId} className={cn("bg-paper py-20 md:py-24", className)}>
      <Container>
        {eyebrow && <p className="mt-0 mb-4 text-eyebrow text-gold-text uppercase">{eyebrow}</p>}
        <h2 id={headingId} className="m-0 text-[30px] leading-[1.1] text-navy md:text-[38px]">
          {heading}
        </h2>
        <Stagger
          as="ul"
          className="m-0 mt-9 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(260px,1fr))]"
        >
          {topics.map(({ topic, count }) => {
            const body = (
              <>
                <IconBadge icon={topic.icon} variant="tile-navy" />
                <span className="text-[17px] font-bold text-navy">{topic.label}</span>
                <span className="text-[15px] leading-[1.55] text-body">{topic.description}</span>
                <span className="mt-auto flex flex-wrap items-baseline justify-between gap-2 pt-1 text-sm">
                  <span className="text-muted">
                    {count > 0 ? browseTopics.count(count) : browseTopics.comingSoon}
                  </span>
                  {count > 0 && (
                    <span className="font-semibold text-navy">
                      <ArrowLabel label={browseTopics.cta} />
                    </span>
                  )}
                </span>
              </>
            );
            const card =
              "flex h-full flex-col gap-3 rounded-card border border-line bg-white p-[26px] text-ink no-underline";
            return (
              <RevealItem as="li" key={topic.slug} className="h-full">
                {count > 0 ? (
                  <Link
                    href={`/insights/topic/${topic.slug}`}
                    prefetch
                    className={cn(card, "group/arrow card-lift")}
                  >
                    {body}
                  </Link>
                ) : (
                  <div className={card}>{body}</div>
                )}
              </RevealItem>
            );
          })}
        </Stagger>
      </Container>
    </section>
  );
}
