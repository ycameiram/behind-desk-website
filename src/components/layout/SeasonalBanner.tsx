import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";

import { Container } from "@/components/layout/Container";
import { getActiveSeasonalMessage } from "@/lib/seasonal";

/**
 * Seasonal banner driven by src/config/seasonal.ts, evaluated per request in
 * Asia/Manila time. `connection()` defers the date check to request time so
 * the banner flips exactly at start/end; the rest of the page stays in the
 * prerendered static shell (Cache Components). Renders nothing when inactive.
 */
export function SeasonalBanner() {
  return (
    <Suspense fallback={null}>
      <ActiveSeasonalBanner />
    </Suspense>
  );
}

async function ActiveSeasonalBanner() {
  await connection();
  const active = getActiveSeasonalMessage(new Date());
  if (!active) return null;

  return (
    <aside aria-label="Announcement" className="surface-navy text-sm">
      <Container className="py-2.5 text-center">
        {active.href ? (
          <Link href={active.href} className="underline underline-offset-4">
            {active.message}
          </Link>
        ) : (
          <p>{active.message}</p>
        )}
      </Container>
    </aside>
  );
}
