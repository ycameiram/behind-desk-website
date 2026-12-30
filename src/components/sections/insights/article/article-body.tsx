import type { ReactNode } from "react";

import { Container } from "@/components/layout/Container";
import {
  TableOfContents,
  TableOfContentsDisclosure,
} from "@/components/patterns/table-of-contents";
import { articlePage } from "@/content/insights";
import type { InsightMeta } from "@/lib/insights";

import { ArticleEnd, ArticleRail } from "./article-end";

/**
 * Article.dc.html body grid. xl: sticky TOC (220) · body (≤680) · sticky
 * rail card (240). lg–xl: TOC · body. Below lg: an "On this page"
 * disclosure above the body, no rail.
 */
export function ArticleBody({ post, children }: { post: InsightMeta; children: ReactNode }) {
  const toc = post.headings.length > 1;
  return (
    <Container className="grid grid-cols-1 items-start gap-10 pt-10 pb-10 md:pt-16 lg:grid-cols-[220px_minmax(0,680px)] lg:justify-between xl:grid-cols-[220px_minmax(0,680px)_240px]">
      {toc && (
        <>
          <aside className="sticky top-24 hidden lg:block">
            <TableOfContents headings={post.headings} heading={articlePage.toc.heading} />
          </aside>
          <div className="lg:hidden">
            <TableOfContentsDisclosure headings={post.headings} heading={articlePage.toc.heading} />
          </div>
        </>
      )}
      <div className="min-w-0 lg:col-start-2 [&>*:first-child]:mt-0">
        {children}
        <ArticleEnd post={post} />
      </div>
      <aside className="sticky top-24 hidden xl:block">
        <ArticleRail />
      </aside>
    </Container>
  );
}
