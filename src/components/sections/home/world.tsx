import { Section } from "@/components/patterns/section";
import { WorkingHours } from "@/components/sections/home/working-hours";
import { worldSection } from "@/content/home";

/** Where we serve clients, with their working day drawn on ours. */
export function HomeWorld() {
  return (
    <Section
      labelledBy="world-heading"
      containerClassName="flex flex-col gap-10 lg:flex-row lg:gap-20"
    >
      <div className="lg:w-[400px] lg:flex-none">
        <h2 id="world-heading" className="text-navy">
          {worldSection.heading}
        </h2>
        <p className="mt-4.5">{worldSection.text}</p>
      </div>
      <div className="min-w-0 flex-1">
        <WorkingHours />
      </div>
    </Section>
  );
}
