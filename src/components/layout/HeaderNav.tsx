"use client";

import { m } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { mainNav } from "@/config/site";
import { isActivePath } from "@/lib/active-path";
import { spring } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Desktop navigation. Client leaf only for the current page: its gold
 * underline shares a layoutId, so it slides to the next link on navigation.
 */
export function HeaderNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Main" className="hidden nav:block">
      <ul className="flex items-center gap-x-[clamp(0.875rem,1.5vw,1.25rem)] text-[15px] font-medium">
        {mainNav.map((link) => {
          const active = isActivePath(pathname, link.href);
          return (
            <li key={link.href} className="relative">
              <Link
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "block py-3 whitespace-nowrap transition-colors duration-200",
                  active ? "text-navy" : "text-body hover:text-navy",
                )}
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
