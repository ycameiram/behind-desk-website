import Link from "next/link";
import { Suspense } from "react";

import { Container } from "@/components/layout/Container";
import { DeskLine } from "@/components/motion/desk-line";
import { Rise } from "@/components/motion/rise";
import { InquiryForm } from "@/components/sections/shared/inquiry/inquiry-form";
import { InquiryFormFromParams } from "@/components/sections/shared/inquiry/inquiry-form-from-params";
import { contactHero } from "@/content/contact";

const linkClass = "text-navy underline underline-offset-4 hover:decoration-gold hover:decoration-2";

/** The form first: other ways to reach us sit beside it (under it on phones). */
export function ContactHero() {
  const { serve } = contactHero;
  return (
    <>
      <section className="bg-paper">
        <Container className="grid gap-x-20 gap-y-9 pt-[clamp(3rem,5.4vw,5.25rem)] pb-[clamp(4rem,7vw,6.5rem)] lg:grid-cols-[0.72fr_1fr] lg:grid-rows-[auto_1fr]">
          <div>
            <Rise index={0}>
              <h1 className="text-[clamp(2.625rem,4.9vw,4.25rem)] text-navy">
                {contactHero.heading}
              </h1>
            </Rise>
            <Rise index={1}>
              <p className="mt-5.5 max-w-[620px] lead">{contactHero.lead}</p>
            </Rise>
          </div>
          <div className="min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <Suspense fallback={<InquiryForm />}>
              <InquiryFormFromParams />
            </Suspense>
          </div>
          <dl>
            {contactHero.ways.map(({ term, link }) => (
              <div key={term} className="border-t border-line-sand py-4.5">
                <dt className="font-semibold text-navy">{term}</dt>
                <dd className="mt-0.5">
                  {link.href.startsWith("/") ? (
                    <Link href={link.href} className={linkClass}>
                      {link.label}
                    </Link>
                  ) : (
                    <a href={link.href} className={linkClass}>
                      {link.label}
                    </a>
                  )}
                </dd>
              </div>
            ))}
            <div className="border-t border-line-sand py-4.5">
              <dt className="font-semibold text-navy">{serve.term}</dt>
              <dd className="mt-0.5">{serve.text}</dd>
            </div>
          </dl>
        </Container>
      </section>
      <DeskLine />
    </>
  );
}
