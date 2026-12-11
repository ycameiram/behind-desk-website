import { cn } from "@/lib/utils";

type BrandMarkProps = {
  /** A single 24×24 SVG path (e.g. from Simple Icons). */
  path: string;
  className?: string;
};

/** A decorative monochrome brand mark drawn in currentColor. */
export function BrandMark({ path, className }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={cn("size-[22px] shrink-0", className)}
    >
      <path d={path} />
    </svg>
  );
}
