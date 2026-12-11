import { IconBadge } from "@/components/ui/icon-badge";
import { automationBento } from "@/content/automation";

import { AiPreview } from "./ai-preview";

/**
 * Navy 2×2 AI tile: icon, H3, copy and channel chips on the left, the chat
 * preview on the right (below the text until lg).
 */
export function AiTile() {
  const { assistants } = automationBento;
  return (
    <article className="flex h-full tile-lift flex-col gap-7 rounded-[20px] border border-navy bg-navy p-6 text-white md:p-8 lg:flex-row lg:flex-wrap">
      <div className="flex min-w-0 flex-[1_1_260px] flex-col gap-3.5">
        <IconBadge icon={assistants.icon} variant="tile-raised" />
        <h3 className="m-0 text-[28px] leading-[1.12] text-white md:text-[32px]">
          {assistants.title}
        </h3>
        <p className="m-0 text-base leading-[1.6] text-on-navy-body">{assistants.text}</p>
        <ul className="m-0 mt-auto flex list-none flex-wrap gap-1.5 p-0 pt-2">
          {assistants.chips.map((chip) => (
            <li
              key={chip}
              className="rounded-full border border-navy-edge px-2.5 py-[5px] text-xs text-on-navy-body"
            >
              {chip}
            </li>
          ))}
        </ul>
      </div>
      <AiPreview {...assistants.preview} />
    </article>
  );
}
