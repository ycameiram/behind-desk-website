import { Roadmap } from "@/components/sections/shared/roadmap";
import { eorProcess } from "@/content/eor";

/**
 * E6 — the shared roadmap on the EOR pathway, tabs hidden, with this page's
 * heading and intro (EOR.dc.html dc-import props).
 */
export function EorProcess() {
  return (
    <div id="process" className="scroll-mt-28">
      <Roadmap
        path="eor"
        showTabs={false}
        eyebrow={eorProcess.eyebrow}
        heading={eorProcess.heading}
        intro={eorProcess.intro}
      />
    </div>
  );
}
