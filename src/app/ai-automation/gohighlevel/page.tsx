import { ServicePageView } from "@/components/sections/service-page/service-page";
import { goHighLevelPage } from "@/content/services/gohighlevel";
import { JsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/page-metadata";
import { servicePageJsonLd } from "@/lib/seo/service-page-jsonld";

export const generateMetadata = pageMetadata(goHighLevelPage.meta);

const jsonLd = servicePageJsonLd(goHighLevelPage);

export default function GoHighLevelPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <ServicePageView page={goHighLevelPage} />
    </>
  );
}
