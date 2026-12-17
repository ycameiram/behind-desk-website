import { Section } from "@/components/patterns/section";
import { AboutLabel } from "@/components/sections/about/label";
import { aboutFounders } from "@/content/about";

/**
 * Macy Marie's profile, word for word. The frame stays empty until the
 * approved portrait arrives; no other photo may stand in for it.
 */
export function AboutFounders() {
  const { outside } = aboutFounders;
  return (
    <Section tone="navy" labelledBy="founders">
      <AboutLabel id="founders">{aboutFounders.label}</AboutLabel>
      <p className="mt-3.5 font-serif text-h2 text-balance text-white">{aboutFounders.statement}</p>
      <div className="mt-13 flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-[72px]">
        <div className="flex aspect-4/5 w-full items-center justify-center rounded-panel bg-navy-slot p-6 text-center font-semibold text-white max-lg:max-w-[420px] lg:flex-[0.8]">
          {aboutFounders.portraitPending}
        </div>
        <div className="lg:flex-1">
          <h3 className="text-[clamp(2.25rem,3.6vw,3.125rem)] leading-[1.05]">
            {aboutFounders.name}
          </h3>
          <p className="mt-3 font-semibold text-gold">{aboutFounders.role}</p>
          <div className="mt-6.5 grid gap-5 text-lg">
            {aboutFounders.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
          <div className="mt-8.5 border-t border-navy-border-strong pt-7">
            <h3>{outside.heading}</h3>
            <p className="mt-3 text-lg">{outside.text}</p>
          </div>
        </div>
      </div>
    </Section>
  );
}
