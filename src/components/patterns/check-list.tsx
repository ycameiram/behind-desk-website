import { CheckIcon } from "@phosphor-icons/react/dist/ssr";

import { cn } from "@/lib/utils";

/** Short points with a gold tick: dark gold on light surfaces, gold on navy. */
export function CheckList({ items, className }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={cn("grid gap-2 text-navy in-[.surface-navy]:text-white", className)}>
      {items.map((item) => (
        <li key={item} className="flex gap-2.5">
          <CheckIcon
            aria-hidden="true"
            size={22}
            weight="bold"
            className="mt-0.5 flex-none text-gold-text in-[.surface-navy]:text-gold"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
