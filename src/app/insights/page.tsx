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
  insightTopics,
  journalEmpty,
  journalHero,
  journalListing,
  journalSearch,
} from "@/content/insights";
import { featuredInsight, getInsights, topicCounts } from "@/lib/insights";
import { pageMetadata } from "@/lib/seo/page-metadata";

export const generateMetadata = pageMetadata({
  title: "Insights",
  description:
    "Practical guides on Employer of Record, offshore teams and business automation in the Philippines, written by the BehindDesk team.",
  path: "/insights",
});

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
      <>
        <JournalHero breadcrumb={breadcrumb} {...heroCopy} />
        <JournalEmpty
          heading={journalEmpty.heading}
          text={journalEmpty.text}
          links={journalEmpty.links}
        />
        <JournalCta />
      </>
    );
  }

  const counts = topicCounts(posts);
  return (
    <>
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
    </>
  );
}
