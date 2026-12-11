import type { ComponentType } from "react";

import type { InsightMeta } from "@/lib/insights";

import { JournalCta } from "../journal-cta";
import { NewsletterStrip } from "../newsletter";
import { ArticleBody } from "./article-body";
import { ArticleHeader, ArticleHeroImage } from "./article-header";
import { ArticleWithProgress } from "./reading-progress";
import { KeepReading } from "./keep-reading";

type ArticleViewProps = {
  meta: InsightMeta;
  Content: ComponentType;
  related: readonly InsightMeta[];
};

/**
 * One article: header, hero image and body (inside the <article> that
 * drives the reading-progress bar), then Keep reading, the newsletter strip
 * (only when enabled) and the closing CTA.
 */
export function ArticleView({ meta, Content, related }: ArticleViewProps) {
  return (
    <>
      <ArticleWithProgress>
        <ArticleHeader post={meta} />
        <ArticleHeroImage post={meta} />
        <ArticleBody post={meta}>
          <Content />
        </ArticleBody>
      </ArticleWithProgress>
      <KeepReading posts={related} />
      <NewsletterStrip />
      <JournalCta />
    </>
  );
}
