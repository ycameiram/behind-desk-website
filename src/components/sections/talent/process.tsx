import { Roadmap } from "@/components/sections/shared/roadmap";
import { talentProcess } from "@/content/talent";

/**
 * T6 — the shared roadmap on the Talent pathway (tabs hidden), with the
 * Talent heading and intro from the design.
 */
export function TalentProcess() {
  return (
    <Roadmap
      path="talent"
      showTabs={false}
      heading={talentProcess.heading}
      intro={talentProcess.intro}
    />
  );
}
