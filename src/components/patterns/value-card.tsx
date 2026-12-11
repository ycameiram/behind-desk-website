type ValueCardProps = {
  /** Decorative initial on the navy tile; the title carries the meaning. */
  letter: string;
  title: string;
  text: string;
};

/**
 * Value card (About, "IMPACT" grid): 64px navy tile with a gold serif
 * letter beside a titled paragraph. Lifts on hover; the tile scales to
 * 1.05 with it.
 */
export function ValueCard({ letter, title, text }: ValueCardProps) {
  return (
    <div className="group flex h-full card-lift gap-[22px] rounded-card border border-line bg-white p-7 md:p-[30px]">
      <span
        aria-hidden="true"
        className="flex size-16 flex-none items-center justify-center rounded-card-sm bg-navy font-serif text-[34px] font-semibold text-gold badge-depth-navy transition-transform duration-200 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      >
        {letter}
      </span>
      <div>
        <h3 className="m-0 text-[19px] font-bold text-navy">{title}</h3>
        <p className="mt-2 mb-0 text-[15px] leading-[1.6] text-body">{text}</p>
      </div>
    </div>
  );
}
