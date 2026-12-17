import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";

import { cn } from "@/lib/utils";

/**
 * Brand buttons: radius 6px, Inter 600, 15–16px.
 * Focus styling comes from the global :focus-visible ring (2px, 3px offset).
 *
 * - `primary` (alias `default`): navy bg, white text; hover lighter navy.
 * - `secondary`: 1.5px navy border, navy text; hover navy bg + white text.
 * - `gold`: gold bg, navy-deep text. On navy backgrounds only.
 * - `onNavyOutline`: 1.5px navy-outline border, white text. On navy only.
 */
const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center gap-2.5 rounded-button border border-transparent font-sans font-semibold whitespace-nowrap transition-[color,background-color,border-color,transform] duration-200 select-none active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 motion-reduce:transition-none motion-reduce:active:scale-100 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        primary: "bg-navy text-white hover:bg-navy-hover",
        default: "bg-navy text-white hover:bg-navy-hover",
        secondary:
          "border-[1.5px] border-navy bg-transparent text-navy hover:bg-navy hover:text-white",
        gold: "bg-gold text-navy-deep hover:bg-gold-hover",
        onNavyOutline:
          "border-[1.5px] border-navy-outline bg-transparent text-white hover:border-white hover:bg-navy-raised",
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
        /* Page actions: 52px tall; long labels wrap on small phones. */
        lg: "min-h-[52px] px-5 py-2.5 text-center text-base leading-tight whitespace-normal sm:px-[26px]",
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
