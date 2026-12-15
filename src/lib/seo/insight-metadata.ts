import type { Metadata, ResolvingMetadata } from "next";

import { siteConfig } from "@/config/site";
import type { InsightMeta } from "@/lib/insights/queries";

type ArticleMetadataInput = {
  post: Pick<
    InsightMeta,
    "slug" | "title" | "seoTitle" | "excerpt" | "seoDescription" | "date" | "updated" | "draft"
  >;
  /** Topic label (og:article:section). */
  section: string;
};

/**
 * An article's metadata: title, description, canonical, Open Graph as an
 * article (published/modified time, section, organisation as author) and
 * a large Twitter card. No `images`: the segment's opengraph-image.tsx
 * supplies og:image (explicit images would override it), and Twitter
 * falls back to it. Drafts (development only) are noindex. `seoTitle` and
 * `seoDescription` (optional frontmatter) replace the visible title and
 * excerpt in search results and share cards only.
 */
export async function insightArticleMetadata(
  { post, section }: ArticleMetadataInput,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const title = post.seoTitle ?? post.title;
  const description = post.seoDescription ?? post.excerpt;
  const template = (await parent).title?.template;
  const tabTitle = template ? template.replace("%s", title) : title;
  const path = `/insights/${post.slug}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    ...(post.draft ? { robots: { index: false, follow: false } } : {}),
    openGraph: {
      type: "article",
      siteName: siteConfig.name,
      locale: "en",
      title: tabTitle,
      description,
      url: path,
      publishedTime: post.date.toISOString(),
      modifiedTime: (post.updated ?? post.date).toISOString(),
      section,
    },
    twitter: { card: "summary_large_image", title: tabTitle, description },
  };
}
