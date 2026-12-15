"use client";

import { FileTextIcon } from "@phosphor-icons/react/dist/ssr";

import { Icon } from "@/components/ui/icon";

/** Opens the browser's print dialog (print or save as PDF; print styles in globals.css). */
export function PrintButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-line-chip bg-white px-3.5 text-sm font-semibold text-navy transition-colors duration-200 hover:border-gold motion-reduce:transition-none print:hidden"
    >
      <Icon icon={FileTextIcon} size="sm" weight="duotone" />
      {label}
    </button>
  );
}
