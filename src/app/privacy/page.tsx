import { PageTransition } from "@/components/motion/page-transition";
import { LegalPage } from "@/components/sections/legal/legal-page";
import { legalMeta, legalUi, privacyPolicy } from "@/content/legal";
import { JsonLd } from "@/lib/seo/json-ld";
import { legalPageJsonLd } from "@/lib/seo/legal-jsonld";
import { pageMetadata } from "@/lib/seo/page-metadata";

export const generateMetadata = pageMetadata({
  title: legalMeta.privacy.title,
  description: legalMeta.privacy.description,
  path: legalMeta.privacy.path,
});

const jsonLd = legalPageJsonLd({
  name: privacyPolicy.name,
  description: legalMeta.privacy.description,
  path: privacyPolicy.path,
  updated: privacyPolicy.updated,
  homeLabel: legalUi.breadcrumb.home,
});

export default function PrivacyPage() {
  return (
    <PageTransition>
      <JsonLd data={jsonLd} />
      <LegalPage doc={privacyPolicy} />
    </PageTransition>
  );
}
