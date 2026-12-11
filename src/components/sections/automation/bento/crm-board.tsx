/** Card fills per column (NEW / QUALIFIED / BOOKED), as in the reference. */
const cards = [
  ["bg-white border border-line", "bg-white border border-line", "bg-white border border-line"],
  ["bg-white border border-line", "bg-gold"],
  ["bg-navy"],
] as const;

/** Mini kanban: three pipeline columns with placeholder cards. */
export function CrmBoard({ columns }: { columns: readonly string[] }) {
  return (
    <div className="grid grid-cols-3 gap-1.5">
      {columns.map((column, i) => (
        <div key={column} className="flex flex-col gap-[5px] rounded-button bg-paper p-2">
          <span className="text-[10px] font-bold tracking-[0.08em] text-muted">{column}</span>
          {(cards[i] ?? []).map((fill, j) => (
            <span key={j} className={`h-3.5 rounded-[4px] ${fill}`} />
          ))}
        </div>
      ))}
    </div>
  );
}
