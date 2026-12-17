import { PageTransition } from "@/components/motion/page-transition";
import { BrowseTopics } from "@/components/sections/insights/browse-topics";
import { featuredItem, listingItems } from "@/components/sections/insights/cards";
import { JournalCta } from "@/components/sections/insights/journal-cta";
import { JournalEmpty } from "@/components/sections/insights/journal-empty";
import { JournalHero } from "@/components/sections/insights/journal-hero";
import { JournalSearch } from "@/components/sections/insights/journal-search";
import { JournalListing } from "@/components/sections/insights/listing-client";
import { JournalNewsletter } from "@/components/sections/insights/newsletter";
import { TopicNav } from "@/components/sections/insights/topic-nav";
import {
  browseTopics,
  insightsSeo,
  insightTopics,
  journalEmpty,
  journalHero,
  journalListing,
  journalSearch,
} from "@/content/insights";
import { siteConfig } from "@/config/site";
import { featuredInsight, getInsights, getPublishedInsights, topicCounts } from "@/lib/insights";
import { INSIGHTS_FEED_PATH } from "@/lib/insights/feeds";
import { breadcrumbJsonLd } from "@/lib/seo/breadcrumb-jsonld";
import { blogJsonLd } from "@/lib/seo/insights-jsonld";
import { JsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/page-metadata";

export const generateMetadata = pageMetadata({
  title: insightsSeo.title,
  description: insightsSeo.description,
  path: "/insights",
  alternateTypes: {
    "application/rss+xml": [{ url: INSIGHTS_FEED_PATH, title: insightsSeo.feedLinkTitle }],
  },
});

/** Blog + BreadcrumbList; published articles only (never drafts). */
async function InsightsJsonLd() {
  const published = await getPublishedInsights();
  return (
    <JsonLd
      data={[
        blogJsonLd({
          name: insightsSeo.blogName,
          description: insightsSeo.description,
          path: "/insights",
          posts: published,
        }),
        breadcrumbJsonLd([
          { name: journalHero.breadcrumb.home, url: siteConfig.url },
          { name: journalHero.breadcrumb.insights, url: `${siteConfig.url}/insights` },
        ]),
      ]}
    />
  );
}

const breadcrumb = [
  { label: journalHero.breadcrumb.home, href: "/" as const },
  { label: journalHero.breadcrumb.insights },
];

export default async function InsightsPage() {
  const posts = await getInsights();
  const heroCopy = {
    eyebrow: journalHero.eyebrow,
    heading: journalHero.heading,
    lead: journalHero.lead,
  };

  if (posts.length === 0) {
    return (
      <PageTransition>
        <InsightsJsonLd />
        <JournalHero breadcrumb={breadcrumb} {...heroCopy} />
        <JournalEmpty
          heading={journalEmpty.heading}
          text={journalEmpty.text}
          links={journalEmpty.links}
        />
        <JournalCta />
      </PageTransition>
    );
  }

  const counts = topicCounts(posts);
  return (
    <PageTransition>
      <InsightsJsonLd />
      <JournalHero
        breadcrumb={breadcrumb}
        {...heroCopy}
        aside={<JournalSearch {...journalSearch} />}
        below={<TopicNav activeId="all" />}
      />
      <JournalListing
        items={listingItems(posts)}
        featured={featuredItem(featuredInsight(posts))}
        copy={journalListing}
      />
      <BrowseTopics
        headingId="browse-topics"
        eyebrow={browseTopics.eyebrow}
        heading={browseTopics.heading}
        topics={insightTopics.map((topic) => ({ topic, count: counts[topic.category] }))}
      />
      <JournalNewsletter />
      <JournalCta />
    </PageTransition>
  );
}
