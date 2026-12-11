"use client";

import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type ToggleChipProps = {
  pressed: boolean;
  onToggle: () => void;
  children: ReactNode;
  /** Leading icon (already sized); swapped by the caller when pressed. */
  icon?: ReactNode;
  /** pill: rounded-full 14px (finder tasks). tag: 8px radius 13px (finder tools). */
  shape?: "pill" | "tag";
};

/**
 * Multi-select toggle button (aria-pressed) on light surfaces: white with a
 * line-chip border, navy fill when pressed. Colour changes over 200ms and
 * the press scales to 0.97 (both off under reduced motion). 44px tall.
 */
export function ToggleChip({ pressed, onToggle, children, icon, shape = "pill" }: ToggleChipProps) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onToggle}
      className={cn(
        "inline-flex min-h-11 cursor-pointer items-center gap-2 border-[1.5px] font-semibold transition-[color,background-color,border-color,transform] duration-200 active:scale-[0.97] motion-reduce:transition-none motion-reduce:active:scale-100",
        shape === "pill"
          ? "rounded-full px-[15px] py-[9px] text-sm"
          : "rounded-button px-[13px] py-2 text-[13px]",
        pressed
          ? "border-navy bg-navy text-white"
          : "border-line-chip bg-white text-navy hover:border-navy",
      )}
    >
      {icon}
      {children}
    </button>
  );
}
