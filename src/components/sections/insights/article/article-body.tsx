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

/** Suspense fallback while params resolve: header-sized skeleton, no layout jump. */
export function ArticleShell() {
  return (
    <Container aria-busy="true" className="pt-10 pb-24 md:pt-12">
      <div aria-hidden="true">
        <div className="h-5 w-56 rounded-button bg-line-soft" />
        <div className="mt-8 h-4 w-32 rounded-button bg-line-soft" />
        <div className="mt-4 h-14 w-full max-w-[860px] rounded-tile bg-line-soft" />
        <div className="mt-5 h-6 w-2/3 max-w-[600px] rounded-button bg-line-soft" />
        <div className="mt-10 h-[clamp(15rem,48vw,32.5rem)] rounded-[20px] bg-paper" />
      </div>
    </Container>
  );
}
