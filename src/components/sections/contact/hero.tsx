import { Container } from "@/components/layout/Container";
import { RevealItem, Stagger } from "@/components/motion/reveal";
import { PathCards } from "@/components/sections/contact/path-cards";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Eyebrow } from "@/components/ui/eyebrow";
import { siteConfig } from "@/config/site";
import { contactHero, contactPaths, contactPlaceholderValues } from "@/content/contact";
import { fillPlaceholders } from "@/lib/placeholders";

const dev = process.env.NODE_ENV !== "production";

/**
 * Paper hero: breadcrumb, CONTACT eyebrow with the gold rule, H1, lead, the
 * two path cards and the email line, staggering in on load. The lead's
 * reply-time sentence is dropped in production while it is a placeholder.
 */
export function ContactHero() {
  const reply = fillPlaceholders(contactHero.leadReply, contactPlaceholderValues, dev);
  const lead = reply ? `${contactHero.lead} ${reply}` : contactHero.lead;

  return (
    <section className="border-b border-line-soft bg-paper">
      <Container className="pt-10 pb-14 md:pt-14 md:pb-[72px]">
        <Stagger>
          <RevealItem>
            <Breadcrumb
              items={[
                { label: contactHero.breadcrumb.home, href: "/" },
                { label: contactHero.breadcrumb.current },
              ]}
            />
          </RevealItem>
          <div className="max-w-[760px]">
            <RevealItem>
              <Eyebrow rule className="mt-[30px] mb-[18px]">
                {contactHero.eyebrow}
              </Eyebrow>
            </RevealItem>
            <RevealItem>
              <h1 className="text-balance text-navy">{contactHero.heading}</h1>
            </RevealItem>
            <RevealItem
              as="p"
              className="mt-5 text-[17px] leading-[1.6] text-pretty text-body md:text-lead"
            >
              {lead}
            </RevealItem>
          </div>
          <RevealItem>
            <PathCards />
          </RevealItem>
          <RevealItem as="p" className="mt-5 text-[15px] text-muted">
            {contactPaths.emailLead}
            <a
              href={`mailto:${siteConfig.email}`}
              className="font-semibold text-navy underline underline-offset-2 hover:text-gold-text"
            >
              {siteConfig.email}
            </a>
          </RevealItem>
        </Stagger>
      </Container>
    </section>
  );
}
