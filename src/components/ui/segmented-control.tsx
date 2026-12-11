"use client";

import { m, useReducedMotion } from "motion/react";

import { spring } from "@/lib/motion";
import { cn } from "@/lib/utils";

export type SegmentedOption<T extends string> = {
  value: T;
  label: string;
};

type SegmentedControlProps<T extends string> = {
  options: readonly SegmentedOption<T>[];
  /** null = nothing selected (e.g. a custom value elsewhere is active). */
  value: T | null;
  onChange: (value: T) => void;
  /** Accessible name for the group. */
  label: string;
  /** Unique per instance so the indicator never flies between controls. */
  layoutId: string;
  /**
   * light:     freestanding bordered buttons on white (calculator, comparison).
   * contained: pill group in a white bordered panel (Talent expertise filter).
   * navy:      pill group on a navy panel, matching the roadmap tablist's look.
   */
  variant?: "light" | "contained" | "navy";
  /** Wrapper layout (e.g. grid columns). */
  className?: string;
  /** Extra button classes (text size / padding per use). */
  buttonClassName?: string;
};

/**
 * Selection-style control: toggle buttons with aria-pressed and one sliding
 * indicator (layoutId) behind the selected option. The selected state is
 * painted by the indicator, so the static look matches a plain filled button;
 * reduced motion snaps instead of sliding. For true tab panels keep real
 * tablist semantics (the roadmap) — this is for filters and value pickers.
 */
export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  label,
  layoutId,
  variant = "light",
  className,
  buttonClassName,
}: SegmentedControlProps<T>) {
  const reduced = useReducedMotion();

  const wrap = {
    light: "",
    contained: "flex flex-wrap gap-1 rounded-tile border border-line bg-white p-[5px]",
    navy: "flex flex-wrap gap-1 rounded-tile border border-navy-border bg-navy-panel p-[5px]",
  }[variant];

  const buttonFor = (pressed: boolean) =>
    ({
      light: cn(
        "rounded-button border-[1.5px]",
        pressed ? "border-navy text-white" : "border-line-chip bg-white text-navy hover:border-navy",
      ),
      contained: cn(
        "rounded-[9px] px-4 py-[11px] text-sm",
        pressed ? "text-white" : "text-body hover:text-navy",
      ),
      navy: cn(
        "rounded-[9px] px-[18px] py-3 text-[15px]",
        pressed ? "text-navy-deep" : "text-on-navy-soft hover:text-white",
      ),
    })[variant];

  const indicator = {
    light: "rounded-button bg-navy",
    contained: "rounded-[9px] bg-navy",
    navy: "rounded-[9px] bg-gold",
  }[variant];

  return (
    <div role="group" aria-label={label} className={cn(wrap, className)}>
      {options.map((option) => {
        const pressed = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={pressed}
            onClick={() => onChange(option.value)}
            className={cn(
              "relative min-h-11 cursor-pointer font-semibold transition-colors duration-200",
              buttonFor(pressed),
              buttonClassName,
            )}
          >
            {pressed && (
              <m.span
                aria-hidden="true"
                layoutId={layoutId}
                transition={reduced ? { duration: 0 } : spring}
                className={cn("absolute inset-0", indicator)}
              />
            )}
            <span className="relative z-10">{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}
