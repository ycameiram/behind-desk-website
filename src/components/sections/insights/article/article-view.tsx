import { notFound } from "next/navigation";

import { getInsight, getRelatedInsights } from "@/lib/insights";

import { JournalCta } from "../journal-cta";
import { NewsletterStrip } from "../newsletter";
import { ArticleBody } from "./article-body";
import { ArticleHeader, ArticleHeroImage } from "./article-header";
import { ArticleWithProgress } from "./reading-progress";
import { KeepReading } from "./keep-reading";

/**
 * One article: header, hero image and body (inside the <article> that
 * drives the reading-progress bar), then Keep reading, the newsletter strip
 * (only when enabled) and the closing CTA. Drafts in production and
 * unknown slugs are not found.
 */
export async function ArticleView({ slug }: { slug: string }) {
  const post = await getInsight(slug);
  if (!post) notFound();
  const { meta, Content } = post;
  const related = await getRelatedInsights(slug);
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
