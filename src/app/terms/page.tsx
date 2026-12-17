import { PageTransition } from "@/components/motion/page-transition";
import { LegalPage } from "@/components/sections/legal/legal-page";
import { legalMeta, legalUi, termsOfUse } from "@/content/legal";
import { JsonLd } from "@/lib/seo/json-ld";
import { legalPageJsonLd } from "@/lib/seo/legal-jsonld";
import { pageMetadata } from "@/lib/seo/page-metadata";

export const generateMetadata = pageMetadata({
  title: legalMeta.terms.title,
  description: legalMeta.terms.description,
  path: legalMeta.terms.path,
});

const jsonLd = legalPageJsonLd({
  name: termsOfUse.name,
  description: legalMeta.terms.description,
  path: termsOfUse.path,
  updated: termsOfUse.updated,
  homeLabel: legalUi.breadcrumb.home,
});

export default function TermsPage() {
  return (
    <PageTransition>
      <JsonLd data={jsonLd} />
      <LegalPage doc={termsOfUse} />
    </PageTransition>
  );
}
