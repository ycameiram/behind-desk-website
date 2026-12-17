import type { Metadata, ResolvingMetadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { PageTransition } from "@/components/motion/page-transition";
import { ArticleShell } from "@/components/sections/insights/article/article-body";
import { ArticleView } from "@/components/sections/insights/article/article-view";
import { siteConfig } from "@/config/site";
import { journalHero } from "@/content/insights";
import { getInsight, getInsights, getRelatedInsights, topicForCategory } from "@/lib/insights";
import { breadcrumbJsonLd } from "@/lib/seo/breadcrumb-jsonld";
import { insightArticleMetadata } from "@/lib/seo/insight-metadata";
import { blogPostingJsonLd, insightUrl } from "@/lib/seo/insights-jsonld";
import { JsonLd } from "@/lib/seo/json-ld";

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

/** Params are URL data: read inside Suspense (instant navigation shell). */
async function Article({ params }: Pick<PageProps<"/insights/[slug]">, "params">) {
  const { slug } = await params;
  const post = await getInsight(slug);
  if (!post) notFound();
  const { meta, Content } = post;
  const topic = topicForCategory(meta.category);
  const related = await getRelatedInsights(slug);
  return (
    <>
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
    </>
  );
}

export default function InsightPage({ params }: PageProps<"/insights/[slug]">) {
  return (
    <PageTransition>
      <Suspense fallback={<ArticleShell />}>
        <Article params={params} />
      </Suspense>
    </PageTransition>
  );
}
