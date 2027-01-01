import { LinkRows } from "@/components/patterns/link-rows";
import { Section } from "@/components/patterns/section";
import { SectionIntro } from "@/components/patterns/section-intro";
import { servicePages, servicePagesIntro } from "@/content/services";

/** From a service page to the pages about its single roles or setups. */
export function MoreServicePages({ service }: { service: keyof typeof servicePages }) {
  const id = `${service}-more-pages`;
  const items = servicePages[service].map(({ hero, meta }) => ({
    title: hero.heading,
    text: hero.tagline,
    href: meta.path,
  }));
  return (
    <Section labelledBy={id}>
      <SectionIntro id={id} heading={servicePagesIntro[service]} className="mb-9" />
      <LinkRows items={items} />
    </Section>
  );
}
