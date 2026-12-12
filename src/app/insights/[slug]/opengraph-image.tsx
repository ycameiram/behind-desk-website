import { notFound } from "next/navigation";

import { siteConfig } from "@/config/site";
import { getInsight } from "@/lib/insights";
import { OG_CONTENT_TYPE, OG_SIZE, ogCard } from "@/lib/seo/og-card";

export const alt = siteConfig.name;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

/** Article share card: tag, the article's visible title and its excerpt. */
export default async function ArticleOgImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getInsight(slug);
  if (!post) notFound();
  const { title, tag, excerpt } = post.meta;
  return ogCard({ eyebrow: tag, title, description: excerpt });
}
