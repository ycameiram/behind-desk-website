"use client";

import { m } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { mainNav } from "@/config/site";
import { spring } from "@/lib/motion";
import { cn } from "@/lib/utils";

const links = [...mainNav, { label: "Contact", href: "/contact" }] as const;

/**
 * Desktop header navigation (SPEC Slice G1). Client leaf only for the
 * active-page state; active = navy text + 2px gold bottom border. The gold
 * underline shares a layoutId so it slides between links on navigation.
 */
export function HeaderNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Main" className="hidden lg:block">
      <ul className="flex flex-wrap items-center gap-x-[26px] text-[15px] font-medium">
        {links.map((link) => {
          const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
          return (
            <li key={link.href} className="relative">
              <Link
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn("block py-2", active ? "text-navy" : "text-body hover:text-gold-text")}
              >
                {link.label}
              </Link>
              {active && (
                <m.span
                  layoutId="nav-underline"
                  transition={spring}
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-0.5 bg-gold"
                />
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
