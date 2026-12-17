"use client";

import { m } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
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
import { mainNav, navCta, siteConfig } from "@/config/site";
import { isActivePath } from "@/lib/active-path";
import { staggerVariants, revealVariants } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Phone and tablet menu: a "Menu" button and a sheet from the right. Radix
 * handles the focus trap, scroll lock and focus return. The links stagger in
 * each time the sheet opens (it mounts on open).
 */
export function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="secondary" className="px-4 nav:hidden">
          Menu
        </Button>
      </SheetTrigger>
      <SheetContent
        side="right"
        className="w-full max-w-sm overflow-y-auto duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:duration-0"
      >
        <SheetHeader className="px-6 pt-6 pb-2">
          <SheetTitle>{siteConfig.name}</SheetTitle>
          <SheetDescription className="sr-only">Site navigation</SheetDescription>
        </SheetHeader>
        <nav aria-label="Mobile" className="px-6 pb-8">
          <m.ul initial="hidden" animate="visible" variants={staggerVariants}>
            {mainNav.map((item) => {
              const active = isActivePath(pathname, item.href);
              return (
                <m.li
                  key={item.href}
                  variants={revealVariants}
                  className="border-b border-line-warm"
                >
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className="flex min-h-14 items-center gap-3 text-lg font-semibold text-navy"
                  >
                    <span
                      aria-hidden="true"
                      className={cn("h-6 w-1 bg-gold", !active && "hidden")}
                    />
                    {item.label}
                  </Link>
                </m.li>
              );
            })}
            <m.li variants={revealVariants} className="mt-6">
              <Button asChild size="lg" className="w-full">
                <a href={siteConfig.calendlyUrl}>{navCta.label}</a>
              </Button>
            </m.li>
          </m.ul>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
