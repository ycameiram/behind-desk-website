import type { LegalBlock, LegalInline } from "@/lib/legal";

export type NumberedLegalSection = {
  id: string;
  number: string;
  title: string;
  blocks: readonly LegalBlock[];
};

function Inline({ text }: { text: readonly LegalInline[] }) {
  return text.map((run, i) =>
    typeof run === "string" ? (
      run
    ) : (
      <a key={i} href={`mailto:${run.email}`} className="font-semibold">
        {run.email}
      </a>
    ),
  );
}

function Block({ block }: { block: LegalBlock }) {
  switch (block.type) {
    case "p":
      return (
        <p className="m-0 mb-4 text-[17px] leading-[1.75] text-prose">
          <Inline text={block.text} />
        </p>
      );
    case "ul":
      return (
        <ul className="m-0 mb-4 flex list-none flex-col gap-2.5 p-0">
          {block.items.map((item) => (
            <li key={item} className="flex gap-3 text-[17px] leading-[1.65] text-prose">
              <span
                aria-hidden="true"
                className="mt-[11px] size-1.5 flex-none rounded-full bg-gold"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    case "dl":
      return (
        <dl className="m-0 mb-4 border-b border-line-soft">
          {block.rows.map((row) => (
            <div
              key={row.term}
              className="flex flex-wrap justify-between gap-x-5 gap-y-1.5 border-t border-line-soft py-3.5"
            >
              <dt className="text-[15px] text-muted">{row.term}</dt>
              <dd className="m-0 min-w-0 text-base wrap-anywhere">
                <a href={`mailto:${row.email}`} className="font-semibold">
                  {row.email}
                </a>
              </dd>
            </div>
          ))}
        </dl>
      );
  }
}

/** The legal text: numbered sections (anchor targets for the table of contents). */
export function LegalSections({ sections }: { sections: readonly NumberedLegalSection[] }) {
  return sections.map((section, i) => (
    <section
      key={section.id}
      id={section.id}
      aria-labelledby={`${section.id}-heading`}
      className={i === 0 ? "scroll-mt-28" : "scroll-mt-28 pt-10"}
    >
      <h2
        id={`${section.id}-heading`}
        className="m-0 mb-3.5 flex items-baseline gap-3.5 font-serif text-[28px] leading-[1.25] font-medium text-navy"
      >
        <span className="min-w-[22px] font-sans text-[15px] font-bold text-gold-text">
          {section.number}
        </span>
        <span>{section.title}</span>
      </h2>
      {section.blocks.map((block, j) => (
        <Block key={j} block={block} />
      ))}
    </section>
  ));
}
