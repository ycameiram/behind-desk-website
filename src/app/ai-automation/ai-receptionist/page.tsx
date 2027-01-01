import { ServicePageView } from "@/components/sections/service-page/service-page";
import { aiReceptionistPage } from "@/content/services/ai-receptionist";
import { JsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/page-metadata";
import { servicePageJsonLd } from "@/lib/seo/service-page-jsonld";

export const generateMetadata = pageMetadata(aiReceptionistPage.meta);

const jsonLd = servicePageJsonLd(aiReceptionistPage);

export default function AiReceptionistPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <ServicePageView page={aiReceptionistPage} />
    </>
  );
}
