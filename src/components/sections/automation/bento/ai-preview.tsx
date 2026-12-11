import type { Icon as PhosphorIcon } from "@phosphor-icons/react";

import { Icon } from "@/components/ui/icon";

type AiPreviewProps = {
  question: string;
  draftLabel: string;
  draftIcon: PhosphorIcon;
  draft: string;
  source: string;
  approve: string;
  edit: string;
  label: string;
};

/**
 * Chat preview in the AI tile: a visitor question, the AI draft waiting for
 * approval with its source, and decorative Approve / Edit labels (spans,
 * not buttons). The whole preview is aria-hidden.
 */
export function AiPreview(props: AiPreviewProps) {
  return (
    <div
      aria-hidden="true"
      className="flex min-w-0 flex-[1_1_300px] flex-col gap-3 rounded-card border border-navy-border bg-navy-deep p-[18px] text-sm"
    >
      <div className="max-w-[86%] self-start rounded-[12px_12px_12px_4px] bg-navy-raised px-[13px] py-2.5 text-white">
        {props.question}
      </div>
      <div className="rounded-tile bg-white p-3.5 text-ink">
        <div className="flex items-center gap-2 text-[11px] font-bold tracking-[0.12em] text-gold-text">
          <Icon icon={props.draftIcon} size="sm" weight="duotone" className="size-3.5 text-navy" />
          {props.draftLabel}
        </div>
        <p className="m-0 mt-2 leading-[1.55] text-body">{props.draft}</p>
        <p className="m-0 mt-2.5 text-xs text-muted">{props.source}</p>
        <div className="mt-3 flex gap-2 text-[13px] font-semibold">
          <span className="rounded-[7px] bg-navy px-3 py-2 text-white">{props.approve}</span>
          <span className="rounded-[7px] border border-line-cool px-3 py-[7px] text-navy">
            {props.edit}
          </span>
        </div>
      </div>
      <div className="text-xs text-on-navy-dim">{props.label}</div>
    </div>
  );
}
