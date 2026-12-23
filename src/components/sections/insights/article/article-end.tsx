import { CompassIcon, InfoIcon } from "@phosphor-icons/react/dist/ssr";

import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { siteConfig } from "@/config/site";
import { articlePage } from "@/content/insights";
import type { InsightMeta } from "@/lib/insights";

import { ArticleFeedback } from "./article-feedback";
import { BrandMark } from "./article-header";

/** Sources from frontmatter (external, open in a new tab). Not on the board. */
function Sources({ sources }: { sources: NonNullable<InsightMeta["sources"]> }) {
  return (
    <section aria-labelledby="article-sources" className="mt-10">
      <h2
        id="article-sources"
        className="m-0 font-sans text-xs font-semibold tracking-[0.14em] text-muted uppercase"
      >
        {articlePage.sources}
      </h2>
      <ol className="m-0 mt-3 flex list-decimal flex-col gap-2 pl-5 text-[15px] leading-[1.55] text-body marker:text-muted">
        {sources.map((source) => (
          <li key={source.url}>
            <a
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-navy underline decoration-line-chip underline-offset-4 hover:text-gold-text"
            >
              {source.title}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
}

/**
 * Everything after the MDX body (Article.dc.html): sources, the disclaimer
 * for the article's type ("none" shows nothing), feedback, author box.
 */
export function ArticleEnd({ post }: { post: InsightMeta }) {
  const disclaimer = post.disclaimer === "none" ? null : articlePage.disclaimers[post.disclaimer];
  return (
    <>
      {post.sources?.length ? <Sources sources={post.sources} /> : null}
      {disclaimer && (
        <p className="m-0 mt-8 flex gap-3 rounded-tile border border-line px-[18px] py-4 text-sm leading-[1.55] text-muted">
          <Icon icon={InfoIcon} weight="regular" className="mt-0.5 size-[18px] text-navy" />
          {disclaimer}
        </p>
      )}
      <ArticleFeedback slug={post.slug} copy={articlePage.feedback} />
      <Reveal className="mt-8 flex items-start gap-4 border-t border-line-soft pt-7">
        <BrandMark size="lg" />
        <div>
          <p className="m-0 text-xs font-semibold tracking-[0.14em] text-muted uppercase">
            {articlePage.author.eyebrow}
          </p>
          <p className="m-0 mt-1 text-[17px] font-bold text-navy">{articlePage.author.name}</p>
          <p className="m-0 mt-1 text-[15px] leading-[1.6] text-body">{articlePage.author.text}</p>
        </div>
      </Reveal>
    </>
  );
}

/** Right-rail card (xl and up): "Not sure which model fits?" + Calendly. */
export function ArticleRail() {
  const { rail } = articlePage;
  return (
    <Reveal className="flex flex-col gap-3 rounded-card border border-line p-[22px]">
      <Icon icon={CompassIcon} weight="duotone" className="size-[26px] text-navy" />
      <p className="m-0 font-serif text-[21px] leading-[1.25] font-medium text-navy">
        {rail.heading}
      </p>
      <p className="m-0 text-sm leading-[1.55] text-body">{rail.text}</p>
      <Button asChild size="sm" className="h-11 w-full text-sm">
        <a href={siteConfig.calendlyUrl}>{rail.cta}</a>
      </Button>
    </Reveal>
  );
}
