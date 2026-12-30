import { Section } from "@/components/patterns/section";
import { serviceGuides, type ServiceWithGuides } from "@/content/insights";
import { getInsights, insightsBySlugs, topicForCategory } from "@/lib/insights";

import { GuideCards } from "./guide-cards";

/** A service page's guides, so readers who are not ready to enquire have a next step. */
export async function ServiceGuides({ service }: { service: ServiceWithGuides }) {
  const posts = insightsBySlugs(await getInsights(), serviceGuides[service]);
  if (!posts.length) return null;
  const headingId = `${service}-guides`;
  return (
    <Section labelledBy={headingId}>
      <GuideCards
        headingId={headingId}
        heading={`${topicForCategory(service).label} insights`}
        posts={posts}
      />
    </Section>
  );
}
