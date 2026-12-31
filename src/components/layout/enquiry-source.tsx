"use client";

import { track } from "@vercel/analytics";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

import { type ContactLinks, contactWay, enquiryPage, notePage } from "@/lib/enquiry-source";

/**
 * Remembers the last page for the form's own count, and counts clicks on
 * "book a call" and our email address with the page they came from. Anonymous,
 * and shows nothing.
 */
export function EnquirySource({ callUrl, email }: ContactLinks) {
  const pathname = usePathname();

  useEffect(() => notePage(pathname), [pathname]);

  useEffect(() => {
    function onClick({ target }: MouseEvent) {
      const link = target instanceof Element ? target.closest("a") : null;
      const way = link && contactWay(link.href, { callUrl, email });
      if (way) track("contact_click", { way, page: enquiryPage() });
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [callUrl, email]);

  return null;
}
