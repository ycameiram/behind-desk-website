import { PageTransition } from "@/components/motion/page-transition";
import { PhotoHero } from "@/components/patterns/photo-hero";
import { Section } from "@/components/patterns/section";
import { SectionIntro } from "@/components/patterns/section-intro";
import { CareersApply } from "@/components/sections/careers/apply";
import { CareersStages } from "@/components/sections/careers/stages";
import { FieldsExplorer } from "@/components/sections/shared/fields-explorer";
import { siteConfig } from "@/config/site";
import { careersFields, careersHero, careersMeta } from "@/content/careers";
import { breadcrumbJsonLd } from "@/lib/seo/breadcrumb-jsonld";
import { JsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/page-metadata";

export const generateMetadata = pageMetadata({
  title: careersMeta.title,
  description: careersMeta.description,
  path: "/careers",
});

/** BreadcrumbList only: JobPosting needs a real, open vacancy. */
const jsonLd = breadcrumbJsonLd([
  { name: "Home", url: siteConfig.url },
  { name: "Careers", url: `${siteConfig.url}/careers` },
]);

export default function CareersPage() {
  const { headingLines, ...hero } = careersHero;
  const { heading, lead, label, action } = careersFields;
  return (
    <PageTransition>
      <JsonLd data={jsonLd} />
      <PhotoHero
        {...hero}
        tone="navy"
        heading={headingLines.map((line) => (
          <span key={line} className="block">
            {line}{" "}
          </span>
        ))}
        headingClassName="text-[clamp(2.125rem,4.7vw,4.125rem)] leading-[1.04]"
        photoClassName="lg:h-auto lg:max-h-[640px] lg:min-h-[480px] lg:self-stretch"
      />
      <Section id="careers-fields" labelledBy="careers-fields-heading">
        <SectionIntro id="careers-fields-heading" heading={heading} lead={lead} className="mb-11" />
        <FieldsExplorer label={label} action={action} />
      </Section>
      <CareersStages />
      <CareersApply />
    </PageTransition>
  );
}
