import { Section } from "@/components/patterns/section";
import { SectionIntro } from "@/components/patterns/section-intro";
import { FieldsExplorer } from "@/components/sections/shared/fields-explorer";
import { talentExplorer } from "@/content/talent";

/** The eight fields, with the roles in each. */
export function TalentFields() {
  const { heading, label, action } = talentExplorer;
  return (
    <Section id="fields" labelledBy="fields-heading">
      <SectionIntro id="fields-heading" heading={heading} className="mb-11" />
      <FieldsExplorer label={label} action={action} />
    </Section>
  );
}
