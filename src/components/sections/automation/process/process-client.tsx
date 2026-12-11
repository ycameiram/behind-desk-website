"use client";

import { AnimatePresence, m, useReducedMotion, type Variants } from "motion/react";
import { useSearchParams } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { automationProcessSection as copy } from "@/content/automation";
import { automationStages, phaseIndex } from "@/content/automation-process";
import { parseStageParam } from "@/lib/automation-process-params";
import { ease } from "@/lib/motion";

import { PhaseBar } from "./phase-bar";
import { StageDetail } from "./stage-detail";
import { StageList } from "./stage-list";
import { StagePills } from "./stage-pills";

const total = automationStages.length;

/** Directional slide (12px) + crossfade between stages. */
const slide: Variants = {
  enter: (dir: number) => ({ opacity: 0, x: dir * 12 }),
  center: { opacity: 1, x: 0, transition: { duration: 0.3, ease } },
  exit: (dir: number) => ({ opacity: 0, x: dir * -12, transition: { duration: 0.18, ease } }),
};

/**
 * P7 — Process explorer (AutoProcess.dc.html): phase bar, stage list (pills
 * below lg) and the white detail card with Back / Next. Opens on stage 3,
 * or on ?stage=n when the link carries one.
 */
export function ProcessClient() {
  const searchParams = useSearchParams();
  const reduced = useReducedMotion();
  const [[index, dir], setStage] = useState<[number, number]>(() => {
    const fromUrl = parseStageParam(new URLSearchParams(searchParams), total);
    return [(fromUrl ?? copy.initialStage) - 1, 0];
  });
  const select = (next: number) => setStage([next, next > index ? 1 : -1]);
  const stage = automationStages[index] ?? automationStages[0]!;

  return (
    <>
      <div className="mt-11">
        <PhaseBar current={phaseIndex(stage.phase)} />
      </div>
      <div className="mt-5 flex flex-wrap items-stretch gap-5">
        <StageList current={index} onSelect={select} label={copy.stageListLabel} />
        <div className="flex min-w-0 flex-[1_1_560px] flex-col gap-4">
          <StagePills current={index} onSelect={select} label={copy.stageListLabel} />
          <div className="flex flex-1 flex-col gap-[22px] rounded-[18px] bg-white p-5 text-ink [--focus-ring:var(--color-gold-text)] sm:p-9">
            <div className="overflow-hidden">
              <AnimatePresence mode="wait" initial={false} custom={dir}>
                <m.div
                  key={index}
                  custom={dir}
                  variants={reduced ? undefined : slide}
                  initial={reduced ? false : "enter"}
                  animate="center"
                  exit={reduced ? undefined : "exit"}
                >
                  <StageDetail stage={stage} number={index + 1} total={total} />
                </m.div>
              </AnimatePresence>
            </div>
            <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-line-soft pt-[18px]">
              <div className="flex gap-2.5">
                <button
                  type="button"
                  disabled={index === 0}
                  onClick={() => select(index - 1)}
                  className="min-h-11 cursor-pointer rounded-button border border-line-cool bg-white px-[18px] text-[15px] font-semibold text-navy hover:border-navy disabled:cursor-default disabled:opacity-40 disabled:hover:border-line-cool"
                >
                  {copy.back}
                </button>
                <Button
                  disabled={index === total - 1}
                  onClick={() => select(index + 1)}
                  className="min-h-11 px-5 text-[15px] disabled:opacity-40"
                >
                  {copy.next}
                </Button>
              </div>
              <a
                href={copy.startLink.href}
                className="text-[15px] font-semibold text-navy underline underline-offset-4 hover:text-gold-text"
              >
                {copy.startLink.label}
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
