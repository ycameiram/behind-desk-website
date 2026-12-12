import { siteConfig } from "@/config/site";
import type { InsightMeta } from "@/lib/insights/queries";
import { isoDay } from "@/lib/insights/format";
import { type JsonLdObject, ORGANIZATION_ID, organizationLogo } from "@/lib/seo/json-ld";

type PostSummary = Pick<InsightMeta, "slug" | "title" | "excerpt" | "image" | "date" | "updated">;

const absolute = (path: string) => `${siteConfig.url}${path}`;

export const insightUrl = (slug: string) => absolute(`/insights/${slug}`);

/** Publisher/author: the organisation, with its logo (no people named). */
export function insightOrganization(): JsonLdObject {
  return {
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: siteConfig.name,
    url: siteConfig.url,
    logo: organizationLogo(),
  };
}

/** The short BlogPosting used inside Blog.blogPost. */
function postingSummary(post: PostSummary): JsonLdObject {
  return {
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    url: insightUrl(post.slug),
    image: absolute(post.image),
    datePublished: isoDay(post.date),
    dateModified: isoDay(post.updated ?? post.date),
  };
}

type ListingInput = {
  name: string;
  description: string;
  /** Route path, e.g. "/insights". */
  path: string;
  /** Published articles only. */
  posts: readonly PostSummary[];
};

/** /insights: Blog with one BlogPosting per published article. */
export function blogJsonLd({ name, description, path, posts }: ListingInput): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    name,
    description,
    url: absolute(path),
    publisher: insightOrganization(),
    blogPost: posts.map(postingSummary),
  };
}

/**
 * Topic page: CollectionPage whose main entity is the ItemList of articles,
 * part of the Blog that /insights declares (same name, so the two match).
 */
export function collectionPageJsonLd({
  name,
  description,
  path,
  posts,
  blogName,
}: ListingInput & { blogName: string }): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name,
    description,
    url: absolute(path),
    isPartOf: { "@type": "Blog", name: blogName, url: absolute("/insights") },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: posts.length,
      itemListElement: posts.map((post, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: insightUrl(post.slug),
        name: post.title,
      })),
    },
  };
}

/** One article: full BlogPosting. */
export function blogPostingJsonLd(
  post: PostSummary & Pick<InsightMeta, "wordCount">,
  section: string,
): JsonLdObject {
  const url = insightUrl(post.slug);
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: absolute(post.image),
    datePublished: isoDay(post.date),
    dateModified: isoDay(post.updated ?? post.date),
    author: insightOrganization(),
    publisher: insightOrganization(),
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    articleSection: section,
    wordCount: post.wordCount,
    inLanguage: "en",
  };
}
