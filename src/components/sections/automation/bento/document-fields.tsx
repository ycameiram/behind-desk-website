import { cn } from "@/lib/utils";

type Field = { label: string; value: string; review: boolean };

/** Extracted invoice fields; the one needing review is tinted gold. */
export function DocumentFields({ fields }: { fields: readonly Field[] }) {
  return (
    <div className="flex flex-col gap-[5px] text-xs">
      {fields.map((field) => (
        <div
          key={field.label}
          className={cn(
            "flex justify-between gap-3 rounded-[6px] px-2.5 py-1.5",
            field.review ? "bg-gold-tint" : "bg-paper",
          )}
        >
          <span className="text-muted">{field.label}</span>
          <span className={cn("font-semibold", field.review ? "text-gold-text" : "text-navy")}>
            {field.value}
          </span>
        </div>
      ))}
    </div>
  );
}
