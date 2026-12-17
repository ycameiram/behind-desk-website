type DataTableProps = {
  caption: string;
  head: readonly string[];
  rows: readonly (readonly string[])[];
};

/**
 * A comparison table. On phones it scrolls sideways inside its own frame,
 * which can be focused and scrolled with the keyboard.
 */
export function DataTable({ caption, head, rows }: DataTableProps) {
  return (
    <div role="region" aria-label={caption} tabIndex={0} className="overflow-x-auto">
      <table className="w-full min-w-[680px] border-collapse text-left text-[17px]">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b-2 border-navy">
            {head.map((cell) => (
              <th key={cell} scope="col" className="py-3.5 pr-5 font-semibold text-navy">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([name, ...cells]) => (
            <tr
              key={name}
              className="border-b border-line-warm transition-colors duration-200 hover:bg-paper"
            >
              <th scope="row" className="py-5 pr-5 font-serif text-[22px] font-medium text-navy">
                {name}
              </th>
              {cells.map((cell, i) => (
                <td key={head[i + 1]} className="py-5 pr-5">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
