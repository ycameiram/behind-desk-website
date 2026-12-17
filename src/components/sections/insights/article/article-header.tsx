import Image from "next/image";
import { ViewTransition } from "react";

import { Container } from "@/components/layout/Container";
import { ParallaxImage } from "@/components/motion/parallax-image";
import { Rise } from "@/components/motion/rise";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { siteConfig } from "@/config/site";
import { articlePage, insightCardCopy, journalHero } from "@/content/insights";
import { type InsightMeta, topicForCategory } from "@/lib/insights";
import { formatInsightDate, isoDay } from "@/lib/insights/format";
import { insightImageName } from "@/lib/insights/transition";
import { cn } from "@/lib/utils";

import { ShareButtons } from "./share-buttons";

/** Round logo mark used in the byline (48px) and the author box (56px). */
export function BrandMark({ size }: { size: "sm" | "lg" }) {
  const lg = size === "lg";
  return (
    <span
      className={cn(
        "flex flex-none items-center justify-center rounded-full border border-line bg-paper",
        lg ? "size-14" : "size-12",
      )}
    >
      <Image
        src={siteConfig.logo}
        alt=""
        width={lg ? 47 : 40}
        height={lg ? 30 : 26}
        className={cn("w-auto", lg ? "h-[30px]" : "h-[26px]")}
      />
    </span>
  );
}

/** Meta line: date, Updated date, reading time, Reviewed by (only when set). */
function MetaLine({ post }: { post: InsightMeta }) {
  const parts = [
    <time key="date" dateTime={isoDay(post.date)}>
      {formatInsightDate(post.date)}
    </time>,
  ];
  if (post.updated) {
    parts.push(
      <span key="updated">
        {articlePage.updated}{" "}
        <time dateTime={isoDay(post.updated)}>{formatInsightDate(post.updated)}</time>
      </span>,
    );
  }
  parts.push(<span key="read">{insightCardCopy.minRead(post.readingMinutes)}</span>);
  if (post.reviewedBy) {
    parts.push(
      <span key="reviewed">
        {articlePage.reviewedBy} {post.reviewedBy}
      </span>,
    );
  }
  return (
    <p className="m-0 text-sm text-muted">
      {parts.map((part, i) => (
        <span key={part.key}>
          {i > 0 && <span aria-hidden="true"> · </span>}
          {part}
        </span>
      ))}
    </p>
  );
}

/**
 * Article.dc.html header: breadcrumb ending on the topic, tag eyebrow (+ a
 * dev-only Draft badge), serif H1, dek, then the byline/meta and share row
 * over a hairline. Rows rise in with CSS (desktop, motion allowed) so the
 * H1 paints with the HTML.
 */
export function ArticleHeader({ post }: { post: InsightMeta }) {
  const topic = topicForCategory(post.category);
  const url = `${siteConfig.url}/insights/${post.slug}`;
  return (
    <Container as="header" className="pt-10 pb-8 md:pt-12 md:pb-10">
      <Rise index={0}>
        <Breadcrumb
          items={[
            { label: journalHero.breadcrumb.home, href: "/" },
            { label: journalHero.breadcrumb.insights, href: "/insights" },
            { label: topic.label, href: `/insights/topic/${topic.slug}` },
          ]}
        />
      </Rise>
      <div className="mt-8 max-w-[860px]">
        <Rise index={1} className="flex items-center gap-2.5">
          <p className="m-0 text-eyebrow text-gold-text uppercase">{post.tag}</p>
          {post.draft && (
            <span className="rounded-full border border-dashed border-line-draft px-2 py-0.5 text-[11px] font-bold text-muted uppercase">
              {insightCardCopy.draft}
            </span>
          )}
        </Rise>
        <Rise index={2}>
          <h1 className="m-0 mt-4 text-[clamp(2.125rem,1.5rem+2.7vw,3.5rem)] leading-[1.06] tracking-[-0.02em] text-navy">
            {post.title}
          </h1>
        </Rise>
        <Rise index={3}>
          <p className="m-0 mt-5 text-[clamp(1.125rem,1rem+0.5vw,1.3125rem)] leading-[1.55] text-body">
            {post.excerpt}
          </p>
        </Rise>
      </div>
      <Rise
        index={4}
        className="mt-[30px] flex flex-wrap items-center justify-between gap-4 border-t border-line-soft pt-[22px]"
      >
        <div className="flex items-center gap-3.5">
          <BrandMark size="sm" />
          <div>
            <p className="m-0 text-[15px] font-bold text-navy">{articlePage.byline}</p>
            <MetaLine post={post} />
          </div>
        </div>
        <ShareButtons url={url} title={post.title} copy={articlePage.share} />
      </Rise>
    </Container>
  );
}

/**
 * 520px hero image, gentle desktop parallax; the page's LCP.
 * Next 16: `priority` is deprecated and only preloads; `preload` plus
 * `fetchPriority="high"` also puts the request ahead of other images.
 */
export function ArticleHeroImage({ post }: { post: InsightMeta }) {
  return (
    <Container>
      <ViewTransition name={insightImageName(post.slug)} share="insight-image" default="none">
        <div>
          <ParallaxImage className="relative h-[clamp(15rem,48vw,32.5rem)] rounded-panel">
            <Image
              src={post.image}
              alt={post.imageAlt}
              fill
              preload
              fetchPriority="high"
              sizes="(min-width: 1240px) 1160px, calc(100vw - 40px)"
              className="object-cover object-[50%_10%]"
            />
          </ParallaxImage>
        </div>
      </ViewTransition>
    </Container>
  );
}
