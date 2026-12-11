import { Suspense } from "react";

import { Container } from "@/components/layout/Container";
import { ContactForm } from "@/components/sections/contact/form/contact-form";
import { ContactFormFromParams } from "@/components/sections/contact/form/contact-form-from-params";
import { MESSAGE_HEADING_ID, MESSAGE_SECTION_ID } from "@/components/sections/contact/ids";
import { ContactAside } from "@/components/sections/contact/next-steps";

/**
 * #message: the form card and the aside. From lg the aside sits on the left
 * (max 380px) as drawn; below lg the form comes first, then the aside. The
 * DOM keeps the form first at every width.
 */
export function MessageSection() {
  return (
    <section id={MESSAGE_SECTION_ID} aria-labelledby={MESSAGE_HEADING_ID} className="scroll-mt-24">
      <Container className="flex flex-col gap-14 section-y lg:flex-row-reverse lg:items-start">
        <div className="min-w-0 lg:flex-[999_1_560px]">
          <Suspense fallback={<ContactForm initialTopic={null} />}>
            <ContactFormFromParams />
          </Suspense>
        </div>
        <ContactAside className="min-w-0 lg:max-w-[380px] lg:flex-[1_1_300px]" />
      </Container>
    </section>
  );
}
