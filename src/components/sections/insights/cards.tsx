import Image from "next/image";

import { InsightCard } from "@/components/patterns/insight-card";
import { siteConfig } from "@/config/site";
import { insightCardCopy } from "@/content/insights";
import { type InsightMeta, searchText, topicForCategory } from "@/lib/insights";

import type { ListingItem } from "./listing-client";

const draftLabel = (post: InsightMeta) => (post.draft ? insightCardCopy.draft : undefined);

/** Grid card (Insights.dc.html): tag eyebrow, excerpt, date · reading time, "Read →". */
export function GridCard({ post, priority }: { post: InsightMeta; priority?: boolean }) {
  return (
    <InsightCard
      priority={priority}
      href={`/insights/${post.slug}`}
      eyebrow={post.tag}
      title={post.title}
      excerpt={post.excerpt}
      image={post.image}
      date={post.date}
      readingLabel={insightCardCopy.minRead(post.readingMinutes)}
      cta={insightCardCopy.readMore}
      draftLabel={draftLabel(post)}
    />
  );
}

/** Related card (Article.dc.html "Keep reading"): compact, no excerpt. */
export function CompactCard({ post }: { post: InsightMeta }) {
  return (
    <InsightCard
      href={`/insights/${post.slug}`}
      variant="compact"
      eyebrow={post.tag}
      title={post.title}
      image={post.image}
      date={post.date}
      readingLabel={insightCardCopy.minRead(post.readingMinutes)}
      cta={insightCardCopy.readMore}
      draftLabel={draftLabel(post)}
    />
  );
}

/** Featured card: topic label eyebrow, FEATURED badge, logo byline. */
export function FeaturedCard({ post }: { post: InsightMeta }) {
  return (
    <InsightCard
      href={`/insights/${post.slug}`}
      variant="featured"
      headingLevel="h2"
      eyebrow={topicForCategory(post.category).label}
      title={post.title}
      excerpt={post.excerpt}
      image={post.image}
      date={post.date}
      readingLabel={insightCardCopy.minRead(post.readingMinutes)}
      cta={insightCardCopy.readArticle}
      featuredLabel={insightCardCopy.featured}
      draftLabel={draftLabel(post)}
      byline={
        <span className="inline-flex items-center gap-2.5">
          <Image src={siteConfig.logo} alt="" width={34} height={22} className="h-[22px] w-auto" />
          {insightCardCopy.byline} ·
        </span>
      }
    />
  );
}

/**
 * Listing items for the client island (cards rendered on the server).
 * `prioritiseFirst`: the first card's image is the page's largest element
 * (topic pages, which have no featured card above the grid).
 */
export function listingItems(
  posts: readonly InsightMeta[],
  { prioritiseFirst = false }: { prioritiseFirst?: boolean } = {},
): ListingItem[] {
  return posts.map((post, index) => ({
    slug: post.slug,
    search: searchText(post),
    card: <GridCard post={post} priority={prioritiseFirst && index === 0} />,
  }));
}

export function featuredItem(post: InsightMeta | undefined): ListingItem | null {
  if (!post) return null;
  return { slug: post.slug, search: searchText(post), card: <FeaturedCard post={post} /> };
}
