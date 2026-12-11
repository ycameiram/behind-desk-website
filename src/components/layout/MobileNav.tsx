"use client";

import { m } from "motion/react";
import Link from "next/link";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { mainNav, siteConfig } from "@/config/site";
import { staggerVariants, revealVariants } from "@/lib/motion";

/**
 * Mobile/tablet menu (SPEC Slice G1, navigation CTA removed): 44px round
 * trigger, Sheet from the right with the same items as the desktop nav.
 * Radix handles focus trap, scroll lock and focus return to the trigger.
 * The links stagger in each time the sheet opens (it mounts on open).
 */
export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Open menu"
          className="rounded-full border border-line bg-white lg:hidden"
        >
          {/* Hamburger exactly as drawn in Mobile.dc.html (third line shorter). */}
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
            className="size-[18px]"
          >
            <path d="M4 7h16M4 12h16M4 17h10" />
          </svg>
        </Button>
      </SheetTrigger>
      <SheetContent
        side="right"
        className="w-full max-w-sm duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:duration-0"
      >
        <SheetHeader className="p-6">
          <SheetTitle>{siteConfig.name}</SheetTitle>
          <SheetDescription className="sr-only">Site navigation</SheetDescription>
        </SheetHeader>
        <nav aria-label="Mobile" className="px-6">
          <m.ul
            initial="hidden"
            animate="visible"
            variants={staggerVariants}
            className="flex flex-col divide-y divide-line"
          >
            {[...mainNav, { label: "Contact", href: "/contact" }].map((item) => (
              <m.li key={item.href} variants={revealVariants}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-11 items-center rounded-sm py-3.5 text-lg font-medium text-ink"
                >
                  {item.label}
                </Link>
              </m.li>
            ))}
          </m.ul>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
