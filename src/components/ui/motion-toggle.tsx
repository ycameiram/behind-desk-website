"use client";

import { PauseIcon, PlayIcon } from "@phosphor-icons/react/dist/ssr";

import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

type MotionToggleProps = {
  paused: boolean;
  onToggle: () => void;
  /** Visible label while the animation runs, e.g. "Pause animation". */
  pauseLabel: string;
  /** Visible label while paused, e.g. "Play animation". */
  playLabel: string;
  /** Hide the text below sm (icon + accessible name only). */
  compact?: boolean;
  className?: string;
};

/**
 * Pause/play control for continuous animations (WCAG 2.2.2). On navy
 * surfaces: on-navy text, navy-line border, gold focus ring from the
 * surface. 44px tall touch target. The label always names the next action.
 */
export function MotionToggle({
  paused,
  onToggle,
  pauseLabel,
  playLabel,
  compact = false,
  className,
}: MotionToggleProps) {
  const label = paused ? playLabel : pauseLabel;
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={compact ? label : undefined}
      className={cn(
        "inline-flex min-h-11 min-w-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border border-navy-line bg-transparent px-3.5 text-xs font-semibold text-on-navy-body transition-colors duration-200 hover:border-gold hover:text-white motion-reduce:transition-none",
        className,
      )}
    >
      <Icon icon={paused ? PlayIcon : PauseIcon} size="sm" weight="bold" />
      <span className={compact ? "max-sm:sr-only" : undefined}>{label}</span>
    </button>
  );
}
