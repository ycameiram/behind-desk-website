import type { Route } from "next";

import { Container } from "@/components/layout/Container";
import { AlsoRead } from "@/components/patterns/legal/also-read";
import { LegalContactCard } from "@/components/patterns/legal/legal-contact-card";
import { LegalGlance } from "@/components/patterns/legal/legal-glance";
import { LegalHero } from "@/components/patterns/legal/legal-hero";
import { LegalSections } from "@/components/patterns/legal/legal-sections";
import {
  TableOfContents,
  TableOfContentsDisclosure,
} from "@/components/patterns/table-of-contents";
import { siteConfig } from "@/config/site";
import { legalDocuments, legalUi } from "@/content/legal";
import {
  formatLegalDate,
  type LegalDocument,
  legalReadingMinutes,
  sectionNumber,
} from "@/lib/legal";

/**
 * One legal page (Privacy/Terms/Security.dc.html): hero with tabs, the
 * optional "At a glance" summaries, a sticky numbered table of contents
 * beside the verbatim text, the navy contact card, and "Also read".
 */
export function LegalPage({ doc }: { doc: LegalDocument }) {
  const sections = doc.sections.map((s, i) => ({ ...s, number: sectionNumber(i) }));
  const toc = sections.map((s) => ({ id: s.id, text: s.title, number: s.number }));
  const others = legalDocuments.filter((d) => d.path !== doc.path);
  const tocHeading = legalUi.toc(sections.length);

  return (
    <>
      <LegalHero
        breadcrumb={[
          { label: legalUi.breadcrumb.home, href: "/" },
          { label: legalUi.breadcrumb.legal },
          { label: doc.name },
        ]}
        eyebrow={legalUi.eyebrow}
        title={doc.name}
        updated={{
          label: legalUi.updatedLabel,
          iso: doc.updated,
          text: formatLegalDate(doc.updated),
        }}
        readingLabel={legalUi.minRead(legalReadingMinutes(doc))}
        printLabel={legalUi.print}
        intro={doc.intro}
        tabs={{
          label: legalUi.tabsLabel,
          items: legalDocuments.map((d) => ({
            label: d.name,
            href: d.path,
            current: d.path === doc.path,
          })),
        }}
      />
      {siteConfig.legal.showSummaries && (
        <LegalGlance
          heading={legalUi.glance.heading}
          note={legalUi.glance.note}
          items={doc.glance}
        />
      )}
      <Container className="grid grid-cols-1 items-start gap-10 pt-12 pb-6 md:pt-[72px] lg:grid-cols-[260px_minmax(0,720px)] lg:gap-14">
        <aside className="sticky top-24 hidden lg:block print:hidden">
          <TableOfContents headings={toc} heading={tocHeading} />
        </aside>
        <div className="lg:hidden print:hidden">
          <TableOfContentsDisclosure headings={toc} heading={legalUi.tocMobile} />
        </div>
        <article className="min-w-0">
          <LegalSections sections={sections} />
          <LegalContactCard
            heading={doc.contactCard.heading}
            body={doc.contactCard.body}
            email={siteConfig.email}
            cta={legalUi.emailCta}
          />
        </article>
      </Container>
      <Container className="pt-12 pb-24">
        <AlsoRead
          heading={legalUi.alsoRead}
          links={[
            ...others.map((d) => ({ label: d.name, href: d.path as Route })),
            legalUi.contactLink,
          ]}
        />
      </Container>
    </>
  );
}
