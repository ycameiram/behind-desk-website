"use client";

import { m, useReducedMotion } from "motion/react";
import Image from "next/image";
import type { Variants } from "motion/react";

import { Icon } from "@/components/ui/icon";
import { siteConfig } from "@/config/site";
import { eorOverview } from "@/content/eor";
import { tween, viewportOnce } from "@/lib/motion";
import { cn } from "@/lib/utils";

/* Always motion elements (the server inlines the hidden styles); reduced
   motion swaps to zero-duration variants, as in components/motion/reveal. */
const nodeVariants = (reduced: boolean): Variants => ({
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: reduced ? { duration: 0 } : tween(0.5) },
});

const lineVariants = (reduced: boolean): Variants => ({
  hidden: { scale: 0 },
  visible: { scale: 1, transition: reduced ? { duration: 0 } : tween(0.6) },
});

const fadeVariants = (reduced: boolean): Variants => ({
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: reduced ? { duration: 0 } : { ...tween(0.5), delay: 0.3 } },
});

const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

function Connector({ label, reduced }: { label: string; reduced: boolean }) {
  return (
    <div className="px-1.5 py-2 text-center text-xs leading-[1.3] font-semibold text-gold-text md:py-0">
      <m.div
        variants={lineVariants(reduced)}
        className="mx-auto mb-2 h-[34px] w-0.5 origin-top bg-gold md:h-0.5 md:w-full md:origin-left"
      />
      <m.span variants={fadeVariants(reduced)} className="block">
        {label}
      </m.span>
    </div>
  );
}

/**
 * E3 — "How the arrangement works" diagram (HTML/CSS, no images): three
 * nodes joined by gold connectors that draw in on reveal, with the dashed
 * "you direct the work" bracket underneath. Vertical below md.
 */
export function EorDiagram() {
  const reduced = !!useReducedMotion();
  const d = eorOverview.diagram;
  const nv = nodeVariants(reduced);

  return (
    <figure aria-label={d.figureLabel} className="m-0">
      <m.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={stagger}
        className="mt-7 grid grid-cols-1 items-center md:grid-cols-[minmax(0,1fr)_90px_minmax(0,1fr)_90px_minmax(0,1fr)]"
      >
        <m.div
          variants={nv}
          className="rounded-tile border border-line bg-white p-5 text-center"
        >
          <Icon icon={d.nodes[0].icon} size="xl" weight="duotone" className="inline-block text-navy" />
          <div className="mt-2.5 text-base font-bold text-navy">{d.nodes[0].title}</div>
          <div className="mt-1 text-[13px] text-muted">{d.nodes[0].sub}</div>
        </m.div>

        <Connector label={d.connectors[0]} reduced={reduced} />

        <m.div variants={nv} className="rounded-tile bg-navy p-5 text-center text-white">
          <Image
            src={siteConfig.logoLight}
            alt=""
            width={120}
            height={30}
            className="mx-auto h-[30px] w-auto"
          />
          <div className="mt-2.5 text-base font-bold">{d.nodes[1].title}</div>
          <div className="mt-1 text-[13px] text-on-navy-muted">{d.nodes[1].sub}</div>
        </m.div>

        <Connector label={d.connectors[1]} reduced={reduced} />

        <m.div
          variants={nv}
          className="rounded-tile border border-line bg-white p-5 text-center"
        >
          <Icon icon={d.nodes[2].icon} size="xl" weight="duotone" className="inline-block text-navy" />
          <div className="mt-2.5 text-base font-bold text-navy">{d.nodes[2].title}</div>
          <div className="mt-1 text-[13px] text-muted">{d.nodes[2].sub}</div>
        </m.div>

        {/* Dashed bracket from the first node to the last (desktop only). */}
        <m.div
          aria-hidden="true"
          variants={fadeVariants(reduced)}
          className="col-span-full hidden h-[34px] rounded-b-card-sm border-2 border-t-0 border-dashed border-gold md:mx-[calc(10%-10px)] md:block"
        />
        <m.div
          variants={fadeVariants(reduced)}
          className={cn(
            "col-span-full text-center text-sm font-semibold text-navy",
            "max-md:mt-4 max-md:rounded-card-sm max-md:border-2 max-md:border-dashed max-md:border-gold max-md:px-4 max-md:py-3",
            "md:mt-3",
          )}
        >
          {d.bracketLabel}
        </m.div>
      </m.div>
      <p className="mt-[22px] mb-0 text-center text-[13px] text-muted">{d.counselNote}</p>
    </figure>
  );
}
