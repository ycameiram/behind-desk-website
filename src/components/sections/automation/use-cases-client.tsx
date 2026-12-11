"use client";

import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { useState } from "react";

import { Icon } from "@/components/ui/icon";
import { ScrollFadeRow } from "@/components/ui/scroll-fade-row";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { automationUseCases, type UseCaseTeamId } from "@/content/automation";
import { softSpring } from "@/lib/motion";

const options = automationUseCases.teams.map((team) => ({ value: team.id, label: team.label }));

/**
 * P6 — Use-case tabs: a segmented team picker (scrolls sideways on narrow
 * screens) and four numbered cards that swap with popLayout + softSpring;
 * Healthcare and Financial advisers add a shield compliance note.
 */
export function UseCasesClient() {
  const reduced = useReducedMotion();
  const [teamId, setTeamId] = useState<UseCaseTeamId>(automationUseCases.teams[0].id);
  const team = automationUseCases.teams.find((t) => t.id === teamId) ?? automationUseCases.teams[0];
  const note = "note" in team ? team.note : undefined;

  return (
    <>
      <ScrollFadeRow className="-mx-5 mt-8 px-5 md:mx-0 md:px-0">
        <SegmentedControl
          options={options}
          value={teamId}
          onChange={setTeamId}
          label={automationUseCases.groupLabel}
          layoutId="automation-use-case-team"
          variant="contained"
          className="w-max flex-nowrap bg-paper md:w-fit md:max-w-full md:flex-wrap"
          buttonClassName="whitespace-nowrap px-4"
        />
      </ScrollFadeRow>
      <ul className="m-0 mt-5 grid list-none grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-4 p-0">
        <AnimatePresence mode="popLayout" initial={false}>
          {team.cases.map((useCase, i) => (
            <m.li
              key={`${team.id}-${useCase.title}`}
              layout={!reduced}
              initial={reduced ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={
                reduced ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, scale: 0.96 }
              }
              transition={reduced ? { duration: 0 } : softSpring}
            >
              <div className="flex h-full tile-lift flex-col gap-2.5 rounded-card border border-line bg-white p-6">
                <span className="font-serif text-[15px] font-semibold text-gold-text">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="m-0 font-sans text-[17px] leading-[1.3] font-bold text-navy">
                  {useCase.title}
                </h3>
                <p className="m-0 text-[15px] leading-[1.55] text-body">{useCase.text}</p>
              </div>
            </m.li>
          ))}
        </AnimatePresence>
      </ul>
      {note && (
        <p className="m-0 mt-4 flex gap-2 text-sm text-muted">
          <Icon
            icon={automationUseCases.noteIcon}
            size="md"
            weight="duotone"
            className="mt-px size-[18px] text-navy"
          />
          {note}
        </p>
      )}
    </>
  );
}
