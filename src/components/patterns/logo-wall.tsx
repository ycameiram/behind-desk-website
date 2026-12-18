import { cn } from "@/lib/utils";

export type LogoWallItem = {
  name: string;
  /** SVG path data on a 24×24 grid, drawn in one colour. */
  logo?: string;
};

type LogoWallProps = {
  items: readonly LogoWallItem[];
  className?: string;
};

/**
 * A wall of brand tiles: single-colour mark and name. A brand without a mark
 * shows its name alone in the same tile, so the grid stays even.
 */
export function LogoWall({ items, className }: LogoWallProps) {
  return (
    <ul className={cn("grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5", className)}>
      {items.map(({ name, logo }) => (
        <li
          key={name}
          className="flex min-h-16 items-center gap-3 rounded-tile border border-line bg-white px-4 py-3"
        >
          {logo ? (
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              focusable="false"
              className="size-6 flex-none fill-current text-navy"
            >
              <path d={logo} />
            </svg>
          ) : null}
          <span className="text-[15px] leading-tight font-semibold text-navy">{name}</span>
        </li>
      ))}
    </ul>
  );
}
