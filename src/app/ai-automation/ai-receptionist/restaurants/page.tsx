import { ServicePageView } from "@/components/sections/service-page/service-page";
import { restaurantReceptionistPage } from "@/content/services/ai-receptionist-restaurants";
import { JsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/page-metadata";
import { servicePageJsonLd } from "@/lib/seo/service-page-jsonld";

export const generateMetadata = pageMetadata(restaurantReceptionistPage.meta);

const jsonLd = servicePageJsonLd(restaurantReceptionistPage);

export default function RestaurantReceptionistPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <ServicePageView page={restaurantReceptionistPage} />
    </>
  );
}
