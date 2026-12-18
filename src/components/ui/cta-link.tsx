import Link from "next/link";
import type { ComponentProps } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type CtaLinkProps = {
  label: string;
  href: string;
  variant?: ComponentProps<typeof Button>["variant"];
  className?: string;
};

/**
 * A page action: full width on phones, its own width from sm. Site links use
 * the client router (so pages transition); external ones and #anchors are
 * plain links.
 */
export function CtaLink({ label, href, variant = "primary", className }: CtaLinkProps) {
  const internal = href.startsWith("/");
  return (
    <Button asChild variant={variant} size="lg" className={cn("max-sm:w-full", className)}>
      {internal ? <Link href={href}>{label}</Link> : <a href={href}>{label}</a>}
    </Button>
  );
}
