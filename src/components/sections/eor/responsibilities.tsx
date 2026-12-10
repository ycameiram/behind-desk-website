import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/reveal";
import { Icon } from "@/components/ui/icon";
import { SectionHeader } from "@/components/ui/section-header";
import { eorResponsibilities, type ResponsibilityMark } from "@/content/eor";
import { cn } from "@/lib/utils";

function Mark({ mark, text, muted }: { mark: ResponsibilityMark; text: string; muted?: boolean }) {
  return (
    <span className={cn("flex items-center gap-2.5", muted ? "text-muted" : "text-body")}>
      <Icon
        icon={eorResponsibilities.markIcons[mark]}
        size="sm"
        weight="bold"
        label={mark === "yes" ? "Yes" : "No"}
        className={cn("flex-none", mark === "yes" ? "text-navy" : "text-muted")}
      />
      {text}
    </span>
  );
}

/**
 * E7 — Responsibilities (EOR.dc.html #responsibilities): a real table on
 * md+, stacked cards below. Each version is display:none at the other
 * breakpoint, so only one is ever in the accessibility tree.
 */
export function EorResponsibilities() {
  const r = eorResponsibilities;
  return (
    <section id="responsibilities" aria-labelledby="responsibilities-heading" className="scroll-mt-28">
      <Container className="section-y">
        <SectionHeader
          eyebrow={r.eyebrow}
          heading={r.heading}
          headingId="responsibilities-heading"
          intro={r.intro}
          introClassName="text-base"
        />

        {/* Desktop: the real table. */}
        <Reveal className="mt-10 overflow-hidden rounded-card border border-line max-md:hidden">
          <table className="w-full border-collapse text-left text-[15px]">
            <thead>
              <tr className="bg-navy text-white">
                <th scope="col" className="w-[34%] px-6 py-[18px] text-[13px] font-semibold tracking-[0.1em]">
                  {r.columns.area}
                </th>
                <th scope="col" className="px-6 py-[18px] text-[13px] font-semibold tracking-[0.1em] text-gold">
                  {r.columns.behinddesk}
                </th>
                <th scope="col" className="px-6 py-[18px] text-[13px] font-semibold tracking-[0.1em]">
                  {r.columns.client}
                </th>
              </tr>
            </thead>
            <tbody>
              {r.rows.map(([area, ours, ourMark, theirs, theirMark], i) => (
                <tr
                  key={area}
                  className={cn("border-t border-line-soft", i % 2 === 1 && "bg-paper-zebra")}
                >
                  <th scope="row" className="px-6 py-4 font-semibold text-navy">
                    {area}
                  </th>
                  <td className="px-6 py-4">
                    <Mark mark={ourMark} text={ours} />
                  </td>
                  <td className="px-6 py-4">
                    <Mark mark={theirMark} text={theirs} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>

        {/* Mobile: one stacked card per area — never a sideways-scrolling table. */}
        <Reveal as="ul" className="m-0 mt-8 flex list-none flex-col gap-3 p-0 md:hidden">
          {r.rows.map(([area, ours, ourMark, theirs, theirMark]) => (
            <li key={area} className="rounded-card-sm border border-line bg-white p-4">
              <div className="text-[15px] font-semibold text-navy">{area}</div>
              <dl className="m-0 mt-3 flex flex-col gap-2.5 text-sm">
                <div className="flex flex-wrap items-baseline gap-x-2">
                  <dt className="text-xs font-semibold tracking-[0.08em] text-gold-text uppercase">
                    {r.columns.behinddesk}
                  </dt>
                  <dd className="m-0">
                    <Mark mark={ourMark} text={ours} />
                  </dd>
                </div>
                <div className="flex flex-wrap items-baseline gap-x-2">
                  <dt className="text-xs font-semibold tracking-[0.08em] text-muted uppercase">
                    {r.columns.client}
                  </dt>
                  <dd className="m-0">
                    <Mark mark={theirMark} text={theirs} />
                  </dd>
                </div>
              </dl>
            </li>
          ))}
        </Reveal>

        <p className="mt-3.5 mb-0 text-[13px] text-muted">{r.note}</p>
      </Container>
    </section>
  );
}
