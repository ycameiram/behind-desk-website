import { PlaceholderMark } from "@/components/patterns/icon-fact-strip";
import { cn } from "@/lib/utils";

export type DetailRow = {
  label: string;
  value: string;
  /** Dev-only: marks a value that is still a [placeholder] in config. */
  placeholder?: boolean;
};

type DetailListProps = {
  rows: readonly DetailRow[];
  className?: string;
};

/**
 * Bordered definition list (About company details): label/value rows with
 * line dividers; the label wraps above the value below sm.
 */
export function DetailList({ rows, className }: DetailListProps) {
  return (
    <dl className={cn("m-0 overflow-hidden rounded-card border border-line bg-white", className)}>
      {rows.map((row, i) => (
        <div
          key={row.label}
          className={cn(
            "flex flex-wrap gap-x-6 gap-y-1.5 px-6 py-[18px] md:px-[26px]",
            i > 0 && "border-t border-line-soft",
          )}
        >
          <dt className="w-full text-sm text-muted sm:w-[200px] sm:flex-none">{row.label}</dt>
          <dd className="m-0 min-w-0 flex-1 basis-60 text-[15px] font-semibold break-words text-navy">
            {row.value}
            {row.placeholder && <PlaceholderMark />}
          </dd>
        </div>
      ))}
    </dl>
  );
}
