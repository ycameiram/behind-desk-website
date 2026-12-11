import type { Metadata } from "next";

import { AboutFacts } from "@/components/sections/about/facts";
import { AboutHero } from "@/components/sections/about/hero";
import { aboutMeta } from "@/content/about";

export const metadata: Metadata = {
  title: aboutMeta.title,
  description: aboutMeta.description,
  alternates: { canonical: aboutMeta.path },
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutFacts />
    </>
  );
}
