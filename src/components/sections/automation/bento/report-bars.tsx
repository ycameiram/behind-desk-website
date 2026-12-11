import { RevealItem, Stagger } from "@/components/motion/reveal";

/** Heights and fills from the reference; the last two bars are the highlights. */
const bars = [
  "h-[40%] bg-gold-line",
  "h-[55%] bg-gold-line",
  "h-[48%] bg-gold-line",
  "h-[72%] bg-gold",
  "h-[88%] bg-navy",
] as const;

/** Five bars that grow from 20% to full height as the tile reveals. */
export function ReportBars() {
  return (
    <Stagger className="flex h-16 items-end gap-1.5 border-b border-line">
      {bars.map((bar) => (
        <RevealItem
          key={bar}
          as="span"
          variant="grow"
          className={`flex-1 rounded-t-[4px] ${bar}`}
        />
      ))}
    </Stagger>
  );
}
