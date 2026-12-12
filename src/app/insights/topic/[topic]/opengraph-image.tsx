import { notFound } from "next/navigation";

import { insightTopics } from "@/content/insights";
import { OG_CONTENT_TYPE, OG_SIZE, ogCard } from "@/lib/seo/og-card";

export const alt = "BehindDesk Global insights";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

/** Share card for a topic page: same title and description as its metadata. */
export default async function TopicOgImage({ params }: { params: Promise<{ topic: string }> }) {
  const { topic: slug } = await params;
  const topic = insightTopics.find((t) => t.slug === slug);
  if (!topic) notFound();
  return ogCard({
    eyebrow: "Insights",
    title: `${topic.label} insights`,
    description: topic.seoDescription,
  });
}
