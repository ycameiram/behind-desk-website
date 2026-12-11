import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";

import { cn } from "@/lib/utils";

/**
 * Brand buttons (SPEC "Shared UI patterns"): radius 8px, Inter 600, 15–16px.
 * Focus styling comes from the global :focus-visible ring (2px, 3px offset).
 *
 * - `primary` (alias `default`): navy bg, white text; hover gold bg + navy-deep text.
 * - `secondary`: 1.5px navy border, navy text; hover navy bg + white text.
 * - `gold`: gold bg, navy-deep text, 700 weight. On navy backgrounds only.
 * - `onNavyOutline`: 1.5px navy-border-strong border, white text. On navy only.
 */
const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center gap-2.5 rounded-button border border-transparent font-sans font-semibold whitespace-nowrap transition-[color,background-color,border-color,transform] duration-200 select-none active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 motion-reduce:transition-none motion-reduce:active:scale-100 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        primary: "bg-navy text-white hover:bg-gold hover:text-navy-deep",
        default: "bg-navy text-white hover:bg-gold hover:text-navy-deep",
        secondary:
          "border-[1.5px] border-navy bg-transparent text-navy hover:bg-navy hover:text-white",
        gold: "bg-gold font-bold text-navy-deep",
        onNavyOutline: "border-[1.5px] border-navy-border-strong bg-transparent text-white",
        /* White on navy bands; hover gold like the primary. */
        white: "bg-white text-navy hover:bg-gold hover:text-navy-deep",
        ghost: "text-navy hover:bg-paper",
        destructive: "bg-destructive text-white hover:bg-destructive/90",
        link: "h-auto px-0 text-navy underline underline-offset-4 hover:text-gold-text",
      },
      size: {
        /* Header CTA: 13px/22px padding, 15px text. */
        sm: "h-11 px-[22px] text-[0.9375rem]",
        /* Card / full-width buttons: 14px/24px padding, 15px text. */
        default: "h-[46px] px-6 text-[0.9375rem]",
        /* Hero / final CTA: 17px/26px padding, 16px text. */
        lg: "h-[53px] px-[26px] text-base",
        icon: "size-11",
        "icon-sm": "size-9",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  },
);

function Button({
  className,
  variant = "primary",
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
