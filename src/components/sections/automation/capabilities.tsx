import { Container } from "@/components/layout/Container";
import { Reveal, RevealItem, Stagger } from "@/components/motion/reveal";
import { Eyebrow } from "@/components/ui/eyebrow";
import { automationBento } from "@/content/automation";

import { AiTile } from "./bento/ai-tile";
import { BentoTile } from "./bento/bento-tile";
import { CrmBoard } from "./bento/crm-board";
import { DocumentFields } from "./bento/document-fields";
import { IntegrationHub } from "./bento/integration-hub";
import { MonitorStrip } from "./bento/monitor-strip";
import { ReportBars } from "./bento/report-bars";
import { WorkflowNodes } from "./bento/workflow-nodes";

/**
 * P4 — Capability bento (#capabilities): the navy AI tile spans 2×2 at lg
 * (two columns, one row at md), five light tiles with mini-illustrations and
 * a full-width monitoring strip. 3 → 2 → 1 columns. Each grid cell is a
 * RevealItem wrapping the tile, so the reveal's inline transform never
 * overrides the tile's hover lift.
 */
export function AutomationCapabilities() {
  const { workflow, crm, integrations, reporting, documents, monitoring } = automationBento;
  return (
    <section
      id={automationBento.id}
      aria-labelledby="automation-capabilities-heading"
      className="scroll-mt-28"
    >
      <Container className="pt-12 pb-16 md:pt-[72px] md:pb-[104px]">
        <Reveal>
          <Eyebrow className="mb-4">{automationBento.eyebrow}</Eyebrow>
          <h2
            id="automation-capabilities-heading"
            className="m-0 max-w-[760px] text-balance text-navy"
          >
            {automationBento.heading}
          </h2>
        </Reveal>
        <Stagger className="mt-11 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          <RevealItem className="md:col-span-2 lg:row-span-2">
            <AiTile />
          </RevealItem>
          <RevealItem>
            <BentoTile {...workflow} illustration={<WorkflowNodes nodes={workflow.nodes} />} />
          </RevealItem>
          <RevealItem>
            <BentoTile {...crm} illustration={<CrmBoard columns={crm.columns} />} />
          </RevealItem>
          <RevealItem>
            <BentoTile
              {...integrations}
              illustration={<IntegrationHub cells={integrations.hub} hub={integrations.center} />}
            />
          </RevealItem>
          <RevealItem>
            <BentoTile {...reporting} illustration={<ReportBars />} />
          </RevealItem>
          <RevealItem className="md:col-span-2 lg:col-span-1">
            <BentoTile {...documents} illustration={<DocumentFields fields={documents.fields} />} />
          </RevealItem>
          <RevealItem className="md:col-span-2 lg:col-span-3">
            <MonitorStrip {...monitoring} />
          </RevealItem>
        </Stagger>
      </Container>
    </section>
  );
}
