"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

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

/**
 * Mobile/tablet menu (SPEC Slice G1): 44px round trigger, Sheet with the same
 * items as the desktop nav plus the CTA. While open, `data-mobile-menu-open`
 * on <body> hides the fixed mobile CTA bar.
 */
export function MobileNav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (open) document.body.setAttribute("data-mobile-menu-open", "");
    else document.body.removeAttribute("data-mobile-menu-open");
    return () => document.body.removeAttribute("data-mobile-menu-open");
  }, [open]);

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
      <SheetContent side="right" className="w-full max-w-sm">
        <SheetHeader className="p-6">
          <SheetTitle>{siteConfig.name}</SheetTitle>
          <SheetDescription className="sr-only">Site navigation</SheetDescription>
        </SheetHeader>
        <nav aria-label="Mobile" className="px-6">
          <ul className="flex flex-col divide-y divide-line">
            {[...mainNav, { label: "Contact", href: "/contact" }].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-sm py-4 text-lg font-medium text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-auto p-6">
          <Button asChild size="lg" className="w-full">
            <a href={siteConfig.calendlyUrl} onClick={() => setOpen(false)}>
              Book a discovery call
            </a>
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
