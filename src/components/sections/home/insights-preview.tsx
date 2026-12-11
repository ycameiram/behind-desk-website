import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { Reveal, RevealItem, Stagger } from "@/components/motion/reveal";
import { InsightCard } from "@/components/patterns/insight-card";
import { ArrowLabel } from "@/components/ui/arrow-label";
import { SectionHeader } from "@/components/ui/section-header";
import { insightsSection } from "@/content/home";
import { insightCardCopy } from "@/content/insights";
import { getInsights } from "@/lib/insights";

/**
 * Slice H9 — Insights preview: latest three articles from content/insights,
 * as shared InsightCards.
 * Drafts appear in development only; in production with zero published
 * articles the whole section is omitted (no empty state).
 */
export async function InsightsPreview() {
  "use cache";
  const posts = (await getInsights()).slice(0, 3);
  if (posts.length === 0) return null;

  return (
    <section className="bg-paper section-y">
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow={insightsSection.eyebrow}
            heading={insightsSection.heading}
            aside={
              <Link
                href={insightsSection.link.href}
                className="group/arrow text-[15px] font-semibold text-navy underline underline-offset-4 hover:text-gold-text"
              >
                <ArrowLabel label={insightsSection.link.label} />
              </Link>
            }
          />
        </Reveal>
        <Stagger className="mt-8 grid grid-cols-1 gap-5 md:mt-11 md:grid-cols-[repeat(auto-fit,minmax(320px,1fr))]">
          {posts.map((post) => (
            <RevealItem key={post.slug} className="h-full">
              <InsightCard
                href={`/insights/${post.slug}`}
                eyebrow={post.tag}
                title={post.title}
                excerpt={post.excerpt}
                image={post.image}
                date={post.date}
                readingLabel={insightCardCopy.minRead(post.readingMinutes)}
                cta={insightsSection.readMore}
                draftLabel={post.draft ? insightCardCopy.draft : undefined}
                sizes="(min-width: 1320px) 400px, (min-width: 768px) 33vw, 100vw"
              />
            </RevealItem>
          ))}
        </Stagger>
        <Reveal>
          <p className="mt-[18px] text-sm text-muted">{insightsSection.note}</p>
        </Reveal>
      </Container>
    </section>
  );
}
