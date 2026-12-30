import { Container } from "@/components/layout/Container";
import { articlePage } from "@/content/insights";
import type { InsightMeta } from "@/lib/insights";

import { GuideCards } from "../guide-cards";

/** Article.dc.html "Keep reading": paper band, compact related cards, staggered. */
export function KeepReading({ posts }: { posts: readonly InsightMeta[] }) {
  if (!posts.length) return null;
  return (
    <section aria-labelledby="keep-reading" className="mt-14 bg-paper py-16 md:py-[88px]">
      <Container>
        <GuideCards
          headingId="keep-reading"
          heading={articlePage.keepReading.heading}
          posts={posts}
        />
      </Container>
    </section>
  );
}
