"use client";

import { MagnifyingGlassIcon } from "@phosphor-icons/react/dist/ssr";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { type ReactNode, Suspense, useState } from "react";

import { RevealItem, Stagger } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { useSearchQuery } from "@/lib/hooks/use-search-query";
import { softSpring, tween } from "@/lib/motion";

export type ListingItem = {
  slug: string;
  /** Lowercased title, excerpt and tag (searchText). */
  search: string;
  card: ReactNode;
};

export type ListingCopy = {
  latest: string;
  results: string;
  /** Pre-rendered count labels are not possible client-side, so pass the parts. */
  countOne: string;
  countMany: string;
  announcePrefix: string;
  showMore: string;
  noResults: { heading: string; text: string; clear: string };
};

type ListingProps = {
  items: readonly ListingItem[];
  /** Index only: shown above the grid while there is no search. */
  featured?: ListingItem | null;
  copy: ListingCopy;
  /** Grid page size; "Show more" appears only past it. */
  pageSize?: number;
};

const countLabel = (n: number, copy: ListingCopy) =>
  n === 1 ? copy.countOne : copy.countMany.replace("{n}", String(n));

function ListingView({
  items,
  featured,
  copy,
  pageSize = 12,
  query,
  onClear,
}: ListingProps & { query: string; onClear?: () => void }) {
  const reduced = useReducedMotion();
  const [limit, setLimit] = useState(pageSize);
  const q = query.trim().toLowerCase();
  const filtered = q !== "";
  const showFeatured = Boolean(featured) && !filtered;
  const results = filtered
    ? items.filter((item) => item.search.includes(q))
    : items.filter((item) => item.slug !== featured?.slug);
  const shown = results.slice(0, limit);
  const total = results.length + (showFeatured ? 1 : 0);

  return (
    <>
      {showFeatured && featured && (
        <div className="container-site pt-12 md:pt-16">
          <RevealItem>{featured.card}</RevealItem>
        </div>
      )}
      <section
        aria-labelledby="journal-listing"
        className="container-site pt-12 pb-20 md:pt-14 md:pb-[104px]"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2
            id="journal-listing"
            className="m-0 text-[28px] leading-[1.15] text-navy md:text-[32px]"
          >
            {filtered ? copy.results : copy.latest}
          </h2>
          <p aria-live="polite" className="m-0 text-sm text-muted">
            <span className="sr-only">{copy.announcePrefix} </span>
            {countLabel(total, copy)}
          </p>
        </div>
        {results.length > 0 ? (
          <Stagger
            as="ul"
            className="m-0 mt-7 grid list-none grid-cols-1 gap-5 p-0 md:grid-cols-2 xl:grid-cols-3"
          >
            <AnimatePresence mode="popLayout" initial={false}>
              {shown.map((item) => (
                <m.li
                  key={item.slug}
                  layout={!reduced}
                  initial={reduced ? false : { opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={
                    reduced
                      ? { opacity: 0, transition: { duration: 0 } }
                      : { opacity: 0, scale: 0.96 }
                  }
                  transition={reduced ? { duration: 0 } : { ...tween(0.35), layout: softSpring }}
                  className="h-full"
                >
                  <RevealItem className="h-full">{item.card}</RevealItem>
                </m.li>
              ))}
            </AnimatePresence>
          </Stagger>
        ) : (
          <div className="mt-7 rounded-card border-[1.5px] border-dashed border-line-chip px-6 py-14 text-center">
            <Icon icon={MagnifyingGlassIcon} className="mx-auto size-8 text-muted" />
            <p className="mt-3 mb-0 font-serif text-2xl text-navy">{copy.noResults.heading}</p>
            <p className="mt-2 mb-0 text-[15px] text-muted">{copy.noResults.text}</p>
            {onClear && (
              <Button variant="secondary" className="mt-[18px]" onClick={onClear}>
                {copy.noResults.clear}
              </Button>
            )}
          </div>
        )}
        {results.length > limit && (
          <div className="mt-10 text-center">
            <Button variant="secondary" onClick={() => setLimit((n) => n + pageSize)}>
              {copy.showMore}
            </Button>
          </div>
        )}
      </section>
    </>
  );
}

function LiveListing(props: ListingProps) {
  const [query, setQuery] = useSearchQuery();
  return <ListingView {...props} query={query} onClear={() => setQuery("")} />;
}

/**
 * Journal listing island: filters by `?q=` as you type, animating results
 * in and out (popLayout, softSpring layout, tween fade). The prerendered
 * shell is the full, unfiltered listing.
 */
export function JournalListing(props: ListingProps) {
  return (
    <Suspense fallback={<ListingView {...props} query="" />}>
      <LiveListing {...props} />
    </Suspense>
  );
}
