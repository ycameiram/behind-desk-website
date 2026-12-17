import { connection } from "next/server";
import { Suspense } from "react";

import { Container } from "@/components/layout/Container";
import { siteConfig } from "@/config/site";
import { getActiveSeasonalMessage } from "@/lib/seasonal";

/** Shown whenever no seasonal message is active: the service-area line. */
const DEFAULT_LINE = siteConfig.coverageLine;

/**
 * Utility bar: navy-deep, 14px, not sticky. The seasonal check runs per request in Asia/Manila
 * time via `connection()` so the message flips exactly at start/end while the
 * rest of the bar stays in the prerendered shell.
 */
export function UtilityBar() {
  return (
    // A named region so the bar sits inside a landmark (axe: region).
    <section
      aria-label="Service information"
      className="bg-navy-deep text-sm leading-[1.45] text-on-navy-body print:hidden"
    >
      <Container className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-2.5">
        <span>
          <Suspense fallback={DEFAULT_LINE}>
            <SeasonalSlot />
          </Suspense>
        </span>
        <a href={`mailto:${siteConfig.email}`} className="text-white no-underline max-nav:hidden">
          {siteConfig.email}
        </a>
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
    <span className="text-cream opacity-100 transition-opacity duration-500 motion-reduce:transition-none starting:opacity-0">
      <span aria-hidden="true" className="text-gold">
        ✦
      </span>
      &nbsp; {active.message}
    </span>
  );
}
