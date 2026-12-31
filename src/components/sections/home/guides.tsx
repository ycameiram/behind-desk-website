import { Section } from "@/components/patterns/section";
import { GuideCards } from "@/components/sections/insights/guide-cards";
import { browseTopics, homeGuides } from "@/content/insights";
import { getInsights, insightsBySlugs } from "@/lib/insights";

/** One guide per service, for visitors who are still reading up. */
export async function HomeGuides() {
  const posts = insightsBySlugs(await getInsights(), homeGuides);
  if (!posts.length) return null;
  return (
    <Section tone="paper" labelledBy="home-guides">
      <GuideCards headingId="home-guides" heading={browseTopics.heading} posts={posts} />
    </Section>
  );
}
