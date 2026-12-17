import { PageTransition } from "@/components/motion/page-transition";
import { LegalPage } from "@/components/sections/legal/legal-page";
import { legalMeta, legalUi, securityPolicy } from "@/content/legal";
import { JsonLd } from "@/lib/seo/json-ld";
import { legalPageJsonLd } from "@/lib/seo/legal-jsonld";
import { pageMetadata } from "@/lib/seo/page-metadata";

export const generateMetadata = pageMetadata({
  title: legalMeta.security.title,
  description: legalMeta.security.description,
  path: legalMeta.security.path,
});

const jsonLd = legalPageJsonLd({
  name: securityPolicy.name,
  description: legalMeta.security.description,
  path: securityPolicy.path,
  updated: securityPolicy.updated,
  homeLabel: legalUi.breadcrumb.home,
});

export default function SecurityPage() {
  return (
    <PageTransition>
      <JsonLd data={jsonLd} />
      <LegalPage doc={securityPolicy} />
    </PageTransition>
  );
}
