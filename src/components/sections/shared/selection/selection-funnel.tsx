import { RevealItem, Stagger } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

/**
 * People above the line, fewer at each stage, popping in once as the section
 * arrives. A drawing of the idea, not data: the note under the journey says
 * so, and it is hidden from screen readers. Wide screens only.
 */
export function SelectionFunnel({ people }: { people: readonly number[] }) {
  return (
    <div aria-hidden="true" className="max-lg:hidden">
      <Stagger className="grid grid-cols-7">
        {people.map((count, stage) => (
          <RevealItem
            key={stage}
            variant="pop"
            className="flex h-28 w-[92px] flex-wrap-reverse content-start gap-1"
          >
            {Array.from({ length: count }, (_, i) => (
              <svg
                key={i}
                width="20"
                height="22"
                viewBox="0 0 20 22"
                fill="currentColor"
                className={cn(stage === people.length - 1 ? "text-gold" : "text-funnel")}
              >
                <circle cx="10" cy="6" r="4.6" />
                <path d="M1 22c0-6 3.6-9.4 9-9.4S19 16 19 22Z" />
              </svg>
            ))}
          </RevealItem>
        ))}
      </Stagger>
    </div>
  );
}
