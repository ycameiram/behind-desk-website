import Image from "next/image";

import { Container } from "@/components/layout/Container";
import { Reveal, RevealItem, Stagger } from "@/components/motion/reveal";
import { Eyebrow } from "@/components/ui/eyebrow";
import { aboutStory } from "@/content/about";

/**
 * A4 — Our story (About.dc.html): photo with the 160px bottom-right
 * corner beside the three story paragraphs. The founders' review note
 * from the artboard is a placeholder and is not rendered
 * (docs/design/PLACEHOLDERS.md).
 */
export function AboutStory() {
  return (
    <section id={aboutStory.id} className="bg-paper section-y">
      <Container className="flex flex-wrap items-center gap-x-16 gap-y-10">
        <Reveal className="min-w-0 flex-[1_1_440px]">
          <div className="image-reveal">
            <Image
              src={aboutStory.image.src}
              alt={aboutStory.image.alt}
              width={aboutStory.image.width}
              height={aboutStory.image.height}
              // Taller frame than the photo's aspect from md: object-cover
              // scales by height (~520px tall spans ~740 CSS px), so hint
              // the effective width.
              sizes="(min-width: 768px) 768px, 100vw"
              className="block h-[320px] w-full rounded-card object-cover object-[50%_30%] md:h-[520px] md:rounded-[16px_16px_160px_16px]"
            />
          </div>
        </Reveal>
        <Stagger className="min-w-0 flex-[1_1_480px]">
          <RevealItem as="div">
            <Eyebrow className="mb-4">{aboutStory.eyebrow}</Eyebrow>
          </RevealItem>
          <RevealItem as="div">
            <h2 className="text-balance text-navy md:text-[46px]">{aboutStory.heading}</h2>
          </RevealItem>
          {aboutStory.paragraphs.map((paragraph, i) => (
            <RevealItem
              key={paragraph.slice(0, 24)}
              as="p"
              className={`${i === 0 ? "mt-6" : "mt-4"} mb-0 text-[17px] leading-[1.7] text-pretty text-body`}
            >
              {paragraph}
            </RevealItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
