import { EnvelopeSimpleIcon } from "@phosphor-icons/react/dist/ssr";

import { Reveal } from "@/components/motion/reveal";
import { Icon } from "@/components/ui/icon";

type LegalContactCardProps = { heading: string; body: string; email: string; cta: string };

/** Navy card closing the legal text: a question, one line, and a gold email button. */
export function LegalContactCard({ heading, body, email, cta }: LegalContactCardProps) {
  return (
    <Reveal className="mt-12 flex flex-wrap items-center justify-between gap-5 rounded-[18px] bg-navy p-[30px] text-white print:hidden">
      <div className="flex flex-[1_1_340px] items-start gap-4">
        <span className="flex size-12 flex-none items-center justify-center rounded-tile bg-navy-raised text-gold">
          <Icon icon={EnvelopeSimpleIcon} size="lg" weight="duotone" />
        </span>
        <div>
          <p className="m-0 font-serif text-2xl leading-[1.25] text-white">{heading}</p>
          <p className="m-0 mt-1.5 text-[15px] leading-[1.6] text-on-navy-body">{body}</p>
        </div>
      </div>
      <a
        href={`mailto:${email}`}
        className="inline-flex min-h-11 items-center rounded-button bg-gold px-[22px] py-[15px] text-[15px] font-bold whitespace-nowrap text-navy-deep no-underline max-sm:whitespace-normal"
      >
        {cta}
      </a>
    </Reveal>
  );
}
