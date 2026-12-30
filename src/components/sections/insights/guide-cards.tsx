import Link from "next/link";

import { RevealItem, Stagger } from "@/components/motion/reveal";
import { articlePage } from "@/content/insights";
import type { InsightMeta } from "@/lib/insights";

import { CompactCard } from "./cards";

type GuideCardsProps = {
  headingId: string;
  heading: string;
  posts: readonly InsightMeta[];
};

/** Heading, "All insights" link and a row of compact cards (Article.dc.html "Keep reading"). */
export function GuideCards({ headingId, heading, posts }: GuideCardsProps) {
  return (
    <>
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <h2 id={headingId} className="m-0 text-[clamp(1.75rem,1.5rem+1vw,2.125rem)] text-navy">
          {heading}
        </h2>
        <Link
          href="/insights"
          className="inline-flex min-h-11 items-center text-[15px] font-semibold text-navy underline-offset-4 hover:text-gold-text"
        >
          {articlePage.keepReading.all}
        </Link>
      </div>
      <Stagger
        as="ul"
        className="m-0 mt-7 grid list-none grid-cols-1 gap-5 p-0 md:grid-cols-[repeat(auto-fit,minmax(320px,1fr))]"
      >
        {posts.map((post) => (
          <RevealItem as="li" key={post.slug} className="h-full">
            <CompactCard post={post} />
          </RevealItem>
        ))}
      </Stagger>
    </>
  );
}
