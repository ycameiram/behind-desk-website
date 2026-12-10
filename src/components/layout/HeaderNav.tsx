"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { mainNav } from "@/config/site";
import { cn } from "@/lib/utils";

const links = [...mainNav, { label: "Contact", href: "/contact" }] as const;

/**
 * Desktop header navigation (SPEC Slice G1). Client leaf only for the
 * active-page state; active = navy text + 2px gold bottom border.
 */
export function HeaderNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Main" className="hidden lg:block">
      <ul className="flex flex-wrap items-center gap-x-[26px] text-[15px] font-medium">
        {links.map((link) => {
          const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "block border-b-2 py-2",
                  active
                    ? "border-gold text-navy"
                    : "border-transparent text-body hover:text-gold-text",
                )}
              >
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
