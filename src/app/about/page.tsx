import { PageTransition } from "@/components/motion/page-transition";
import { AboutApproach } from "@/components/sections/about/approach";
import { AboutFounders } from "@/components/sections/about/founders";
import { AboutHero } from "@/components/sections/about/hero";
import { AboutPurpose } from "@/components/sections/about/purpose";
import { AboutStory } from "@/components/sections/about/story";
import { siteConfig } from "@/config/site";
import { aboutMeta } from "@/content/about";
import { breadcrumbJsonLd } from "@/lib/seo/breadcrumb-jsonld";
import { aboutPageJsonLd, JsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/page-metadata";

export const generateMetadata = pageMetadata({
  title: aboutMeta.title,
  // The title already carries the brand: skip the root template.
  absoluteTitle: true,
  description: aboutMeta.description,
  path: aboutMeta.path,
  robots: { index: true, follow: true },
});

const pageUrl = `${siteConfig.url}${aboutMeta.path}`;

/**
 * BreadcrumbList + AboutPage with the Organization as mainEntity (no Person
 * entries until the second founder's profile is approved).
 */
const jsonLd = [
  breadcrumbJsonLd([
    { name: "Home", url: siteConfig.url },
    { name: "About Us", url: pageUrl },
  ]),
  aboutPageJsonLd({
    name: aboutMeta.title,
    description: aboutMeta.description,
    url: pageUrl,
  }),
];

export default function AboutPage() {
  return (
    <PageTransition>
      <JsonLd data={jsonLd} />
      <AboutHero />
      <AboutStory />
      <AboutPurpose />
      <AboutFounders />
      <AboutApproach />
    </PageTransition>
  );
}
