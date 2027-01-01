import { ServicePageView } from "@/components/sections/service-page/service-page";
import { salonReceptionistPage } from "@/content/services/ai-receptionist-salons";
import { JsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/page-metadata";
import { servicePageJsonLd } from "@/lib/seo/service-page-jsonld";

export const generateMetadata = pageMetadata(salonReceptionistPage.meta);

const jsonLd = servicePageJsonLd(salonReceptionistPage);

export default function SalonReceptionistPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <ServicePageView page={salonReceptionistPage} />
    </>
  );
}
