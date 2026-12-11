import type { Metadata } from "next";
import { Suspense } from "react";

import { ArticleShell } from "@/components/sections/insights/article/article-body";
import { ArticleView } from "@/components/sections/insights/article/article-view";
import { getInsight, getInsights } from "@/lib/insights";

/** Returned while there are no visible posts: Cache Components rejects an empty list. */
const PLACEHOLDER_SLUG = "__placeholder__";

export async function generateStaticParams() {
  // Visible posts only: drafts are excluded from production builds.
  const posts = await getInsights();
  return posts.length ? posts.map(({ slug }) => ({ slug })) : [{ slug: PLACEHOLDER_SLUG }];
}

export async function generateMetadata({
  params,
}: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = await getInsight(slug);
  if (!post) return { title: "Not found", robots: { index: false } };
  const { title, excerpt, image } = post.meta;
  return {
    title,
    description: excerpt,
    alternates: { canonical: `/insights/${slug}` },
    openGraph: { type: "article", title, description: excerpt, images: [image] },
  };
}

async function Article({ params }: Pick<PageProps<"/insights/[slug]">, "params">) {
  const { slug } = await params;
  return <ArticleView slug={slug} />;
}

export default function InsightPage({ params }: PageProps<"/insights/[slug]">) {
  return (
    <Suspense fallback={<ArticleShell />}>
      <Article params={params} />
    </Suspense>
  );
}
