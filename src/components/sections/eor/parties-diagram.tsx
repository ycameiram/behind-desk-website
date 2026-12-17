"use client";

import { m } from "motion/react";
import type { ReactNode } from "react";

import { drawInTurnVariants, viewportOnce } from "@/lib/motion";

/**
 * The three cards with gold links drawn between them: across on wide
 * screens, down on phones. The links draw once as the row comes into view.
 */
export function PartiesDiagram({ cards }: { cards: readonly ReactNode[] }) {
  return (
    <m.ul
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className="mt-12 grid gap-6 lg:grid-cols-3"
    >
      {cards.map((card, i) => (
        <li key={i} className="relative">
          {card}
          {i < cards.length - 1 && (
            <>
              <m.span
                aria-hidden="true"
                variants={drawInTurnVariants}
                custom={0.15 + i * 0.35}
                className="absolute top-1/2 left-full h-1.5 w-6 bg-gold max-lg:hidden"
              />
              <span
                aria-hidden="true"
                className="absolute top-full left-1/2 h-6 w-1.5 -translate-x-1/2 bg-gold lg:hidden"
              />
            </>
          )}
        </li>
      ))}
    </m.ul>
  );
}
