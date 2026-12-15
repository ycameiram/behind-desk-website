"use client";

import { BuildingsIcon, LightningIcon, UsersThreeIcon } from "@phosphor-icons/react/dist/ssr";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";

import { Container } from "@/components/layout/Container";
import { ArrowLabel } from "@/components/ui/arrow-label";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { siteConfig } from "@/config/site";
import {
  roadmapDefaults,
  roadmapMobileTabLabels,
  roadmapPaths,
  roadmapPhases,
  roadmapTabs,
  type RoadmapPathId,
} from "@/content/roadmap";
import { spring, tween } from "@/lib/motion";
import { cn } from "@/lib/utils";

import { RoadmapStepDetails } from "./roadmap-details";
import { RoadmapMobile } from "./roadmap-mobile";
import { RoadmapStepper } from "./roadmap-stepper";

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
  eyebrow?: string;
  heading?: string;
  intro?: string;
};

/**
 * Roadmap (reusable, client): five steps per pathway. Service tabs (one
 * ARIA tablist, arrow keys, gold layoutId pill) switch the pathway. Desktop
 * shows every step with its description on an animated track, plus the
 * who-does-what panel for the selected step; mobile shows a vertical
 * timeline whose steps open in place. See roadmap-stepper / roadmap-mobile.
 */
export function Roadmap({
  path: initialPath = "eor",
  showTabs = true,
  eyebrow = roadmapDefaults.eyebrow,
  heading = roadmapDefaults.heading,
  intro = roadmapDefaults.intro,
}: RoadmapProps) {
  const [path, setPath] = useState<RoadmapPathId>(initialPath);
  const [nav, setNav] = useState({ step: 0, dir: 1 });
  const reduced = useReducedMotion();
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const steps = roadmapPaths[path];
  const n = steps.length;
  const step = Math.min(nav.step, n - 1);
  const current = steps[step]!;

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
    const keys: Record<string, RoadmapPathId | undefined> = {
      ArrowRight: ids[(i + 1) % ids.length],
      ArrowDown: ids[(i + 1) % ids.length],
      ArrowLeft: ids[(i - 1 + ids.length) % ids.length],
      ArrowUp: ids[(i - 1 + ids.length) % ids.length],
      Home: ids[0],
      End: ids[ids.length - 1],
    };
    const next = keys[e.key];
    if (next) {
      e.preventDefault();
      pickPath(next);
      tabRefs.current[next]?.focus();
    }
  };

  return (
    <section className="bg-navy-deep py-12 text-white [--focus-ring:var(--color-gold)] md:py-26">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-7">
          <div className="min-w-0 flex-[1_1_520px]">
            <p className="mb-4 eyebrow text-gold">{eyebrow}</p>
            <h2 className="text-balance text-white">{heading}</h2>
            <p className="mt-[18px] max-w-[560px] text-[17px] leading-[1.6] text-on-navy-muted">
              {intro}
            </p>
          </div>

          {showTabs && (
            <div
              role="tablist"
              aria-label="Choose a service"
              onKeyDown={onTablistKeyDown}
              className="flex w-full flex-wrap gap-1 rounded-tile border border-navy-border bg-navy-panel p-[5px] md:w-auto"
            >
              {roadmapTabs.map((tab) => {
                const active = tab.id === path;
                return (
                  <button
                    key={tab.id}
                    id={`roadmap-tab-${tab.id}`}
                    ref={(el) => {
                      tabRefs.current[tab.id] = el;
                    }}
                    role="tab"
                    aria-selected={active}
                    aria-controls="roadmap-panel"
                    tabIndex={active ? 0 : -1}
                    onClick={() => pickPath(tab.id)}
                    className={cn(
                      "relative flex min-h-11 flex-1 items-center justify-center gap-[9px] rounded-[9px] px-3 py-3 text-sm font-semibold md:flex-none md:px-[18px] md:text-[15px]",
                      active ? "text-navy-deep" : "text-on-navy-soft hover:text-white",
                    )}
                  >
                    {active && (
                      <m.span
                        layoutId="roadmap-tab-bg"
                        transition={reduced ? { duration: 0 } : spring}
                        aria-hidden="true"
                        className="absolute inset-0 rounded-[9px] bg-gold"
                      />
                    )}
                    <span className="relative flex items-center gap-[9px]">
                      <Icon
                        icon={tabIcons[tab.id]}
                        size="sm"
                        weight="duotone"
                        className={active ? "text-navy" : "text-gold"}
                      />
                      <span className="md:hidden">{roadmapMobileTabLabels[tab.id]}</span>
                      <span className="hidden md:inline">{tab.label}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div
          id="roadmap-panel"
          role={showTabs ? "tabpanel" : undefined}
          aria-labelledby={showTabs ? `roadmap-tab-${path}` : undefined}
        >
          {/* Keyed by pathway: switching service replays the entrance. */}
          <div key={path}>
            <RoadmapStepper steps={steps} step={step} onSelect={goTo} />
            <RoadmapMobile steps={steps} step={step} onSelect={goTo} />
          </div>

          <div
            aria-live="polite"
            className="mt-11 hidden overflow-hidden rounded-card-sm bg-white p-10 text-ink md:block"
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
                  <h3 className="mt-3 text-[34px] text-navy">{current.title}</h3>
                  <p className="mt-3.5 text-[17px] leading-[1.6] text-body">
                    {current.description}
                  </p>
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
                <RoadmapStepDetails step={current} columns />
              </m.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="mt-[22px] flex flex-wrap gap-3 text-sm">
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
