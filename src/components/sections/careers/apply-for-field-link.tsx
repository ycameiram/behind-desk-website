"use client";

import { Button } from "@/components/ui/button";
import { requestField } from "@/lib/careers/field-request";

/**
 * "Apply for this field": jumps to the application, and tells it which field
 * is open in the explorer around it so those roles are listed first.
 */
export function ApplyForFieldLink({ label, href }: { label: string; href: string }) {
  return (
    <Button asChild size="lg" className="max-sm:w-full">
      <a
        href={href}
        onClick={(event) => {
          const field = event.currentTarget
            .closest<HTMLElement>("[data-active-choice]")
            ?.getAttribute("data-active-choice");
          if (field) requestField(field);
        }}
      >
        {label}
      </a>
    </Button>
  );
}
