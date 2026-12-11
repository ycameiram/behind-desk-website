import { cn } from "@/lib/utils";

/** 3×2 grid of connected tools with "Your data" (navy) in the middle. */
export function IntegrationHub({ cells, hub }: { cells: readonly string[]; hub: string }) {
  return (
    <div className="grid grid-cols-3 gap-1.5 text-center text-[11px] font-semibold text-navy">
      {cells.map((cell) => (
        <span
          key={cell}
          className={cn(
            "rounded-button px-0.5 py-[7px]",
            cell === hub ? "bg-navy text-gold" : "border border-line",
          )}
        >
          {cell}
        </span>
      ))}
    </div>
  );
}
