import { ServicePageView } from "@/components/sections/service-page/service-page";
import { virtualAssistantsPage } from "@/content/services/virtual-assistants";
import { JsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/page-metadata";
import { servicePageJsonLd } from "@/lib/seo/service-page-jsonld";

export const generateMetadata = pageMetadata(virtualAssistantsPage.meta);

const jsonLd = servicePageJsonLd(virtualAssistantsPage);

export default function VirtualAssistantsPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <ServicePageView page={virtualAssistantsPage} />
    </>
  );
}
