import { Fragment } from "react";

import { RevealItem, Stagger } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

/** Trigger → If / then → Action, with connectors drawing in on reveal. */
export function WorkflowNodes({ nodes }: { nodes: readonly string[] }) {
  return (
    <Stagger className="flex items-center gap-1.5 text-xs font-semibold">
      {nodes.map((node, i) => {
        const last = i === nodes.length - 1;
        return (
          <Fragment key={node}>
            {i > 0 && <RevealItem as="span" variant="draw" className="h-0.5 flex-1 bg-gold-line" />}
            <span
              className={cn(
                "rounded-button px-2.5 py-[7px] whitespace-nowrap",
                last ? "bg-navy text-white" : "bg-gold-tint text-navy",
              )}
            >
              {node}
            </span>
          </Fragment>
        );
      })}
    </Stagger>
  );
}
