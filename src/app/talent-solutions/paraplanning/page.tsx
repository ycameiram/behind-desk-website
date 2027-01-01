import { ServicePageView } from "@/components/sections/service-page/service-page";
import { paraplanningPage } from "@/content/services/paraplanning";
import { JsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/page-metadata";
import { servicePageJsonLd } from "@/lib/seo/service-page-jsonld";

export const generateMetadata = pageMetadata(paraplanningPage.meta);

const jsonLd = servicePageJsonLd(paraplanningPage);

export default function ParaplanningPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <ServicePageView page={paraplanningPage} />
    </>
  );
}
