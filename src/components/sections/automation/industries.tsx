import { Reveal } from "@/components/motion/reveal";
import { ChoicePanel } from "@/components/patterns/choice-panel";
import { DeskCard } from "@/components/patterns/desk-card";
import { Section } from "@/components/patterns/section";
import { AskAboutBusiness } from "@/components/sections/automation/ask-about-business";
import { automationIndustries as copy } from "@/content/automation";

/** Six kinds of business, each drawn as the desk: what the customer sends, who handles it. */
export function AutomationIndustries() {
  return (
    <Section tone="paper" labelledBy="industries-heading">
      <Reveal className="mb-9 max-w-[760px]">
        <h2 id="industries-heading" className="text-navy">
          {copy.heading}
        </h2>
      </Reveal>
      <Reveal delay={0.1}>
        <ChoicePanel
          look="open"
          label={copy.label}
          choices={copy.items.map((item) => item.title)}
          panels={copy.items.map((item) => (
            <DeskCard
              key={item.title}
              frontLabel={copy.front}
              text={item.text}
              message={item.message}
              note={copy.note}
              behindLabel={copy.behind}
              steps={item.steps}
              action={<AskAboutBusiness label={copy.action} business={item.business} />}
            />
          ))}
        />
      </Reveal>
    </Section>
  );
}
