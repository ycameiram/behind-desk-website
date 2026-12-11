import Image from "next/image";

import { Container } from "@/components/layout/Container";
import { ParallaxImage } from "@/components/motion/parallax-image";
import { RevealItem, Stagger } from "@/components/motion/reveal";
import { IconBadge } from "@/components/ui/icon-badge";
import { Eyebrow } from "@/components/ui/eyebrow";
import { why } from "@/content/home";

/**
 * Slice H6 — Why BehindDesk: image column (subtle desktop parallax) and five
 * rows that stagger in, separated by line-warm dividers.
 */
export function Why() {
  return (
    <section className="section-y bg-paper">
      <Container className="flex flex-wrap items-stretch gap-x-16 gap-y-10">
        <div className="min-w-0 flex-[1_1_460px]">
          <ParallaxImage className="relative h-full min-h-[320px] rounded-card md:min-h-[560px]">
            <Image
              src={why.image.src}
              alt={why.image.alt}
              fill
              // The frame is a tall portrait but the photo is 3:2 landscape, so
              // object-cover scales it by height: at ~660px tall the photo spans
              // ~990 CSS px of width (plus the 1.04 parallax scale). The hint must
              // reflect that effective width, not the 560px slot, or the browser
              // picks a ~640w candidate and upscales it into a blur.
              sizes="(min-width: 768px) 1024px, 100vw"
              className="object-cover"
              style={{ objectPosition: why.image.objectPosition }}
            />
          </ParallaxImage>
        </div>
        <div className="min-w-0 flex-[1_1_480px]">
          <Eyebrow className="mb-4">{why.eyebrow}</Eyebrow>
          <h2 className="text-navy md:text-[2.875rem]">{why.heading}</h2>
          <Stagger className="mt-[30px] flex flex-col">
            {why.rows.map((row) => (
              <RevealItem key={row.title}>
                <div className="flex gap-[18px] border-t border-line-warm py-[18px]">
                  <IconBadge icon={row.icon} variant="circle-light" />
                  <div>
                    <div className="text-[17px] font-bold text-navy">{row.title}</div>
                    <div className="mt-1 text-[15px] leading-[1.55] text-body">{row.text}</div>
                  </div>
                </div>
              </RevealItem>
            ))}
          </Stagger>
        </div>
      </Container>
    </section>
  );
}
