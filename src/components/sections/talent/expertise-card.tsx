import { ShieldCheckIcon } from "@phosphor-icons/react/dist/ssr";

import { Chip } from "@/components/ui/chip";
import { Icon } from "@/components/ui/icon";
import { IconBadge } from "@/components/ui/icon-badge";
import type { ExpertiseFunction } from "@/content/shared/expertise";

/**
 * One expertise category card (Talent.dc.html #expertise): navy icon tile
 * beside the title, overview, role chips, and the shield compliance note
 * where present.
 */
export function ExpertiseCard({ fn }: { fn: ExpertiseFunction }) {
  return (
    <div className="flex h-full flex-col gap-3.5 rounded-card border border-line bg-white p-[30px]">
      <div className="flex items-center gap-3.5">
        <IconBadge icon={fn.icon} variant="tile-navy" />
        <h3 className="m-0 text-[19px] leading-[1.3] font-bold text-navy">{fn.title}</h3>
      </div>
      <p className="m-0 text-[15px] leading-[1.6] text-body">{fn.overview}</p>
      <div className="flex flex-wrap gap-1.5">
        {fn.roleChips.map((role) => (
          <Chip key={role} variant="tint">
            {role}
          </Chip>
        ))}
      </div>
      {fn.note && (
        <p className="m-0 flex gap-2 rounded-button bg-gold-wash px-3 py-2.5 text-[13px] leading-[1.5] text-muted">
          <Icon icon={ShieldCheckIcon} size="sm" weight="duotone" className="mt-px text-navy" />
          {fn.note}
        </p>
      )}
    </div>
  );
}
