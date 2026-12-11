"use client";

import {
  BuildingsIcon,
  CheckIcon,
  LightningIcon,
  ShieldCheckIcon,
  UsersThreeIcon,
} from "@phosphor-icons/react/dist/ssr";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";

import { Container } from "@/components/layout/Container";
import { ArrowLabel } from "@/components/ui/arrow-label";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import {
  roadmapDefaults,
  roadmapGenericSteps,
  roadmapMobileTabLabels,
  roadmapPaths,
  roadmapPhases,
  roadmapTabs,
  type RoadmapPathId,
} from "@/content/roadmap";
import { siteConfig } from "@/config/site";
import { spring, tween } from "@/lib/motion";
import { cn } from "@/lib/utils";

const tabIcons = { eor: BuildingsIcon, talent: UsersThreeIcon, auto: LightningIcon } as const;

/** Detail panel crossfade: slides 12px in the direction of travel. */
const panelVariants = {
  enter: (dir: number) => ({ opacity: 0, x: 12 * dir }),
  center: { opacity: 1, x: 0 },
  exit: (dir: number) => ({ opacity: 0, x: -12 * dir }),
};

type RoadmapProps = {
  path?: RoadmapPathId;
  showTabs?: boolean;
  heading?: string;
  intro?: string;
};

/**
 * Slice H7 — Roadmap (reusable, client). Desktop: segmented tabs (layoutId
 * gold background), phase row, horizontal stepper with an animated gold
 * progress line, and a three-column detail panel (AnimatePresence popLayout,
 * slides 12px in the direction of travel). Mobile: the generic vertical
 * stepper from Mobile.dc.html, the pathway switcher, then the detail panel.
 * Tabs implement the ARIA tablist pattern with arrow keys; step buttons and
 * Next/Back all work by keyboard.
 */
