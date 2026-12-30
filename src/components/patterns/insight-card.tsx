import type { Route } from "next";
import Image from "next/image";
import Link from "next/link";
import { ViewTransition, type ReactNode } from "react";

import { NAV_FORWARD } from "@/components/motion/page-transition";
import { ArrowLabel } from "@/components/ui/arrow-label";
import { insightImageName } from "@/lib/insights/transition";
import { formatInsightDate, isoDay } from "@/lib/insights/format";
import { cn } from "@/lib/utils";

type InsightCardProps = {
  href: Route;
  variant?: "featured" | "default" | "compact";
  /** Gold-text eyebrow (the article tag; the topic label on the featured card). */
  eyebrow: string;
  title: string;
  excerpt?: string;
  image: string;
  date: Date;
  /** e.g. "5 min read". */
  readingLabel: string;
  /** Arrow label, e.g. "Read →" or "Read the article →". */
  cta: string;
  /** Dev-only Draft badge label; omit (or pass undefined) to hide. */
  draftLabel?: string;
  /** Featured only: the gold "FEATURED" badge. */
  featuredLabel?: string;
  /** Featured only: leading byline content (logo + "BehindDesk team"). */
  byline?: ReactNode;
  /** Heading level of the title in the page outline. */
  headingLevel?: "h2" | "h3";
  /** `sizes` for next/image; defaults suit the 1/2/3-column grid. */
  sizes?: string;
  /**
   * The card whose image is the page's largest element (the first card on
   * a topic page): load it eagerly at high priority instead of lazily.
   */
  priority?: boolean;
};

const imageHeight = {
  featured: "min-h-[260px] md:min-h-[400px]",
  default: "h-[210px]",
  compact: "h-[180px]",
};

/**
 * Journal card: the whole card is one link (card-lift hover, gentle image
 * zoom, arrow nudge). Image is decorative (alt="") because the title names
 * the link. Featured lays out side by side from md; default and compact
 * stack. Opening an article carries the image into the article's hero. The
 * article is prefetched (it is static), so it opens at once. All motion is
 * off under reduced motion (utilities).
 */
export function InsightCard({
  href,
  variant = "default",
  eyebrow,
  title,
  excerpt,
  image,
  date,
  readingLabel,
  cta,
  draftLabel,
  featuredLabel,
  byline,
  headingLevel = "h3",
  sizes = "(min-width: 1280px) 400px, (min-width: 768px) 50vw, 100vw",
  priority = false,
}: InsightCardProps) {
  const featured = variant === "featured";
  const compact = variant === "compact";
  const Heading = headingLevel;
  const meta = (
    <>
      <time dateTime={isoDay(date)}>{formatInsightDate(date)}</time> · {readingLabel}
    </>
  );

  return (
    <Link
      href={href}
      prefetch
      transitionTypes={[NAV_FORWARD]}
      className={cn(
        "group group/arrow flex h-full card-lift overflow-hidden border border-line bg-white text-ink no-underline",
        featured ? "flex-col rounded-[20px] md:flex-row" : "flex-col rounded-card",
      )}
    >
      <ViewTransition name={insightImageName(href)} share="insight-image" default="none">
        <span
          className={cn(
            "relative block shrink-0 overflow-hidden bg-line-soft",
            imageHeight[variant],
            featured && "md:min-w-0 md:flex-[1.15_1_0%]",
          )}
        >
          <Image
            src={image}
            alt=""
            fill
            sizes={featured ? "(min-width: 768px) 55vw, 100vw" : sizes}
            {...(priority ? { loading: "eager" as const, fetchPriority: "high" as const } : {})}
            className="object-cover object-[50%_10%] transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        </span>
      </ViewTransition>
      <span
        className={cn(
          "flex min-w-0 flex-1 flex-col",
          featured && "justify-center gap-4 p-7 md:flex-[1_1_0%] md:p-11",
          variant === "default" && "gap-2.5 p-6",
          compact && "gap-2.5 p-[22px]",
        )}
      >
        <span className="flex flex-wrap items-center justify-between gap-2">
          <span className="flex flex-wrap items-center gap-2.5">
            {featuredLabel && (
              <span className="rounded-[6px] bg-gold px-2.5 py-[5px] text-xs font-bold tracking-[0.14em] text-navy-deep uppercase">
                {featuredLabel}
              </span>
            )}
            <span className="text-xs font-semibold tracking-[0.14em] text-gold-text uppercase">
              {eyebrow}
            </span>
          </span>
          {draftLabel && (
            <span className="rounded-full border border-dashed border-line-draft px-2 py-0.5 text-[11px] font-bold text-muted uppercase">
              {draftLabel}
            </span>
          )}
        </span>
        <Heading
          className={cn(
            "m-0 font-serif font-medium text-navy",
            featured && "text-[28px] leading-[1.15] md:text-[36px]",
            variant === "default" && "text-[23px] leading-[1.25]",
            compact && "text-[21px] leading-[1.25]",
          )}
        >
          {title}
        </Heading>
        {excerpt && !compact && (
          <span
            className={cn(
              "block",
              featured
                ? "text-[17px] leading-[1.6] text-body"
                : "text-[15px] leading-[1.6] text-muted",
            )}
          >
            {excerpt}
          </span>
        )}
        {featured ? (
          <>
            <span className="flex flex-wrap items-center gap-2.5 text-sm text-muted">
              {byline}
              <span>{meta}</span>
            </span>
            <span className="text-[15px] font-semibold text-navy">
              <ArrowLabel label={cta} />
            </span>
          </>
        ) : (
          <span
            className={cn(
              "mt-auto flex flex-wrap justify-between gap-2 text-[13px] text-muted",
              !compact && "border-t border-line-soft pt-3",
            )}
          >
            {!compact && <span>{meta}</span>}
            <span className="text-sm font-semibold text-navy">
              <ArrowLabel label={cta} />
            </span>
          </span>
        )}
      </span>
    </Link>
  );
}
