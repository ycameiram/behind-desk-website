import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";

import { cn } from "@/lib/utils";

/**
 * Brand button. Focus styling comes from the global :focus-visible ring
 * (2px, 3px offset; gold-text on light surfaces, gold inside .surface-navy).
 */
const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center gap-2 rounded-button border border-transparent font-sans font-semibold whitespace-nowrap transition-colors select-none disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        /** Navy on light backgrounds. */
        default: "bg-navy text-white hover:bg-navy-deep",
        /** Gold on navy backgrounds only. */
        gold: "bg-gold text-navy-deep hover:bg-[#d4b273]",
        /** Light outline for light backgrounds. */
        outline: "border-navy/25 bg-transparent text-navy hover:border-navy hover:bg-paper",
        /** White outline for navy backgrounds. */
        "outline-inverse":
          "border-white/40 bg-transparent text-white hover:border-white hover:bg-white/10",
        secondary: "bg-paper text-navy hover:bg-line",
        ghost: "text-navy hover:bg-paper",
        destructive: "bg-destructive text-white hover:bg-destructive/90",
        link: "h-auto px-0 text-navy underline underline-offset-4 hover:text-gold-text",
      },
      size: {
        default: "h-11 px-5 text-[0.9375rem]",
        sm: "h-9 px-3.5 text-sm",
        lg: "h-12 px-6 text-base",
        icon: "size-11",
        "icon-sm": "size-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot.Root : "button";

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
