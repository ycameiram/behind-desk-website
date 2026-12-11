"use client";

import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

import { ExpertiseCard } from "@/components/sections/talent/expertise-card";
import { SectionHeader } from "@/components/ui/section-header";
import { SegmentedControl } from "@/components/ui/segmented-control";
import {
  expertiseFilters,
  expertiseFunctions,
  type ExpertiseFilterId,
} from "@/content/shared/expertise";
import { expertiseCountAnnouncement, talentExpertise } from "@/content/talent";
import { softSpring } from "@/lib/motion";
import {
  filterExpertise,
  parseExpertiseFilter,
  serializeExpertiseFilter,
} from "@/lib/talent-expertise-params";

/**
 * T4 — Expertise filter + grid. Toggle buttons (aria-pressed) filter the
 * eight category cards; the grid reflows with a layout animation
 * (popLayout + softSpring), instantly under reduced motion. The choice is
 * kept in the URL (?function=…) so filtered views can be shared, and the
 * result count is announced politely.
 */
export function TalentExpertiseClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const [filter, setFilter] = useState<ExpertiseFilterId>(() =>
    parseExpertiseFilter(new URLSearchParams(searchParams)),
  );
  const [announcement, setAnnouncement] = useState("");

  const visible = filterExpertise(expertiseFunctions, filter);

  const pick = (value: ExpertiseFilterId) => {
    setFilter(value);
    setAnnouncement(
      expertiseCountAnnouncement(filterExpertise(expertiseFunctions, value).length),
    );
    const qs = serializeExpertiseFilter(value);
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  return (
    <>
      <SectionHeader
        eyebrow={talentExpertise.eyebrow}
        heading={talentExpertise.heading}
        headingId="expertise-heading"
        aside={
          <SegmentedControl
            options={expertiseFilters.map((f) => ({ value: f.id, label: f.label }))}
            value={filter}
            onChange={pick}
            label={talentExpertise.filterLabel}
            layoutId="talent-expertise-filter"
            variant="contained"
          />
        }
      />
      <p aria-live="polite" className="sr-only">
        {announcement}
      </p>
      <ul className="m-0 mt-10 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2 xl:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((fn) => (
            <m.li
              key={fn.title}
              layout={!reduced}
              initial={reduced ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduced ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, scale: 0.96 }}
              transition={reduced ? { duration: 0 } : softSpring}
              className="h-auto"
            >
              <ExpertiseCard fn={fn} />
            </m.li>
          ))}
        </AnimatePresence>
      </ul>
    </>
  );
}
