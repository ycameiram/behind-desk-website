"use client";

import { Icon } from "@/components/ui/icon";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { ToggleChip } from "@/components/ui/toggle-chip";
import { automationFinder } from "@/content/automation";
import {
  finderHours,
  finderTaskIds,
  finderTasks,
  finderTools,
  type FinderHoursIndex,
  type FinderState,
  type FinderTaskId,
  type FinderTool,
} from "@/lib/automation-finder";

type FinderFormProps = {
  state: FinderState;
  onToggleTask: (id: FinderTaskId) => void;
  onHours: (index: FinderHoursIndex) => void;
  onToggleTool: (tool: FinderTool) => void;
};

const hourOptions = finderHours.map((h, i) => ({ value: String(i), label: h.label }));

function Legend({ legend, hint }: { legend: string; hint: string }) {
  return (
    <>
      <legend className="mb-1 p-0 text-[17px] font-bold text-navy">{legend}</legend>
      <p className="m-0 mb-3.5 text-sm text-muted">{hint}</p>
    </>
  );
}

/**
 * Left card of the finder: three fieldsets with legends — task chips
 * (multi-select), weekly hours (single choice) and tools (multi-select).
 */
export function FinderForm({ state, onToggleTask, onHours, onToggleTool }: FinderFormProps) {
  const { tasks, hours, tools, taskIcons, selectedIcon } = automationFinder;
  return (
    <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-[30px] rounded-[18px] border border-line bg-white p-5 sm:p-[34px]">
      <fieldset className="m-0 border-0 p-0">
        <Legend {...tasks} />
        <div className="flex flex-wrap gap-2">
          {finderTaskIds.map((id) => {
            const pressed = state.tasks.includes(id);
            return (
              <ToggleChip
                key={id}
                pressed={pressed}
                onToggle={() => onToggleTask(id)}
                icon={
                  <Icon
                    icon={pressed ? selectedIcon : taskIcons[id]}
                    size="sm"
                    weight={pressed ? "bold" : "duotone"}
                    className={pressed ? "text-gold" : "text-navy"}
                  />
                }
              >
                {finderTasks[id].label}
              </ToggleChip>
            );
          })}
        </div>
      </fieldset>
      <fieldset className="m-0 border-0 p-0">
        <Legend {...hours} />
        <SegmentedControl
          options={hourOptions}
          value={String(state.hours)}
          onChange={(v) => onHours(Number(v) as FinderHoursIndex)}
          label={hours.legend}
          layoutId="automation-finder-hours"
          className="grid grid-cols-4 gap-2"
          buttonClassName="px-1.5 py-3 text-[15px]"
        />
      </fieldset>
      <fieldset className="m-0 border-0 p-0">
        <Legend {...tools} />
        <div className="flex flex-wrap gap-2">
          {finderTools.map((tool) => (
            <ToggleChip
              key={tool}
              shape="tag"
              pressed={state.tools.includes(tool)}
              onToggle={() => onToggleTool(tool)}
            >
              {tool}
            </ToggleChip>
          ))}
        </div>
      </fieldset>
    </div>
  );
}
