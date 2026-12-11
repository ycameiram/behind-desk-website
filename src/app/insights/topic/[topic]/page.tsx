import type { Metadata, ResolvingMetadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { BrowseTopics } from "@/components/sections/insights/browse-topics";
import { listingItems } from "@/components/sections/insights/cards";
import { JournalCta } from "@/components/sections/insights/journal-cta";
import { JournalEmpty } from "@/components/sections/insights/journal-empty";
import { JournalHero, JournalHeroShell } from "@/components/sections/insights/journal-hero";
import { JournalSearch } from "@/components/sections/insights/journal-search";
import { JournalListing } from "@/components/sections/insights/listing-client";
import { TopicNav } from "@/components/sections/insights/topic-nav";
import {
  insightTopics,
  journalHero,
  journalListing,
  journalSearch,
  moreTopics,
  topicEmpty,
} from "@/content/insights";
import { getInsights, topicCounts, topicForSlug } from "@/lib/insights";
import { pageMetadata } from "@/lib/seo/page-metadata";

/** The four topics. Any other slug 404s in the page (Cache Components has no dynamicParams). */
export function generateStaticParams() {
  return insightTopics.map((topic) => ({ topic: topic.slug }));
}

export async function generateMetadata(
  { params }: PageProps<"/insights/topic/[topic]">,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const topic = topicForSlug((await params).topic);
  if (!topic) return { title: "Not found", robots: { index: false } };
  const count = topicCounts(await getInsights())[topic.category];
  return pageMetadata({
    title: `${topic.label} insights`,
    description: topic.seoDescription,
    path: `/insights/topic/${topic.slug}`,
    // Nothing published in this topic yet: keep the empty page out of search.
    robots: count === 0 ? { index: false, follow: true } : undefined,
  })(undefined, parent);
}

/**
 * The topic is URL data, so it is read inside Suspense: client navigations
 * reuse one shared App Shell (the hero frame) and stream the topic in.
 * Every topic is prerendered, so a first load gets the full HTML.
 */
export default function TopicPage({ params }: PageProps<"/insights/topic/[topic]">) {
  return (
    <Suspense
      fallback={
        <JournalHeroShell
          eyebrow={journalHero.eyebrow}
          breadcrumb={[
            { label: journalHero.breadcrumb.home, href: "/" },
            { label: journalHero.breadcrumb.insights, href: "/insights" },
          ]}
        />
      }
    >
      <TopicContent params={params} />
    </Suspense>
  );
}

async function TopicContent({ params }: Pick<PageProps<"/insights/topic/[topic]">, "params">) {
  const topic = topicForSlug((await params).topic);
  if (!topic) notFound();

  const all = await getInsights();
  const posts = all.filter((post) => post.category === topic.category);
  const counts = topicCounts(all);
  const others = insightTopics.filter((t) => t.slug !== topic.slug);
  const breadcrumb = [
    { label: journalHero.breadcrumb.home, href: "/" as const },
    { label: journalHero.breadcrumb.insights, href: "/insights" as const },
    { label: topic.label },
  ];
  const hero = {
    breadcrumb,
    eyebrow: journalHero.eyebrow,
    heading: topic.label,
    lead: topic.description,
    below: <TopicNav activeId={topic.slug} />,
  };

  if (posts.length === 0) {
    return (
      <>
        <JournalHero {...hero} />
        <JournalEmpty
          heading={topicEmpty.heading}
          text={topicEmpty.text}
          links={others.map((t) => ({
            label: `${t.label} →`,
            href: `/insights/topic/${t.slug}` as const,
          }))}
        />
        <JournalCta />
      </>
    );
  }

  return (
    <>
      <JournalHero {...hero} aside={<JournalSearch {...journalSearch} />} />
      <JournalListing items={listingItems(posts)} copy={journalListing} />
      <BrowseTopics
        headingId="more-topics"
        heading={moreTopics.heading}
        topics={others.map((t) => ({ topic: t, count: counts[t.category] }))}
      />
      <JournalCta />
    </>
  );
}
