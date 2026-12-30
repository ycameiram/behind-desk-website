import type { Metadata, ResolvingMetadata } from "next";
import { notFound } from "next/navigation";

import { PageTransition } from "@/components/motion/page-transition";
import { ArticleView } from "@/components/sections/insights/article/article-view";
import { siteConfig } from "@/config/site";
import { journalHero } from "@/content/insights";
import { getInsight, getInsights, getRelatedInsights, topicForCategory } from "@/lib/insights";
import { breadcrumbJsonLd } from "@/lib/seo/breadcrumb-jsonld";
import { insightArticleMetadata } from "@/lib/seo/insight-metadata";
import { blogPostingJsonLd, insightUrl } from "@/lib/seo/insights-jsonld";
import { JsonLd } from "@/lib/seo/json-ld";

/**
 * The slug is read outside Suspense on purpose. Every article is known at
 * build time, so its text is part of the page's first HTML. Behind Suspense
 * the text arrived hidden and JavaScript moved it into <main>, so crawlers
 * that run no JavaScript saw a skeleton. The cost is no shared shell for
 * this route: article cards prefetch their page instead (insight-card.tsx).
 */
export const instant = false;

/** Returned while there are no visible posts: Cache Components rejects an empty list. */
const PLACEHOLDER_SLUG = "__placeholder__";

export async function generateStaticParams() {
  // Visible posts only: drafts are excluded from production builds.
  const posts = await getInsights();
  return posts.length ? posts.map(({ slug }) => ({ slug })) : [{ slug: PLACEHOLDER_SLUG }];
}

export async function generateMetadata(
  { params }: PageProps<"/insights/[slug]">,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const post = await getInsight((await params).slug);
  if (!post) return { title: "Not found", robots: { index: false } };
  const section = topicForCategory(post.meta.category).label;
  return insightArticleMetadata({ post: post.meta, section }, parent);
}

export default async function InsightPage({ params }: PageProps<"/insights/[slug]">) {
  const { slug } = await params;
  const post = await getInsight(slug);
  if (!post) notFound();
  const { meta, Content } = post;
  const topic = topicForCategory(meta.category);
  const related = await getRelatedInsights(slug);
  return (
    <PageTransition>
      {/* Structured data for published articles only (drafts render in development). */}
      {!meta.draft && (
        <JsonLd
          data={[
            blogPostingJsonLd(meta, topic.label),
            breadcrumbJsonLd([
              { name: journalHero.breadcrumb.home, url: siteConfig.url },
              { name: journalHero.breadcrumb.insights, url: `${siteConfig.url}/insights` },
              { name: topic.label, url: `${siteConfig.url}/insights/topic/${topic.slug}` },
              { name: meta.title, url: insightUrl(meta.slug) },
            ]),
          ]}
        />
      )}
      <ArticleView meta={meta} Content={Content} related={related} />
    </PageTransition>
  );
}
