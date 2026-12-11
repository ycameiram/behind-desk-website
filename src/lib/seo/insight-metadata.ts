import type { Metadata, ResolvingMetadata } from "next";

import { siteConfig } from "@/config/site";
import type { InsightMeta } from "@/lib/insights/queries";

type ArticleMetadataInput = {
  post: Pick<InsightMeta, "slug" | "title" | "excerpt" | "date" | "updated" | "draft">;
  /** Topic label (og:article:section). */
  section: string;
};

/**
 * An article's metadata: title, description, canonical, Open Graph as an
 * article (published/modified time, section, organisation as author) and
 * a large Twitter card. No `images`: the segment's opengraph-image.tsx
 * supplies og:image (explicit images would override it), and Twitter
 * falls back to it. Drafts (development only) are noindex.
 */
export async function insightArticleMetadata(
  { post, section }: ArticleMetadataInput,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const template = (await parent).title?.template;
  const tabTitle = template ? template.replace("%s", post.title) : post.title;
  const path = `/insights/${post.slug}`;
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: path },
    ...(post.draft ? { robots: { index: false, follow: false } } : {}),
    openGraph: {
      type: "article",
      siteName: siteConfig.name,
      locale: "en",
      title: tabTitle,
      description: post.excerpt,
      url: path,
      publishedTime: post.date.toISOString(),
      modifiedTime: (post.updated ?? post.date).toISOString(),
      section,
    },
    twitter: { card: "summary_large_image", title: tabTitle, description: post.excerpt },
  };
}
