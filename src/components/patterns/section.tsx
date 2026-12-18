import type { ReactNode } from "react";

import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";

const tones = {
  white: "bg-white",
  paper: "bg-paper",
  navy: "surface-navy text-on-navy-body",
} as const;

type SectionProps = {
  id?: string;
  tone?: keyof typeof tones;
  className?: string;
  containerClassName?: string;
  /** Id of the section's heading, so screen readers can list it. */
  labelledBy?: string;
  children: ReactNode;
};

/** One full-width band with the shared rhythm and content width. */
export function Section({
  id,
  tone = "white",
  className,
  containerClassName,
  labelledBy,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn("scroll-mt-20 section-y", tones[tone], className)}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
