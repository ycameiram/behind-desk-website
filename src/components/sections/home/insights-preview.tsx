import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { Reveal, RevealItem, Stagger } from "@/components/motion/reveal";
import { ArrowLabel } from "@/components/ui/arrow-label";
import { SectionHeader } from "@/components/ui/section-header";
import { insightsSection } from "@/content/home";
import { getAllInsights } from "@/lib/insights";

/**
 * Slice H9 — Insights preview: latest three articles from content/insights.
 * Drafts appear in development only; in production with zero published
 * articles the whole section is omitted (no empty state).
 */
export async function InsightsPreview() {
  "use cache";
  const posts = (await getAllInsights()).slice(0, 3);
  if (posts.length === 0) return null;

  return (
    <section className="section-y bg-paper">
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
              <Link
                href={`/insights/${post.slug}`}
                className="card-lift group group/arrow flex h-full flex-col overflow-hidden rounded-card border border-line bg-white text-ink no-underline"
              >
                <span className="block h-[200px] overflow-hidden">
                  <Image
                    src={post.image}
                    alt=""
                    width={820}
                    height={400}
                    sizes="(min-width: 1320px) 400px, (min-width: 768px) 33vw, 100vw"
                    className="size-full object-cover object-[50%_30%] transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                </span>
                <span className="flex flex-1 flex-col gap-3 p-[26px]">
                  <span className="text-xs font-semibold tracking-[0.14em] text-gold-text uppercase">
                    {post.tag}
                  </span>
                  <span className="font-serif text-2xl leading-[1.25] font-medium text-navy">
                    {post.title}
                  </span>
                  <span className="text-[15px] leading-[1.6] text-muted">{post.excerpt}</span>
                  <span className="mt-auto text-[15px] font-semibold text-navy">
                    <ArrowLabel label={insightsSection.readMore} />
                  </span>
                </span>
              </Link>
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
