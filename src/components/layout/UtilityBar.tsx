import { connection } from "next/server";
import { Suspense } from "react";

import { Container } from "@/components/layout/Container";
import { siteConfig } from "@/config/site";
import { getActiveSeasonalMessage } from "@/lib/seasonal";

/** Shown whenever no seasonal message is active (SPEC Slice G1, verbatim). */
const DEFAULT_LINE =
  "Philippine Employer of Record, specialist talent and automation for international businesses";

/**
 * Utility bar (SPEC Slice G1): navy-deep, 13px, not sticky. Replaces the old
 * SeasonalBanner strip. The seasonal check runs per request in Asia/Manila
 * time via `connection()` so the message flips exactly at start/end while the
 * rest of the bar stays in the prerendered shell.
 */
export function UtilityBar() {
  return (
    // A named region so the bar sits inside a landmark (axe: region).
    <section
      aria-label="Service information"
      className="bg-navy-deep text-[13px] text-on-navy-soft print:hidden"
    >
      <Container className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-2.5">
        <span className="max-md:mx-auto max-md:text-center">
          <Suspense fallback={DEFAULT_LINE}>
            <SeasonalSlot />
          </Suspense>
        </span>
        <span className="hidden items-center gap-[22px] md:flex">
          <a href={`mailto:${siteConfig.email}`} className="text-white no-underline">
            {siteConfig.email}
          </a>
          <span className="text-on-navy-dim">
            Serving {siteConfig.servedCountries.map((c) => c.code).join(" · ")}
          </span>
        </span>
      </Container>
    </section>
  );
}

async function SeasonalSlot() {
  await connection();
  const active = getActiveSeasonalMessage(new Date());
  if (!active) return DEFAULT_LINE;
  return (
    // Streams in after the shell; @starting-style fades it in (CSS only).
    <span className="text-cream opacity-100 transition-opacity duration-500 starting:opacity-0 motion-reduce:transition-none">
      <span aria-hidden="true" className="text-gold">
        ✦
      </span>
      &nbsp; {active.message}
    </span>
  );
}