export function Roadmap({
  path: initialPath = "eor",
  showTabs = true,
  heading = roadmapDefaults.heading,
  intro = roadmapDefaults.intro,
}: RoadmapProps) {
  const [path, setPath] = useState<RoadmapPathId>(initialPath);
  const [nav, setNav] = useState({ step: 0, dir: 1 });
  const step = nav.step;
  const reduced = useReducedMotion();
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const steps = roadmapPaths[path];
  const n = steps.length;
  const current = steps[Math.min(step, n - 1)];
  const colW = 100 / n;

  const goTo = (next: number) => {
    const clamped = Math.max(0, Math.min(n - 1, next));
    setNav({ step: clamped, dir: clamped >= step ? 1 : -1 });
  };

  const pickPath = (id: RoadmapPathId) => {
    if (id === path) return;
    setPath(id);
    setNav({ step: 0, dir: 1 });
  };

  const onTablistKeyDown = (e: React.KeyboardEvent) => {
    const ids = roadmapTabs.map((t) => t.id);
    const i = ids.indexOf(path);
    let next: RoadmapPathId | undefined;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = ids[(i + 1) % ids.length];
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp")
      next = ids[(i - 1 + ids.length) % ids.length];
    else if (e.key === "Home") next = ids[0];
    else if (e.key === "End") next = ids[ids.length - 1];
    if (next) {
      e.preventDefault();
      pickPath(next);
      tabRefs.current[next]?.focus();
    }
  };

  return (
    <section className="bg-navy-deep py-12 text-white [--focus-ring:var(--color-gold)] md:py-26">
      <Container>
        {/* Header row */}
        <div className="flex flex-wrap items-end justify-between gap-7">
          <div className="min-w-0 flex-[1_1_520px]">
            <p className="eyebrow mb-4 text-gold">HOW IT WORKS</p>
            <h2 className="text-white">{heading}</h2>
            <p className="mt-[18px] max-w-[560px] text-[17px] leading-[1.6] text-on-navy-muted">
              {intro}
            </p>
          </div>

          {showTabs && (
            <div
              role="tablist"
              aria-label="Choose a service"
              onKeyDown={onTablistKeyDown}
              className="hidden flex-wrap gap-1 rounded-tile border border-navy-border bg-navy-panel p-[5px] md:flex"
            >
              {roadmapTabs.map((tab) => {
                const active = tab.id === path;
                const TabIcon = tabIcons[tab.id];
                return (
                  <button
                    key={tab.id}
                    ref={(el) => {
                      tabRefs.current[tab.id] = el;
                    }}
                    role="tab"
                    aria-selected={active}
                    aria-controls="roadmap-panel"
                    tabIndex={active ? 0 : -1}
                    onClick={() => pickPath(tab.id)}
                    className={cn(
                      "relative flex min-h-11 items-center gap-[9px] rounded-[9px] px-[18px] py-3 text-[15px] font-semibold",
                      active ? "text-navy-deep" : "text-on-navy-soft",
                    )}
                  >
                    {active && (
                      <m.span
                        layoutId="roadmap-tab-bg"
                        transition={spring}
                        aria-hidden="true"
                        className="absolute inset-0 rounded-[9px] bg-gold"
                      />
                    )}
                    <span className="relative flex items-center gap-[9px]">
                      <Icon
                        icon={TabIcon}
                        size="sm"
                        weight="duotone"
                        className={active ? "text-navy" : "text-gold"}
                      />
                      {tab.label}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Desktop: phase row + horizontal stepper */}
        <div className="mt-14 hidden md:block">
          <div
            className="grid gap-x-2"
            style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}
          >
            {roadmapPhases.map((label, p) => {
              const span = steps.filter((s) => s.phase === p).length;
              const active = current.phase === p;
              return (
                <div
                  key={label}
                  style={{ gridColumn: `span ${span}` }}
                  className={cn(
                    "border-t-2 pt-3 text-xs font-semibold tracking-[0.14em]",
                    active ? "border-gold text-gold" : "border-navy-line text-on-navy-dim",
                  )}
                >
                  {label}
                </div>
              );
            })}
          </div>

          <ol
            className="relative mt-7 grid list-none gap-x-2 p-0"
            style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}
          >
            <li
              aria-hidden="true"
              className="absolute top-[25px] h-0.5 bg-navy-line"
              style={{ left: `${colW / 2}%`, width: `${100 - colW}%` }}
            />
            <m.li
              aria-hidden="true"
              className="absolute top-[25px] h-0.5 bg-gold"
              style={{ left: `${colW / 2}%` }}
              initial={false}
              animate={{ width: `${((100 - colW) * step) / (n - 1)}%` }}
              transition={reduced ? { duration: 0 } : spring}
            />
            {steps.map((s, i) => {
              const done = i < step;
              const active = i === step;
              return (
                <li key={s.title} className="relative flex justify-center">
                  <button
                    onClick={() => goTo(i)}
                    aria-current={active ? "step" : undefined}
                    className="flex w-full flex-col items-center gap-3.5 transition-transform duration-150 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                  >
                    <span className="sr-only">Step</span>
                    <m.span
                      initial={false}
                      animate={{ scale: active ? 1.08 : 1 }}
                      transition={reduced ? { duration: 0 } : spring}
                      className={cn(
                        "flex size-[52px] items-center justify-center rounded-full border-2 font-serif text-xl font-semibold",
                        active && "border-gold bg-gold text-navy-deep ring-[6px] ring-gold/[0.18]",
                        done && "border-gold bg-navy text-gold",
                        !active && !done && "border-navy-border-strong bg-navy-deep text-on-navy-muted",
                      )}
                    >
                      {i + 1}
                    </m.span>
                    <span
                      className={cn(
                        "max-w-[130px] text-center text-sm leading-[1.35] font-semibold",
                        active ? "text-white" : done ? "text-cream" : "text-on-navy-dim",
                      )}
                    >
                      {s.title}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Mobile: generic vertical stepper + pathway switcher */}
        <div className="mt-8 md:hidden">
          <ol className="m-0 list-none p-0">
            {roadmapGenericSteps.map((s, i) => (
              <li key={s.title} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <span className="flex size-[38px] flex-none items-center justify-center rounded-full border border-gold font-serif text-base text-gold">
                    {i + 1}
                  </span>
                  {i < roadmapGenericSteps.length - 1 && (
                    <span aria-hidden="true" className="w-px min-h-[22px] flex-1 bg-navy-raised" />
                  )}
                </div>
                <div className="pt-[7px] pb-5">
                  <div className="text-base font-bold">{s.title}</div>
                  <div className="mt-1 text-sm leading-[1.5] text-on-navy-muted">{s.text}</div>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-4 rounded-[6px] border border-navy-border bg-navy p-5">
            <div className="font-serif text-[22px]">Your pathway</div>
            {showTabs && (
              <div
                role="tablist"
                aria-label="Service pathway"
                onKeyDown={onTablistKeyDown}
                className="mt-3.5 flex flex-wrap gap-1.5"
              >
                {roadmapTabs.map((tab) => {
                  const active = tab.id === path;
                  return (
                    <button
                      key={tab.id}
                      role="tab"
                      aria-selected={active}
                      aria-controls="roadmap-panel"
                      tabIndex={active ? 0 : -1}
                      onClick={() => pickPath(tab.id)}
                      className={cn(
                        "min-h-11 rounded-full border px-3.5 py-2.5 text-sm font-semibold",
                        active
                          ? "border-gold bg-gold text-navy-deep"
                          : "border-navy-border-strong bg-transparent text-white",
                      )}
                    >
                      {roadmapMobileTabLabels[tab.id]}
                    </button>
                  );
                })}
              </div>
            )}
            <ol className="m-0 mt-[18px] flex list-none flex-col gap-2 p-0">
              {steps.map((s, i) => {
                const active = i === step;
                return (
                  <li key={s.title}>
                    <button
                      onClick={() => goTo(i)}
                      aria-current={active ? "step" : undefined}
                      className={cn(
                        "w-full rounded-[6px] border bg-navy-raised px-3 py-2.5 text-left text-sm",
                        active ? "border-gold" : "border-transparent",
                      )}
                    >
                      <span className="sr-only">Step </span>
                      <span className="mr-2 font-bold text-gold">{i + 1}</span>
                      {s.title}
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>

        {/* Detail panel */}
        <div
          id="roadmap-panel"
          role="tabpanel"
          aria-live="polite"
          className="mt-6 overflow-hidden rounded-card-sm bg-white p-6 text-ink md:mt-11 md:p-10"
        >
          <AnimatePresence mode="popLayout" initial={false} custom={nav.dir}>
            <m.div
              key={`${path}-${step}`}
              custom={nav.dir}
              variants={reduced ? undefined : panelVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={tween(0.35)}
              className="flex flex-wrap gap-9"
            >
              <div className="min-w-0 flex-[1_1_320px]">
                <div className="text-xs font-semibold tracking-[0.14em] text-gold-text">
                  STEP {step + 1} OF {n} · {roadmapPhases[current.phase]}
                </div>
                <h3 className="mt-3 text-[28px] text-navy md:text-[34px]">{current.title}</h3>
                <p className="mt-3.5 text-[17px] leading-[1.6] text-body">{current.description}</p>
                <div className="mt-7 flex flex-wrap gap-2.5">
                  <Button
                    variant="ghost"
                    size="sm"
                    disabled={step === 0}
                    onClick={() => goTo(step - 1)}
                    className="border border-line-cool bg-white px-[18px] text-navy disabled:opacity-40"
                  >
                    ← Back
                  </Button>
                  <Button
                    size="sm"
                    disabled={step === n - 1}
                    onClick={() => goTo(step + 1)}
                    className="px-5 disabled:opacity-40"
                  >
                    Next step →
                  </Button>
                </div>
              </div>

              <div className="min-w-0 flex-[1_1_220px] border-line-soft md:border-l md:pl-7">
                <div className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] text-muted">
                  <Icon icon={UsersThreeIcon} size="md" weight="duotone" className="text-navy" />
                  WHAT YOU DO
                </div>
                <ul className="m-0 mt-4 flex list-none flex-col gap-3 p-0">
                  {current.you.map((item) => (
                    <li key={item} className="flex gap-2.5 text-[15px] leading-[1.5] text-ink">
                      <Icon
                        icon={CheckIcon}
                        size="sm"
                        weight="bold"
                        className="mt-0.5 flex-none text-navy"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="min-w-0 flex-[1_1_220px] border-line-soft md:border-l md:pl-7">
                <div className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] text-muted">
                  <Icon icon={ShieldCheckIcon} size="md" weight="duotone" className="text-navy" />
                  WHAT WE DO
                </div>
                <ul className="m-0 mt-4 flex list-none flex-col gap-3 p-0">
                  {current.we.map((item) => (
                    <li key={item} className="flex gap-2.5 text-[15px] leading-[1.5] text-ink">
                      <Icon
                        icon={CheckIcon}
                        size="sm"
                        weight="bold"
                        className="mt-0.5 flex-none text-navy"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-[22px] rounded-panel bg-paper px-[18px] py-4">
                  <div className="text-xs font-semibold tracking-[0.14em] text-gold-text">
                    OUTCOME
                  </div>
                  <div className="mt-1.5 text-[15px] leading-[1.45] font-semibold text-navy">
                    {current.outcome}
                  </div>
                </div>
              </div>
            </m.div>
          </AnimatePresence>
        </div>

        {/* Footer line */}
        <div className="mt-[22px] flex flex-wrap justify-between gap-3 text-sm text-on-navy-dim">
          <span>{roadmapDefaults.footerNote}</span>
          <a
            href={siteConfig.calendlyUrl}
            className="group/arrow font-semibold text-white underline underline-offset-4 hover:text-gold"
          >
            <ArrowLabel label={roadmapDefaults.footerCta} />
          </a>
        </div>
      </Container>
    </section>
  );
}
