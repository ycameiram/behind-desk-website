import { missedCallsResult } from "@/content/missed-calls";
import { outOfHundred } from "@/lib/missed-calls";
import { cn } from "@/lib/utils";

const looks = {
  booked: "border-gold bg-gold",
  notBooked: "border-navy-border-strong bg-navy-border-strong",
  reached: "border-navy-outline",
} as const;

const groups = ["booked", "notBooked", "reached"] as const;

/** What happens to every 100 missed calls: a dot each, and the counts in words. */
export function CallDots({ later, book }: { later: number; book: number }) {
  const split = outOfHundred({ later, book });
  const dots = groups.flatMap((group) => Array.from({ length: split[group] }, () => group));
  return (
    <>
      <div aria-hidden="true" className="mt-7 grid grid-cols-20 gap-[clamp(3px,0.6vw,7px)]">
        {dots.map((group, i) => (
          <span key={i} className={cn("aspect-square rounded-full border-[1.5px]", looks[group])} />
        ))}
      </div>
      <ul className="mt-4 grid gap-1.5 text-[15px] leading-normal">
        {groups.map((group) => (
          <li
            key={group}
            className={cn("flex gap-2.5", group === "booked" && "font-semibold text-white")}
          >
            <span
              aria-hidden="true"
              className={cn("mt-1.25 size-3 flex-none rounded-full border-[1.5px]", looks[group])}
            />
            {missedCallsResult.dots[group](split[group])}
          </li>
        ))}
      </ul>
    </>
  );
}
